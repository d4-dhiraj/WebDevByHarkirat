const express = require("express");
const app = express();

app.use(express.json());

app.post("/sum", (req, res) => {
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    res.json({
        ans: a + b,
    });
});

app.get("/sum", (req, res) => {
    res.send("Use Post");
});

app.listen(3000, () => {
    console.log("Server running");
});