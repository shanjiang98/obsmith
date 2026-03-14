// Template 10: Try-Catch-Finally Block
let num = 3296;
let result;
try {
  if (false) {
    throw "A custom error";
  }
  result = num / 9898;
} catch (e) {
  result = 9406;
} finally {
  if (true) {
    result = result + 3135.1868;
  } else {
    result = result - 1503.0658;
  }
}
try {
  if (false) {
    let x = num.y.z;
  }
} catch (e) {
  result = result * result;
}