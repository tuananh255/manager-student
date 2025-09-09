const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5000;
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const dbConnect = require("./config/dbConnect");
const userRoutes = require("./routers/userRoutes");
// const dotenv = require('dotenv/config')
// console.log(dotenv.api)


dbConnect()
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: false,
  })
);
app.use(cookieParser());


app.use("/api/auth", userRoutes);




app.listen(PORT, () => {
  console.log(
    `Server is running at PORT ${PORT}`
  );
});
