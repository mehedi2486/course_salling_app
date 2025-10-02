const express = require("express");
const adminRouter = express.Router();
const jwt = require("jsonwebtoken");
const { adminModel } = require("../Data/db");
const bcrypt = require("bcrypt");
const { z } = require("zod");
const {JWT_ADMIN_PASSWORD} = require("../config");
const{adminmiddleware} = require("../middleware/admin");
const course = require("./course");
const {courseModel} = require("../Data/db")



adminRouter.post("/signup", async (req, res) => {
  const { email, password, firstName, lastName } = req.body;

  const signupSchema = z.object({
    email: z.string().min(3).max(100),
    password: z.string().min(6).max(100),
    firstName: z.string().min(3).max(100),
    lastName: z.string().min(3).max(100)
  });

  const parseDataWithSucess = signupSchema.safeParse(req.body);

  if (!parseDataWithSucess.success) {
    res.json({
      message: "incorrect format",
      error: parseDataWithSucess.error,
    });
  }

  const hashpassword = await bcrypt.hash(password, 5);

  await adminModel.create({
    email,
    password:hashpassword,
    firstName,
    lastName,
  });

  res.json({
    message: "admin signup successfull",
  });
});

adminRouter.post("/signin", async(req, res) => {
  const { email, password} = req.body;

  const admin = await adminModel.findOne({//find will give all the [] array if no data match but findOne give you null if no data found
    email,
  });

  if(!admin){
    res.status(403).json({
        message:"admin not found"
    })
  }

  const decodehasnpassword = await bcrypt.compare(password,admin.password);

  if (decodehasnpassword) {
    
    const token = jwt.sign(
      {
        id: admin._id.toString(),
      },
      JWT_ADMIN_PASSWORD
    );

    res.json({
      token: token,
    });

  } else {
    res.status(403).json({
      message: "Incorrect credintial",
    });
  }
});



adminRouter.post("/course",adminmiddleware, async (req, res) => {

  const adminId = req.adminId;

  const{title, description, imageUrl, price} = req.body;

  const course = await courseModel.create ({
    title,
    description,
    imageUrl,
    price,
    creatorId:adminId
  })

  res.json({
    message: "course created",
    courseId : course._id
    
  });
});



adminRouter.put("/course",adminmiddleware, async(req, res) => {
  const adminId = req.adminId;

  const{title, description, imageUrl, price,courseId} = req.body;

  const course = await courseModel.updateOne ({
    _id: courseId,
    creator:adminId
  },
    {
    title,
    description,
    imageUrl,
    price,
    creatorId:adminId
  })

  res.json({
    message: "course updated",
    courseId : course._id
  });
});

adminRouter.get("/course/bulk",adminmiddleware, async(req, res) => {
  const adminId = req.adminId;

  const{title, description, imageUrl, price,courseId} = req.body;

  const courses = await courseModel.find ({
    _id: courseId,
    creator:adminId
  })

  res.json({
    message: "this is all the courses",
    courses
  });
});

module.exports = {
  adminRouter: adminRouter,
};
