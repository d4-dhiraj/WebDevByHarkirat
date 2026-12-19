const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const app = express();
const {userRouter} = require("./routes/user");
const {adminRouter} = require("./routes/admin");
const {courseRouter} = require("./routes/course");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(cookieParser());


app.use("/user", userRouter);

app.use("/course", courseRouter);

app.use("/admin", adminRouter); 


async function main() {
    if (!process.env.DB_URL) {
        throw new Error("DB_URL is missing in .env");
    }
    await mongoose.connect(process.env.DB_URL);
    app.listen(3000, () => {
        console.log("Listening on port 3000");
    });
}
main().catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
});