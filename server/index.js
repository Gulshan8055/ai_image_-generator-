import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import * as dotenv from "dotenv";
import generateImageRoute from "./routes/GenerateImage.js";
import postsRouter from "./routes/Posts.js";

dotenv.config();
const app = express();
const port = process.env.PORT;
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/generateImage/", generateImageRoute);
app.use("/api/post/", postsRouter);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({
    message: "hello developer ",
  });
});

const connectDB = () => {
  mongoose.set("strictQuery", true);
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("CONNECT TO MONGODB"))
    .catch((err) => {
      console.error("falied to connection");
      console.log(err);
    });
};
const stateserver = async () => {
  try {
    connectDB();
    app.listen(port, () =>
      console.log(`app is listen in is port http://localhost:${port}`),
    );
  } catch (error) {
    console.log(error);
  }
};
stateserver();
