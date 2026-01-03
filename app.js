import 'dotenv/config';
import express from "express";
import sendMail from "./sendMail.js";


const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let message = null;
let OTP = null;

app.get("/", (req, res) => {
  res.render("index", { message }) && (message = null); 
});

app.post("/", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.render("index", { message: "Please provide a valid email address." });
  }
  try {
    OTP = await sendMail(email.toLowerCase().trim());
    return res.redirect("/otp");
  } catch (err) {
    return res.render("index", { message: "Failed to send OTP. Please try again." });    
  }
});

app.get("/otp", (req, res) => {
  res.render("otp");
});

app.post("/success", (req, res) => {
  const { otp } = req.body;
  console.log("Received OTP for verification:", otp);
  // OTP verification logic would go here
  if (otp === null || otp === "") {
    return res.redirect("/otp");
  }
  if (otp !== OTP) {
    message = "Invalid OTP. Please try again.";
    return res.redirect("/");
  }
  OTP = null; // Invalidate OTP after successful verification
  res.render("success");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
