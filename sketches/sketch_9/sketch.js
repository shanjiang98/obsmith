// Template 9: Higher-Order Functions
let arr = [numberLiteral, numberLiteral, numberLiteral, numberLiteral, numberLiteral];

let mapped_arr = arr.map(function(x) {
  return x * numberLiteral;
});

let filtered_arr = mapped_arr.filter(function(x) {
  return x > numberReference;
});

let reduced_val = filtered_arr.reduce(function(acc, curr) {
  if (booleanReference) {
    return acc + curr;
  }
  return acc;
}, numberLiteral);
