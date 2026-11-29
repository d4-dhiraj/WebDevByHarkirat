const express = require("express");
const app = express();

function logReq(req, res, next) {
    console.log("Method is :", req.method);
    console.log("Method URL is: ", req.url);
    console.log(new Date());
    next();
}

app.use(logReq);
app.get("/", (req, res, next) => {
    res.send("TEST");
})



app.listen(3000);