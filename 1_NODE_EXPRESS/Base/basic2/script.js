const fs= require('fs')

fs.writeFile("hey.txt","hey hello kiase ho",function(err){
    if(err) console.log(err);
    else console.log("done");
})

// aghe add karega 
fs.appendFile("hey.txt"," mai badiya hau",function(err){
    if(err) console.log(err);
    else console.log("done");
})

//rename 

fs.rename("hey.txt", "hello.txt", (err) => {
    if (err) console.log(err);
    else console.log("done");
});

//copy

fs.copyFile("hello.txt","./copy/chacha.txt", (err) => {
    if (err) console.log(err);
    else console.log("done");
});

