// unlink delet hello.txt

fs.unlink("hey.txt", (err) => {
    if (err) console.log(err);
    else console.log("remove");
});

//remove the folder

fs.rm("./copy", { recursive: true}, (err) => {
    if (err) console.log(err);
    else console.log("removed");
});