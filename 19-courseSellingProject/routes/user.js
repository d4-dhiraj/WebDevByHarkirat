const {Router} = require("express");
const userRouter = Router();
const bcrypt = require("bcrypt");
const { userModel } = require("../db");
const {z} = require("zod");
const jwt = require("jsonwebtoken");
const {userAuth} = require("../middlewares/auth");


userRouter.post("/signup", async (req, res)=>{
    const requiredBody = z.object({
        username: z.string().min(5).max(10),
        email: z.string().email(),
        password: z.string().min(8),
        firstName: z.string(),
        lastName: z.string(),
    })

    const parseDataWithSuccess = requiredBody.safeParse(req.body);
    if(!parseDataWithSuccess.success){
        return res.status(400).json({
            message:"Invalid Formet Of Data.",
        })
    }
    const { email, username, password } = parseDataWithSuccess.data;
    try{
        const hashPassword = await bcrypt.hash(password, 5)
    await userModel.create({
        email: email,
        username: username,
        password: hashPassword
    })
    return res.status(201).json({
        message:"You are signed up."
    })
    }catch(e){
        console.error("Signup error:", e);
        return res.status(403).json({
            message:"Error",
            error: e.message,
        })
    }
    
    
});


userRouter.post("/login", async (req,res)=>{
    const requiredBody = z.object({
        email: z.string().email(),
        password: z.string().min(8),
    })
    const parseDataWithSuccess = requiredBody.safeParse(req.body);
    if(!parseDataWithSuccess.success){
        return res.json({
            message: "Invalid Formet of Data"
        })
    }
    const email = req.body.email, password = req.body.password;
    try{
        const user = await userModel.findOne({
        email
    })
    if(!user){
        return res.status(403).json({
            message:"User Does not exist.",
        })
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if(!passwordMatch){
        return res.status(403).json({
            message: "Incorrect credentials."
        });
    }
    const token = await jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET, {
        expiresIn: "7d"
    });
    res.cookie("token", token,{
        httpOnly:true,
        sameSite: "lax",
        secure:process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.json({
        message: "Logged in successfully.",
        token
    })
    }catch(e){
        console.log(e);
        return res.status(500).json({
            message: "Something Wrong Here."
        });
    }
    
});

userRouter.get("/course",userAuth, async(req, res) =>{
    try {
        const user = await UserModel.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        return res.json({
            courses: user.courses,
        });
    } catch (e) {
        console.error(e);
        return res.status(500).json({ message: "Failed to fetch courses." });
    }
});
module.exports = {
    userRouter: userRouter
}