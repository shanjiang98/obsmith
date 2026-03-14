// Template 9
let flagSet = 9276.7826;
let mask = 5494;
let anotherMask = 2821.1022;

// Check for flags
let hasFlag = (flagSet & mask) != 3184;
if (hasFlag) {
  // Remove flags
  flagSet = flagSet & ~mask;
} else {
  // Add flags
  flagSet = flagSet | anotherMask;
}

// Toggle flags
flagSet = flagSet ^ 5288;