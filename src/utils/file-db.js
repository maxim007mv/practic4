const fs = require("fs/promises");
const path = require("path");

const usersFilePath = path.join(__dirname, "..", "data", "users.json");
const productsFilePath = path.join(__dirname, "..", "data", "products.json");

async function readJson(filePath) {
  const content = await fs.readFile(filePath, "utf-8");
  return JSON.parse(content);
}

async function writeJson(filePath, data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

module.exports = {
  readJson,
  writeJson,
  usersFilePath,
  productsFilePath
};
