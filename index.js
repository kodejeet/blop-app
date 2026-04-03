import express, { urlencoded } from "express";
import path from "path";
import mongoose from "mongoose"
import { fileURLToPath } from "url";
import router from "./routes/user.js"


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: false }))

mongoose
  .connect("mongodb://localhost:27017/blog-app")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));



app.get("/", (req, res) => {
  res.redirect("/signin");
});

app.get("/signin", (req, res) => {
  res.render("signin");
});

app.get("/signup", (req, res) => {
  res.render("signup");
});

app.get("/home", (req, res) => {
  res.render("home", { user: { fullName: "kode" } });
});

app.use("/user", router)

app.listen(8000, () => console.log("Server running on http://localhost:8000"));
