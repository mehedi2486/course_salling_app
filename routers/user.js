const { Router } = require("express");
const jwt = require("jsonwebtoken");
const userRouter = Router();
const { UserModel, purchaseModel } = require("../Data/db");
const bcrypt = require('bcrypt');
const {JWT_USER_PASSWORD} = require("../config");
const { usermiddleware } = require("../middleware/user");

userRouter.post("/signup", async (req, res) => {
  const { email, password, firstName, lastName } = req.body;
  

  const hashpassword = await bcrypt.hash(password,5);
  console.log(hashpassword);

  await UserModel.create({
    email,
    password:hashpassword,
    firstName,
    lastName,
  });

  res.json({
    message: "signup successful ",
  });
});

userRouter.post("/signin", async (req, res) => {
  const { email, password} = req.body;

  const user = await UserModel.findOne({//find will give all the [] array if no data match but findOne give you null if no data found
    email,
  });

  if(!user){
    res.status(403).json({
        message:"user not found"
    })
  }

  const decodehasnpassword = await bcrypt.compare(password,user.password);

  if (decodehasnpassword) {
    
    const token = jwt.sign(
      {
        id: user._id.toString(),
      },
      JWT_USER_PASSWORD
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

userRouter.get("/perchase",usermiddleware, async(req, res) => {
  const userId = req.userId;

    const perchases = await purchaseModel.find({
    userId,

   })

   res.json({
    perchases
   })

 
});




module.exports = {
  userRouter: userRouter,
};
