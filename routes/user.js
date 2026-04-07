import { Router } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { userModel } from "../db.js";

dotenv.config();

const userRoute = Router();

userRoute.post("/signup", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  const user = await userModel.findOne({ email });
  if (user) {
    return res.json({ message: "User already exists" });
  }
  const newUser = await userModel.create({
    firstName,
    lastName,
    email,
    password,
  });
  await newUser.save();
  res.json({ message: "User created successfully" });
});

userRoute.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email, password });
  if (user) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_USER_PASSWORD);
    return res.json({ token });
  }
  return res.json({ message: "Invalid credentials" });
});

userRoute.get("/purchases", (req, res) => {
  res.json({ message: "Purchases fetched successfully" });
});

export { userRoute };
