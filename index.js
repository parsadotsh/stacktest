const express = require("express");
const crypto = require("crypto");

const app = express();
const port = 3000;

function randomValue() {
  return crypto.randomBytes(8).toString("hex");
}

app.get("/", (req, res) => {
  res.send(`
    <h1>Cookie test</h1>
    <ul>
      <li><a href="/set-cookie">Set cookie</a></li>
      <li><a href="/set-cookie-alt">Set similar cookie</a></li>
      <li><a href="/get-cookie">Get cookie</a></li>
      <li><a href="/clear-cookie">Clear cookie</a></li>
    </ul>
  `);
});

app.get("/set-cookie", (req, res) => {
  const value = randomValue();

  res.setHeader("Set-Cookie", `test_cookie=${value}; Path=/; HttpOnly; SameSite=Lax`);
  res.send(`Set test_cookie=${value}`);
});

app.get("/set-cookie-alt", (req, res) => {
  const value = `alt_${randomValue()}`;

  res.setHeader("Set-Cookie", `test_cookie=${value}; Path=/; HttpOnly; SameSite=Lax`);
  res.send(`Set test_cookie=${value}`);
});

app.get("/get-cookie", (req, res) => {
  const cookieHeader = req.headers.cookie || "";

  res.type("text/plain");
  res.send(`Cookie header received:\n${cookieHeader || "(no cookies)"}`);
});

app.get("/clear-cookie", (req, res) => {
  res.setHeader("Set-Cookie", `test_cookie=; Path=/; Max-Age=0`);
  res.send("Cleared test_cookie");
});

app.listen(port, () => {
  console.log(`Cookie test app listening at http://localhost:${port}`);
});
