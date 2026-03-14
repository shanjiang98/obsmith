let nums = [numberLiteral, numberLiteral, numberLiteral, numberLiteral];
let threshold = numberLiteral;
let includeZeros = booleanLiteral;

let doubled = nums.map(n => arithmetic(n, 2, *));

let filtered = doubled.filter(n => {
    return logic(
        relation(n, threshold, >=),
        includeZeros || relation(n, 0, !==),
    &&
  );
});

let finalLength = filtered.length;
let isEmpty = relation(finalLength, 0, ===);