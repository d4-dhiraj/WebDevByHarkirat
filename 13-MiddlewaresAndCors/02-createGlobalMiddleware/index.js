const express = require("express");
const app = express();

let reqCount = 0;
function reqCounter(req, res, next) {
    reqCount++;
    console.log("Request Count: ", reqCount);
    next();
}


app.use(reqCounter);



app.get("/sum", (req, res) => {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    res.json({
        ans: a + b,
        reqCount: reqCount
    });
})

app.get("/mul", (req, res) => {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    res.json({
        ans: a * b,
        reqCount: reqCount

    });
});


app.listen(3000);