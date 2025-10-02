const {Router} = require("express");
const {usermiddleware} = require("../middleware/user")
const {purchaseModel, courseModel} = require("../Data/db")
const courseRouter = Router();




courseRouter.post('/purchase',usermiddleware, async function(req, res){
   const userId = req.userId;
   const courseId = req.body.courseId;

   await purchaseModel.create({
    userId,
    courseId

   })

   res.json({
    message:"course bought successful"
   })


})

courseRouter.get('/preview', async function(req, res){

    const courses = await courseModel.find({});

     res.json({
        message: courses
    })


}) 

module.exports = {
    courseRouter: courseRouter
}
