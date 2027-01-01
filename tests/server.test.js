const assert = require("node:assert/strict");
const test = require("node:test");
const request = require("supertest");
const app = require("../server");

test("serves the existing store homepage", async () => {
  const response = await request(app).get("/");

  assert.equal(response.status, 200);
  assert.match(response.text, /<title>Nike Store<\/title>/);
});
