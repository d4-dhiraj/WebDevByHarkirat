const {Router} = require("express");
const adminRouter = Router();
const {adminModel, courseModel} = require("../db");
const {z} = require("zod");
const bcrypt = require("bcrypt")
const {adminAuth} = require("../middlewares/auth");
const jwt = require("jsonwebtoken");


adminRouter.post("/signup", async(req,res)=>{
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
        await adminModel.create({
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
adminRouter.post("/login", async(req, res)=>{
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
        const admin = await adminModel.findOne({
        email
    })
    if(!admin){
        return res.status(403).json({
            message:"Admin Does not exist.",
        })
    }
    const passwordMatch = await bcrypt.compare(password, admin.password);
    if(!passwordMatch){
        return res.status(403).json({
            message: "Incorrect credentials."
        });
    }
    const token = await jwt.sign({
        id: admin._id,
    }, process.env.JWT_ADMIN, {
        expiresIn: "7d"
    });
    res.cookie("adminToken", token,{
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

adminRouter.post("/course", adminAuth, async (req,res)=>{
    const adminId = req.adminId;

    const {title, description, imageUrl, price} = req.body;

    const course = await courseModel.create({
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
        creatorId: adminId
    })
    return res.json({
        message: "Course Created",
        courseId: course._id,
    })
})

// adminRouter.delete("/deletecourse", (req,res)=>{

// })


adminRouter.get("/course/bulk", adminAuth, async(req, res)=>{
    let adminId = req.adminId;
    const courses = await courseModel.find({
        creatorId: adminId,
    })
    res.json({
        message: "List Of Courses:",
        courses
    })
})
adminRouter.put("/course/:id", adminAuth, async(req,res)=>{
    let courseId = req.params.id;
    const {title, description, imageUrl, price} = req.body;
    const courseInfo = await courseModel.findOne({
        _id: courseId,
    })
    if(!courseInfo){
        return res.status(403).json({
            message: "CourseId Wrong",
        })
    }
    if(req.adminId != courseInfo.creatorId){
        return res.status(403).json({
            message: "Invalid Admin",
        })
    }
    let course = await courseModel.updateOne({
        _id: courseId,
    },{
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
    })
    return res.json({
        message: "Course Updated",
    })
    
    
})

module.exports = {
    adminRouter: adminRouter
}