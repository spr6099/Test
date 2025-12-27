import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const findEmail = async (email) => {
  const user = await User.findOne({ email });
  return user;
};


export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // If  leave the password blank, bcrypt.hash will crash your server.
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    // MongoDB is case-sensitive, so it's best practice to convert emails to lowercase before saving or searching.
    const user = await findEmail(email.toLowerCase());

    if (user) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    const result = await newUser.save();

    const { password: _, ...userData } = result._doc;
    return res.status(200).json({ data: userData });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }
    const normalizedEmail = email.toLowerCase();
    const user = await findEmail(normalizedEmail);
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found please create one " });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(404).json({ message: "Invalid username and password" });
    }

    const { password: _, ...userData } = user._doc;

    const token = jwt.sign({ id: user._id }, process.env.JWT_TOKEN_SECRET, {
      expiresIn: "1d",
    });

    return res.status(200).json({
      message: "Login succesfull",
      token,
      user: userData,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
