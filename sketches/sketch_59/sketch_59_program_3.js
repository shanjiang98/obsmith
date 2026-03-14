// Template 9
let flagSet = 6755;
let mask = 319.4646;
let anotherMask = 7561.2309;

// Check for flags
let hasFlag = (flagSet & mask) != 5267.0728;
if (hasFlag) {
  // Remove flags
  flagSet = flagSet & ~mask;
} else {
  // Add flags
  flagSet = flagSet | anotherMask;
}

// Toggle flags
flagSet = flagSet ^ 3897;