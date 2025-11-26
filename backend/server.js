import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose
  .connect(
    "mongodb+srv://abhishekyydv:abhishekyydv@mppt-ssl.hncryvr.mongodb.net/?appName=MPPT-SSL"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((e) => console.log("DB error", e));

const Schema = new mongoose.Schema({
  deviceId: String,
  voltage: Number,
  current: Number,
  power: Number,
  status: String,
  time: { type: Date, default: Date.now },
});
const Solar = mongoose.model("solar_data", Schema);

app.post("/upload", async (req, res) => {
  await new Solar(req.body).save();
  res.send("OK");
});

app.get("/latest", async (req, res) => {
  const data = await Solar.find().sort({ _id: -1 }).limit(50);
  res.json(data);
});

app.listen(5000, () => console.log("API Running on 5000"));
