#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
name=cop3851-ch14-project2-mongo
volume=cop3851-ch14-project2-data
config_volume=cop3851-ch14-project2-config
image=docker.io/library/mongo:8.0
label=edu.cop3851.project
value=ch14-project2

if podman container exists "$name"; then
  actual=$(podman inspect --format '{{index .Config.Labels "edu.cop3851.project"}}' "$name")
  [[ "$actual" == "$value" ]] || { echo "Unexpected container owner" >&2; exit 1; }
  if [[ $(podman inspect --format '{{.State.Running}}' "$name") != true ]]; then
    podman start "$name"
  fi
else
  for v in "$volume" "$config_volume"; do
    if podman volume exists "$v"; then
      actual=$(podman volume inspect --format '{{index .Labels "edu.cop3851.project"}}' "$v")
      [[ "$actual" == "$value" ]] || { echo "Unexpected volume owner: $v" >&2; exit 1; }
    else
      podman volume create --label "$label=$value" "$v"
    fi
  done
  podman run -d --name "$name" --label "$label=$value" \
    --publish 127.0.0.1:27018:27017 \
    --volume "$volume:/data/db" --volume "$config_volume:/data/configdb" \
    --restart=no "$image"
fi

ready=false
for i in {1..30}; do
  if podman exec "$name" mongosh --quiet --eval 'quit(db.adminCommand({ping:1}).ok === 1 ? 0 : 1)' >/dev/null 2>&1; then
    ready=true
    break
  fi
  sleep 1
done
[[ "$ready" == true ]] || { echo "MongoDB did not become ready" >&2; exit 1; }

podman exec "$name" mongosh adoptions --quiet --eval 'db.adoptions.createIndex({AdoptionID:1},{unique:true}); db.adoptions.createIndex({UniversityID:1})'
mkdir -p evidence
{
  echo 'Source: data/adoptions.json (synthetic dataset)'
  echo 'Database: adoptions; collection: adoptions; import mode: upsert by AdoptionID'
  podman exec -i "$name" mongoimport --db adoptions --collection adoptions --jsonArray \
    --mode upsert --upsertFields AdoptionID < data/adoptions.json
} 2>&1 | tee evidence/mongo-import.txt

{
  echo 'MongoDB version:'
  podman exec "$name" mongosh adoptions --quiet --eval 'db.version()'
  echo 'db.adoptions.countDocuments({})'
  podman exec "$name" mongosh adoptions --quiet --eval 'db.adoptions.countDocuments({})'
  echo 'db.adoptions.findOne({AdoptionID:14})'
  podman exec "$name" mongosh adoptions --quiet --eval 'db.adoptions.findOne({AdoptionID:14})'
  echo 'db.adoptions.find({UniversityID:100724}).toArray()'
  podman exec "$name" mongosh adoptions --quiet --eval 'db.adoptions.find({UniversityID:100724}).toArray()'
  podman exec "$name" mongosh adoptions --quiet --eval '
    const count = db.adoptions.countDocuments({});
    const adoption = db.adoptions.findOne({AdoptionID:14});
    const universities = db.adoptions.find({UniversityID:100724}).toArray();
    if (count !== 24 || adoption?.UniversityID !== 100724 || universities.length !== 6) quit(1);
    print("PASS: 24 documents; AdoptionID 14 found; 6 university matches");
  '
} 2>&1 | tee evidence/mongo-queries.txt
