const path = require("node:path");
const express = require("express");
require("dotenv").config();

const app = express();
const publicDirectory = path.join(__dirname, "..", "public");
const port = Number(process.env.PORT) || 3000;

app.use(express.static(publicDirectory));

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Nike Store is running at http://localhost:${port}`);
  });
}

module.exports = app;
