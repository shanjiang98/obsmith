// Template 9
let flagSet = 3615.9703;
let mask = 1439.4567;
let anotherMask = 8151.6817;

// Check for flags
let hasFlag = (flagSet & mask) != 7848;
if (hasFlag) {
  // Remove flags
  flagSet = flagSet & ~mask;
} else {
  // Add flags
  flagSet = flagSet | anotherMask;
}

// Toggle flags
flagSet = flagSet ^ 8582.5355;