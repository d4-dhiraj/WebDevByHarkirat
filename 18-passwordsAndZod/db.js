const mongoose = require("mongoose");

const Schema = mongoose.Schema;
const ObjectId = mongoose.ObjectId;

const User = new Schema({
    email: String,
    username: String,
    password: String,
})

const Todo = new Schema({
    title: String,
    isComplete: Boolean,
    userId: ObjectId
})

const UserModel = mongoose.model("user", User);

const TodoModel = mongoose.model("todos", Todo);

module.exports = {
    UserModel: UserModel,
    TodoModel: TodoModel
}