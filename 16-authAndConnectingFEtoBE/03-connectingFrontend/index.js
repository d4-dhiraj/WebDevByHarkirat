const express = require("express");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "d4dhiraj";

const app = express();


app.use(express.json());

let users = [];


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html")
});


function authHandler(req, res, next) {
    const token = req.headers.token;

    const decodedData = jwt.verify(token, JWT_SECRET);
    if (decodedData.username) {
        req.username = decodedData.username;
        next();
    }
    else {
        res.json({
            message: "Username or Password Wrong"
        })
    }

}


app.post("/signup", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    // check multiple users
    let user = users.find((u) => {
        return username === u.username;
    })
    if (user) {
        return res.json({
            message: "Username Already Exist",
        })
    }
    users.push({
        username: username,
        password: password,
    })

    res.json({
        message: "Signed Up",
    });
})

app.post("/login", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    let user = null;
    user = users.find((u) => {
        return username === u.username;
    })
    if (!user) {
        return res.json({
            message: "Username or Password Wrong"
        })
    }
    if (user.password === password) {
        const token = jwt.sign({
            username: username,
        }, JWT_SECRET);
        return res.json({
            message: "Logged In",
            token: token

        })
    }
    return res.json({
        message: "Username or Password Wrong"
    })
})

app.get("/me", authHandler, (req, res) => {

    let user = null;
    user = users.find((u) => {
        return req.username === u.username;
    })
    res.json({
        username: user.username,
        password: user.password
    })
})

// app.get("/todo", authHandler, (req, res) => {

// })
app.listen(3000);