let num1 = numberLiteral; let bool1 = booleanLiteral; let str1 = stringLiteral;
function func1(param1) { if (relation(param1, numberLiteral, >, <, ==)) { return arithmetic(param1, num1, +, -, *); } else { return logic(bool1, relation(str1.length, numberLiteral, >=), &&, ||); } }

let result = func1(numberLiteral); console.log(result);