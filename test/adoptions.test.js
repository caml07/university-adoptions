import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { MongoClient } from 'mongodb';
import { readFile } from 'node:fs/promises';
import { createApp } from '../src/app.js';

const fixture = JSON.parse(await readFile(new URL('../data/adoptions.json', import.meta.url), 'utf8'));
const client = new MongoClient(process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27018', { serverSelectionTimeoutMS: 5000 });
let server;
let base;

before(async () => {
  await client.connect();
  const collection = client.db(process.env.MONGODB_DB ?? 'adoptions').collection('adoptions');
  server = createApp(collection).listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
  base = 'http://127.0.0.1:' + server.address().port;
});

after(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
  await client.close();
});

test('GET /api/adoptions returns all records in chronological order', async () => {
  const response = await fetch(base + '/api/adoptions');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const rows = await response.json();
  assert.equal(rows.length, 24);
  assert.deepEqual(rows, [...fixture].sort((a, b) => a.AdoptionDate.localeCompare(b.AdoptionDate) || a.AdoptionID - b.AdoptionID));
});

test('GET /api/adoptions/14 returns the requested adoption', async () => {
  const response = await fetch(base + '/api/adoptions/14');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), fixture.find(row => row.AdoptionID === 14));
});

test('unknown adoption returns a JSON 404', async () => {
  const response = await fetch(base + '/api/adoptions/9999');
  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type'), /application\/json/);
});

test('invalid adoption IDs return a JSON 400', async () => {
  for (const id of ['abc', '14.5', '-1', '0', '9007199254740992']) {
    const response = await fetch(base + '/api/adoptions/' + id);
    assert.equal(response.status, 400);
    assert.match(response.headers.get('content-type'), /application\/json/);
  }
});

test('university endpoint returns all six matching adoptions', async () => {
  const response = await fetch(base + '/api/adoptions/university/100724');
  assert.equal(response.status, 200);
  const rows = await response.json();
  assert.equal(rows.length, 6);
  assert.deepEqual(rows.map(row => row.AdoptionID).sort((a,b) => a-b), [1,5,9,14,17,21]);
  assert.ok(rows.every(row => row.UniversityID === 100724));
});

test('unknown university returns an empty array', async () => {
  const response = await fetch(base + '/api/adoptions/university/999999');
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), []);
});

test('invalid university ID returns 400', async () => {
  const response = await fetch(base + '/api/adoptions/university/abc');
  assert.equal(response.status, 400);
  assert.match(response.headers.get('content-type'), /application\/json/);
});
