require('dotenv').config()
const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const {userRouter} = require("./routers/user");
const { courseRouter} = require("./routers/course")
const {adminRouter} = require("./routers/admin")
const { UserModel,adminModel,courseModel,purchaseModel} = require("./Data/db")



const app = express();


app.use(express.json());

app.use(express.json());
app.use("/api/v1/user", userRouter);
app.use("/api/v1/course", courseRouter);
app.use("/api/v1/admin",adminRouter);






async function main() {
await mongoose.connect(process.env.MONGO_URL);
app.listen(6000);
console.log("listening in 5000");

}

main()
