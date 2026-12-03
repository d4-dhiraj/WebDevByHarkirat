const express = require("express");
const app = express();


app.use(express.json());

const users = [];

function genToken() {
    let options = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];


    let token = "";
    for (let i = 0; i < 16; i++) {
        token += options[Math.floor(Math.random() * options.length)]
    }
    return token;
}

app.get("/alluser", (req, res) => {
    res.send(users);
})


app.post("/signup", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;
    let token = genToken();
    users.push({
        username: username,
        password: password,
        token: token
    })
    res.json({
        message: "You are signedIn",
        token: token,
    })
})

app.post("/signin", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    let user = null;
    user = users.find((u) => {
        return u.username == username
    })
    if (user == null) {
        res.json({
            message: "Username not found"
        });
    }
    if (user.password === password) {
        user.token = genToken();
        res.json({
            message: "Login Successfully",
            token: user.token,
        })
    } else {
        res.json({
            message: "Wrong Password"
        })
    }
})


app.get("/me", (req, res) => {
    // let token = req.headers.token;
    let user = null;
    user = users.find((u) => {
        return u.token === req.headers.token
    })
    if (user) {
        res.send(user);
    } else {
        res.send("User Not found")
    }
})
app.listen(3000);