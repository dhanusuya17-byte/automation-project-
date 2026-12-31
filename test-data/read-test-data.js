const path = require("node:path");
const XLSX = require("xlsx");

const workbookPath = path.join(__dirname, "demo-web-shop.xlsx");

function readTestData(sheetName, dataSet) {
  const workbook = XLSX.readFile(workbookPath);
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Excel worksheet "${sheetName}" was not found in ${workbookPath}.`);
  }

  const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });
  const row = rows.find((entry) => entry.dataSet === dataSet);
  if (!row) {
    throw new Error(`Excel data set "${dataSet}" was not found in worksheet "${sheetName}".`);
  }
  return row;
}

module.exports = { readTestData };
