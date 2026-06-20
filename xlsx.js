//import the  xlsx module
const xlsx = require('xlsx')

//select the excel sheet
const workbook = xlsx.readFile('./MODEL_WISE_D2_LINE.xlsx')

//select the first sheet name
const firstsheetName = workbook.SheetNames[0]
// console.log(firstsheetName)

// select the worksheet object
const worksheet = workbook.Sheets[firstsheetName]


// convert the sheet rows    
const jsonData = xlsx.utils.sheet_to_json(worksheet)

console.log(jsonData)