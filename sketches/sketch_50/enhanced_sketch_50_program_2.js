try {
  let promise = new Promise((resolve, reject) => {
    console.log("-> Entering Block@1:47");
    console.log("=> Entering function: anonymous", "Arguments:", resolve, reject);
    if (true) {
      console.log("-> Entering Block@2:12");
      resolve(6864.8957);
      console.log("--- Checksum for Block@2:12 ---", "resolve:", typeof resolve === "function" ? "Function:resolve" : resolve, "reject:", typeof reject === "function" ? "Function:reject" : reject, "promise:", typeof promise === "function" ? "Function:promise" : promise);
      console.log("<- Exiting Block@2:12");
    } else {
      console.log("-> Entering Block@4:9");
      reject(stringLiteral);
      console.log("--- Checksum for Block@4:9 ---", "resolve:", typeof resolve === "function" ? "Function:resolve" : resolve, "reject:", typeof reject === "function" ? "Function:reject" : reject, "promise:", typeof promise === "function" ? "Function:promise" : promise);
      console.log("<- Exiting Block@4:9");
    }
    console.log("--- Checksum for Block@1:47 ---", "resolve:", typeof resolve === "function" ? "Function:resolve" : resolve, "reject:", typeof reject === "function" ? "Function:reject" : reject, "promise:", typeof promise === "function" ? "Function:promise" : promise);
    console.log("<- Exiting Block@1:47");
  });
  promise.then(val => {
    console.log("-> Entering Block@8:20");
    console.log("=> Entering function: anonymous", "Arguments:", val);
    console.log(val * 5598.1203);
    console.log("--- Checksum for Block@8:20 ---", "val:", typeof val === "function" ? "Function:val" : val, "promise:", typeof promise === "function" ? "Function:promise" : promise);
    console.log("<- Exiting Block@8:20");
  }).catch(err => {
    console.log("-> Entering Block@10:16");
    console.log("=> Entering function: anonymous", "Arguments:", err);
    console.log(err);
    console.log("--- Checksum for Block@10:16 ---", "err:", typeof err === "function" ? "Function:err" : err, "promise:", typeof promise === "function" ? "Function:promise" : promise);
    console.log("<- Exiting Block@10:16");
  });
  console.log("--- GLOBAL CHECKSUM ---", "promise:", typeof promise === "function" ? "Function:promise" : promise);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}