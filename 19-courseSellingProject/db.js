// const express = require("express");
// const app = express();
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;



// mongoose.connect(process.env.DB_URL);
// console.log("Connected To DB")

const userSchema = new mongoose.Schema({
    username: String,
    email: {type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String,
})

const adminSchema = new mongoose.Schema({
    username: String,
    email: {type: String, unique: true},
    password: String,
    firstName: String,
    lastName: String,
})

const courseSchema = new mongoose.Schema({
    title: String,
    description: String,
    price: Number,
    imageUrl: String,
    creatorId: ObjectId,
})

const purchaseSchema = new mongoose.Schema({
    userId: ObjectId,
    courseId: ObjectId
})


const userModel = mongoose.model("user", userSchema);
const adminModel = mongoose.model("admin", adminSchema);

const courseModel = mongoose.model("course", courseSchema);
const purchaseModel = mongoose.model("purchase", purchaseSchema);

module.exports = {
    userModel,
    adminModel,
    courseModel,
    purchaseModel
}