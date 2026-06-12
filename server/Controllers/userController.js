const UserModel = require('../Models/Usermodel');

const register = async (req, res) => {
console.log("BODY =", req.body);
  try {

    const { email, name, photoUrl } = req.body;

    const userExist = await UserModel.findOne({
      email
    });

    if (!userExist) {

      const newUser = new UserModel({
        email,
        name,
        photoUrl
      });

      await newUser.save();

      return res.status(201).json({
        message: "User Registered Successfully",
        user: newUser
      });
    }

    return res.status(200).json({
      message: "Welcome Back",
      user: userExist
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      error: "Server Error",
      message: error.message
    });

  }
};

const getresumeforallusers=async(req,res)=>{
    try{

    }
    catch(err){
        res.status(500).json({
            error:'Server Error',
            message:err.message
        })
    }
}
module.exports = register;