const express = require("express");
const {UserModel, TodoModel} = require("./db");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "d4dhiraj";
const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://mrcobra7866:ofy1Sqv7cCyg7Gk6@clusterfortesting.w1og7nb.mongodb.net/todoAppDatabase");
const app = express();



app.use(express.json());

app.post("/signup", async (req,res)=>{
    const email = req.body.email;
    const username = req.body.username;
    const password = req.body.password;
    await UserModel.create({
        email: email,
        username: username,
        password: password
    });

    res.json({
        message: "You are Signed Up.",
    })
});

app.post("/login", async (req,res)=>{
    const email = req.body.email;
    const password = req.body.password;
    const user = await UserModel.findOne({
        email: email,
        password: password
    })

    if(user){
        const token = jwt.sign({
            id: user._id,
        },JWT_SECRET)
        res.json({
            token: token,
        })
    }else{
        res.status(403).json({
            message:"Incorrect credentials.",
        })
    }
})

app.post("/todo", auth, async (req,res)=>{
    const todoTitle = req.body.title;
    const isComplete = req.body.isComplete;
    const userId = req.userId;
    await TodoModel.create({
        title: todoTitle,
        isComplete: isComplete,
        userId: userId
    })
    res.json({
        message: "Todo Added."
    });
});

function auth(req, res, next){
    const token = req.headers.token;
    const decodeData = jwt.verify(token, JWT_SECRET);
    if(decodeData){
        req.userId = decodeData.id;
        next();
    }else{
        return res.status(403).json({
            message:"Incorrect Credentials"
        })
    }
}

app.get("/todos", auth, async (req,res)=>{
    const userId = req.userId;
    const todos = await TodoModel.find({
        userId: userId
    })
    if(todos.length > 0){
        res.json(todos);
    }
    else{
        res.json({
            message: "There is no todo."
        })
    }
});

app.listen(3000);