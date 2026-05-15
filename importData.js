const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fs = require("fs");

const Data = require("./models/Data");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    const jsonData = JSON.parse(
      fs.readFileSync("./jsondata.json", "utf-8")
    );

    Data.insertMany(jsonData)
      .then(() => {
        console.log("Data Imported Successfully");
        process.exit();
      })
      .catch((err) => {
        console.log(err);
        process.exit(1);
      });
  })
  .catch((err) => console.log(err));