const {Router} = require("express");
const adminRouter = Router();
const {adminModel} = require("../db");
const {z} = require("zod");

adminRouter.post("/signup", (req,res)=>{

});
adminRouter.post("/login", (req, res)=>{

});

adminRouter.post("/newcourse", (req,res)=>{

})

adminRouter.delete("/deletecourse", (req,res)=>{

})
adminRouter.put("/course/:id", (req,res)=>{

})

module.exports = {
    adminRouter: adminRouter
}