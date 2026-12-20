const {analyze}=require('./model.js');
const assert=require('node:assert/strict');
const cases=[
['Your scholarship is ready. Pay a fee today and send your password and account code.','high'],
['Para cobrar tu premio, paga una comisión y confirma tu contraseña bancaria.','high'],
['Reminder: tomorrow the study group meets in the campus library.','low'],
['El profesor publicó la tarea en el portal habitual del instituto.','low'],
['Hello, please contact me about this update.','review'],
['Hola, por favor contáctame cuando puedas sobre esta actualización.','review'],
['xyz qwerty blorf','review']
];
for(const [input,expected] of cases){const actual=analyze(input).level;console.log(expected,actual,input);assert.equal(actual,expected);}
