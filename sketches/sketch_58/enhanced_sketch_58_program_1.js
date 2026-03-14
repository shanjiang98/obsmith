try {
  // Template 8
  let v1 = 5344.3627;
  let v2 = 1410.5512;
  let v3 = 2914.4104;
  let b1 = false;
  let result = v1 > v2 ? b1 ? v1 - 605.7081 : v2 + 7109 : v2 < v3 ? v3 : 1289;
  result = result === v1 && b1 ? 1061.994 : result;
  console.log("--- GLOBAL CHECKSUM ---", "v1:", typeof v1 === "function" ? "Function:v1" : v1, "v2:", typeof v2 === "function" ? "Function:v2" : v2, "v3:", typeof v3 === "function" ? "Function:v3" : v3, "b1:", typeof b1 === "function" ? "Function:b1" : b1, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}