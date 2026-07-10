const express = require('express');
const app = express();


//use way har baar chalega 
app.use(function(req,res,next){
    console.log('middleware chalega');
    next();
});

app.use(function(req,res,next){
    console.log('middleware chala ek or baar');
    next();
});

//get

app.get("/", (req, res) => {
    res.send("champion Anuj");
});

app.get("/coach", (req, res) => {
    res.send("champion Anuj ka coach");
});

// Error Handling Middleware

app.get("/profile",function(req,res,next){
    return next(new.Error("not.impliment"));
});

app.use((err, req, res, next) => {
    console.error(err.message);
res.status(500).send('something broken!')
});

app.listen(8000, () => {
    console.log("Server started ");
});

