import mongoose from "mongoose";
import { createHmac, randomBytes } from "node:crypto";
// const { password, SHA256 } = require("bun");

const { Schema, model } = mongoose;

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
    profileImageURL: {
      type: String,
      default: "./public/default.jpg",
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
  },
  { timestamps: true }
);

userSchema.pre("save", function (next) {
  const user = this;

  if (!user.isModified("password")) return;

  const salt = randomBytes(16).toString();
  const hashedPassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashedPassword;
  next();
});

userSchema.statics.matchPassword = async function (email, password) {
  const user = await this.findOne({ email });
  //   if (!user) return false;
  if (!user) throw new Error("User not found");

  const salt = user.salt;
  const hashedPassword = user.password;

  const userProvidedHashed = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  if (hashedPassword !== userProvidedHashed)
    throw new Error("Incorrect Password.");

  // return hashedPassword === userProvidedHashed
  // return { ...user, password: undefined, salt: undefined }
  return user;
};

const User = model("user", userSchema);

export default model("User", userSchema);
