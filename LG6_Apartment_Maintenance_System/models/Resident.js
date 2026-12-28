const mongoose = require("mongoose");
const { isValidFlatNumber } = require("../config/validFlats");

const residentSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"]
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      select: false
    },
    flatNumber: {
      type: String,
      required: [true, "Flat number is required"],
      uppercase: true,
      trim: true,
      validate: {
        validator: isValidFlatNumber,
        message: "This flat number is not in the configured apartment flat list"
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resident", residentSchema);
