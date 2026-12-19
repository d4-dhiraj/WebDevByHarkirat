const {Router} = require("express");
const { userAuth } = require("../middlewares/auth");
const { purchaseModel, courseModel } = require("../db");
const courseRouter = Router();
const mongoose = require("mongoose");


courseRouter.post("/purchase",userAuth, async(req,res)=>{
    const userId = req.userId;
    const courseId = req.body.courseId;
    if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
        return res.status(400).json({ message: "Invalid courseId." });
    }

    try{
        let findCourse = await courseModel.findById(courseId)
    if(!findCourse){
        return res.status(404).json({
            message: "Course Not Found"
        })
    }
    const existingCourse = await purchaseModel.findOne({
        userId,
        courseId
    })
    if(existingCourse){
        return res.status(409).json({
            message: "Course Already Exist",
        })
    }
    await purchaseModel.create({
        userId,
        courseId
    })
    return res.status(201).json({
        message: "You have successfully bought this course."
    })
    }catch(e){
        console.error("Purchase error:", e);
        return res.status(500).json({
            "Error": e.message,
    })
}
    
});

courseRouter.get("/purchases",userAuth, async(req,res)=>{
    const userId = req.userId;
    try{
        const purchases = await purchaseModel.find({
        userId,
    })
    return res.json({
        purchases
    })
    }catch(e){
        return res.status(500).json({
            "Error": e.message,
        })
    }
    
});



courseRouter.get("/preview", async(req, res)=>{
    const courses = await courseModel.find({});
    res.json({
        courses
    })
})

module.exports = {
    courseRouter: courseRouter
}