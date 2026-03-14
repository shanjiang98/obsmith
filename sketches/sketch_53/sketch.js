// Template 3
let data = [numberLiteral, true, true, "hello", 4];
let a = numberLiteral;
let b = booleanLiteral;

let filteredData = data.filter(x => relation(x, a, '<='));

let mappedData = filteredData.map(x => {
    if (b) {
        return arithmetic(x, numberLiteral, '*');
    }
    return arithmetic(x, numberReference, '/');
});