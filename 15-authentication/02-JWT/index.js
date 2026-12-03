const express = require("express");

const jwt = require("jsonwebtoken");
const JWT_SECRET = "randomtextbydhiraj"

const app = express();


app.use(express.json());

const users = [];

// function genToken() {
//     let options = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];


//     let token = "";
//     for (let i = 0; i < 16; i++) {
//         token += options[Math.floor(Math.random() * options.length)]
//     }
//     return token;
// }

app.get("/alluser", (req, res) => {
    res.send(users);
})


app.post("/signup", (req, res) => {

    const username = req.body.username;
    const password = req.body.password;
    // let token = genToken();
    // let token = jwt.sign({
    //     username: username
    // }, JWT_SECRET);
    users.push({
        username: username,
        password: password,
        // token: token
    })
    res.json({
        message: "You are signedIn",
        // token: token,
    })
})

app.post("/signin", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;


    // let user = null;
    const user = users.find((u) => {
        return u.username === username && u.password === password
    })
    if (!user) {
        return res.status(403).json({
            message: "Invalid Username or password"
        });
    }
    const token = jwt.sign({
        username: username
    }, JWT_SECRET);

    return res.json({
        message: "Login Successfully",
        token: token,
    })
}
)


app.get("/me", (req, res) => {
    let token = req.headers.token;


    try {
        const decodedinfo = jwt.verify(token, JWT_SECRET);
        // let user = null;
        const user = users.find((u) => {
            return u.username === decodedinfo.username
        })
        if (user) {
            return res.json({
                username: user.username
            });
        }
        return res.status(401).json({
            message: "unauthorized"
        })
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token"
        });
    }

})
app.listen(3000);