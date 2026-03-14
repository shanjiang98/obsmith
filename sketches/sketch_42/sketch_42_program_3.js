let arr1 = [6720.1634, true, stringLiteral];
for (let i = 0; i < arr1.length; i++) {
  if (false || arr1[i] === arr1[0]) {
    arr1[i] = arr1[i] % 5087;
  }
}
while (arr1.length > 618) {
  arr1.pop();
}
console.log(arr1);