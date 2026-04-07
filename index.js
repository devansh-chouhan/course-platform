import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { userRoute } from "./routes/user.js";
import { courseRoute } from "./routes/course.js";
import { adminRoute } from "./routes/admin.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.use("/user", userRoute);
app.use("/course", courseRoute);
app.use("/admin", adminRoute);

async function main() {
  await mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.log(err);
    });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}
main();
