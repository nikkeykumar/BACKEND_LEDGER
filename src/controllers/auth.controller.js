const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailServices = require("../services/email.services");
const tokenBlacklistModel = require("../models/blackList.model");
/**
 * - user register controller
 * - Post /api/auth/register */

const userRegisterController = async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const isemailExists = await userModel.findOne({ email: email });
    if (isemailExists) {
      return res.status(422).json({
        message: "User is already exists with this email",
        status: "false",
      });
    }
    const user = await userModel.create({ email, password, name });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });
    res.cookie("token", token);
    res.status(201).json({
      user: {
        _id: user._id,
        email: user.email,
        name: user.name,
      },
      token,
      status: "true",
    });
    await emailServices.sendRegistrationEmail(user.email, user.name);
  } catch (error) {
    res.status(500).json({ message: error.message, status: "false" });
  }
};
/**
 * - user login controller
 * - post /api/auth/login
 */
const userLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isuser = await userModel.findOne({ email }).select("+password");
    if (!isuser) {
      return res
        .status(401)
        .json({ message: "User is not found", status: "false" });
    }
    const isValidPass = await isuser.comparePassword(password);
    if (!isValidPass) {
      return res
        .status(401)
        .json({ message: "Invalid password", status: "false" });
    }
    const token = jwt.sign({ userId: isuser._id }, process.env.JWT_SECRET, {
      expiresIn: "3d",
    });
    res.cookie("token", token);
    res.status(200).json({
      user: {
        _id: isuser._id,
        email: isuser.email,
        name: isuser.name,
      },
      token,
      status: "true",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message, status: "false" });
  }
};
/**
 * user logout controller
 */
const userLogoutController = async (req, res) => {
  const token = req.cookies.token || req.headers.authorization?.split("")[1];
  if (!token) {
    return res
      .status(400)
      .json({ message: "Unauthorized access, token is missing" });
  }
  try {
    await tokenBlacklistModel.create({ token: token });
    res.clearCookie("token");
    res.status(200).json({ message: "Logout successfully", status: "true" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message, status: "false" });
  }
};
module.exports = {
  userRegisterController,
  userLoginController,
  userLogoutController,
};
