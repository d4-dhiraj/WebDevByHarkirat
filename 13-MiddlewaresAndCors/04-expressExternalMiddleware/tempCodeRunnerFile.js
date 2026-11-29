const express = require("express");

const bodyParser = require("body-parser");
const app = express();


// app.use(express.json());

app.use(bodyParser.json());

//express use body parser under the hood so both are same

app.post("/sum", (req, res) => {
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    res.json({
        ans: a + b,
    });
})
app.get("/sum", () => {
    res.send("Use Post")
})
app.listen(3000);