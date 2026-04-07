import { Router } from "express";
import { userMiddleware } from "../middlewares/user.js";
import { purchaseModel, courseModel } from "../db.js";

const courseRoute = Router();

courseRoute.post("/purchase", userMiddleware, async (req, res) => {
  const userId = req.userId;
  const courseId = req.body.courseId;

  await purchaseModel.create({
    userId,
    courseId,
  });
  res.json({ message: "Purchase complete!" });
});

courseRoute.get("/preview", async (req, res) => {
  const courses = await courseModel.find({});

  res.json({ courses });
});

export { courseRoute };
