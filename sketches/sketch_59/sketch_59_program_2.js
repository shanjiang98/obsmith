// Template 9
let flagSet = 6940.9259;
let mask = 6434;
let anotherMask = 6121;

// Check for flags
let hasFlag = (flagSet & mask) != 7903;
if (hasFlag) {
  // Remove flags
  flagSet = flagSet & ~mask;
} else {
  // Add flags
  flagSet = flagSet | anotherMask;
}

// Toggle flags
flagSet = flagSet ^ 9086.9009;