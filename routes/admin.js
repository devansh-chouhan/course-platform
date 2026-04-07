import { Router } from "express";
import { adminModel, courseModel } from "../db.js";
import { adminMiddleware } from "../middlewares/admin.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const adminRoute = Router();

adminRoute.post("/signup", async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  const user = await adminModel.findOne({ email });
  if (user) {
    return res.json({ message: "User already exists" });
  }
  const newUser = await adminModel.create({
    firstName,
    lastName,
    email,
    password,
  });
  await newUser.save();
  res.json({ message: "User created successfully" });
});

adminRoute.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await adminModel.findOne({ email, password });
  if (user) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_ADMIN_PASSWORD);
    return res.json({ token });
  }
  return res.json({ message: "Invalid credentials" });
});

adminRoute.post("/course", adminMiddleware, async (req, res) => {
  const adminId = req.userId;
  const { title, description, price, imageUrl } = req.body;
  const newCourse = courseModel.create({
    title,
    description,
    price,
    imageUrl,
    creatorId: adminId,
  });

  res.json({
    message: "Course created successfully",
    courseId: newCourse._id,
  });
});

adminRoute.put("/course", adminMiddleware, async (req, res) => {
  const adminId = req.userId;
  const { title, description, price, imageUrl, courseId } = req.body;

  const course = await courseModel.updateOne(
    {
      _id: courseId,
      creatorId: adminId,
    },
    {
      title,
      description,
      price,
      imageUrl,
    },
  );

  res.json({
    message: "Course updated successfully",
  });
});

adminRoute.get("/course/bulk", adminMiddleware, async (req, res) => {
  const adminId = req.userId;
  const courses = await courseModel.find({ creatorId: adminId });
  res.json({
    message: "Courses fetched successfully",
    courses,
  });
});

export { adminRoute };
