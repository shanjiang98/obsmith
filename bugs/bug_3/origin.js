try {
    let str1 = undefined_string;
    console.log(str1);
    console.log("Should not enter here")
} catch (e) {
    console.log(e);
    process.exit(1);
}