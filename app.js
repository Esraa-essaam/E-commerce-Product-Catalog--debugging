require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("DB Connected");
  } catch (err) {
    console.log(err);
  }
};


connectDB();

app.use("/api", productRoutes);


app.listen(process.env.PORT || 3000, () =>
  console.log("Server Running")
);