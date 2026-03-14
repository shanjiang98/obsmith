// Template 7: While Loop and Break/Continue
let i = 0;
let result = numberLiteral;

while (i < numberLiteral) {
  i++;
  if (i % 3 === 0) {
    continue;
  }
  result = result + i;
  if (result > numberLiteral) {
    break;
  }
}

let j = numberReference;
while(booleanReference) {
    j--;
    if (j < 0) {
        break;
    }
}
