// Template 10: Try-Catch-Finally Block
let num = numberLiteral;
let result;

try {
  if (booleanReference) {
    throw "A custom error";
  }
  result = num / numberLiteral;
} catch (e) {
  result = numberLiteral;
} finally {
  if (booleanReference) {
    result = result + numberLiteral;
  } else {
    result = result - numberLiteral;
  }
}

try {
    if(booleanReference) {
        let x = numberReference.y.z;
    }
} catch (e) {
    result = result * numberReference;
}
