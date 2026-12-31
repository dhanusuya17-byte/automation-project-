const path = require("path");
const XLSX = require("xlsx");

function readSheet(filePath, sheetName = "Sheet1") {
  const workbook = XLSX.readFile(filePath);
  const actualSheetName = workbook.SheetNames.find(
    (name) => name.toLowerCase() === sheetName.toLowerCase()
  );
  const worksheet = actualSheetName ? workbook.Sheets[actualSheetName] : undefined;
  if (!worksheet) {
    throw new Error(`Worksheet "${sheetName}" was not found.`);
  }
  const rows = XLSX.utils.sheet_to_json(worksheet, {
    header: 1,
    defval: "",
    blankrows: true,
  });
  rows.forEach((row, rowIndex) => {
    row.forEach((value, columnIndex) => {
      console.log(`Row ${rowIndex + 1}, Column ${columnIndex + 1}: ${value}`);
    });
  });
  return rows;
}
const excelFile = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(
      __dirname,
      "playwright-report",
      "exceljs.workbook()",
      "read-excel.xlsx"
    )
readSheet(excelFile, process.argv[3]);
