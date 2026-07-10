//copy

fs.copyFile("hello.txt","./copy/chacha.txt", (err) => {
    if (err) console.log(err);
    else console.log("done");
});