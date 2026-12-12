const bcrypt = require("bcrypt");
const express = require("express");
const {UserModel, TodoModel} = require("./db");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "d4dhiraj";
const mongoose = require("mongoose");
const {z} = require("zod");


mongoose.connect("mongodb+srv://mrcobra7866:ofy1Sqv7cCyg7Gk6@clusterfortesting.w1og7nb.mongodb.net/todoAppDatabase");
const app = express();

app.use(express.json());



app.post("/signup", async (req,res)=>{
    const requiredBody = z.object({
        email: z.string().min(5).max(50).email(),
        username: z.string().min(5).max(20),
        password: z.string().min(5).max(50).regex(/[A-Z]/).regex(/[a-z]/).regex(/[^a-zA-Z0-9]/).regex(/[0-9]/),
    })

    // const parseData = requiredBody.parse(req.body);
    const parseDataWithSuccess = requiredBody.safeParse(req.body);
    if(!parseDataWithSuccess.success){
        return res.json({
            message: "Incorrect Formet",
            error: parseDataWithSuccess.error,
        })
    }

    const email = req.body.email;
    const username = req.body.username;
    const password = req.body.password;

   
        const hashPassword = await bcrypt.hash(password, 5);
        await UserModel.create({
            email: email,
            username: username,
            password: hashPassword
        });
    
        res.json({
            message: "You are Signed Up.",
        })
    
    
});

app.post("/login", async (req,res)=>{
    const requiredBody = z.object({
        email: z.string().min(5).max(50).email(),
        password: z.string().min(5).max(50),
    })


    const parseDataWithSuccess = requiredBody.safeParse(req.body);
    if(!parseDataWithSuccess.success){
        return res.status(400).json({
            message: "Incorrect Formet",
            error: parseDataWithSuccess.error,
        })
    }

    const { email, password } = parseDataWithSuccess.data;
    // const email = req.body.email;
    // const password = req.body.password;
        // const hashPassword = await bcrypt.hash(password, 5);
        try{
            const user = await UserModel.findOne({
                email: email,
            })
            if(!user){
                return res.status(403).json({
                    message:"User Does not exist.",
                })
            }
            const passwordMatch = await bcrypt.compare(password, user.password)
            
            if(!passwordMatch){
                return res.status(403).json({
                    message: "Incorrect credentials."
                });
            }
            const token = jwt.sign({
                id: user._id,
            },JWT_SECRET)
            return res.json({
                token: token,
            })
        
    
   
    }catch (e) {
        console.log(e);

        return res.status(500).json({
            message: "Internal server error."
        });
    }
});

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