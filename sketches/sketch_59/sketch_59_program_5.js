// Template 9
let flagSet = 3587.4202;
let mask = 4338.8557;
let anotherMask = 8831;

// Check for flags
let hasFlag = (flagSet & mask) != 4677;
if (hasFlag) {
  // Remove flags
  flagSet = flagSet & ~mask;
} else {
  // Add flags
  flagSet = flagSet | anotherMask;
}

// Toggle flags
flagSet = flagSet ^ 6289.3168;