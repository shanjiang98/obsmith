// Template 9
let flagSet = numberLiteral;
let mask = numberLiteral;
let anotherMask = numberLiteral;

// Check for flags
let hasFlag = relation(arithmetic(flagSet, mask, '&'), numberLiteral, '!=');

if (hasFlag) {
    // Remove flags
    flagSet = arithmetic(flagSet, arithmetic(mask, numberLiteral, '~'), '&');
} else {
    // Add flags
    flagSet = arithmetic(flagSet, anotherMask, '|');
}

// Toggle flags
flagSet = arithmetic(flagSet, numberLiteral, '^');