
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { getDB } = require("../config/db");
const { isValidFlatNumber } = require("../config/validFlats");

const residentCollection = () =>
  getDB().collection("residents");

function createToken(id) {
  return jwt.sign({ id: String(id) }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d"
  });
}

// REGISTER RESIDENT
async function registerResident(req, res, next) {
  try {
    const { fullName, email, password, flatNumber } = req.body;

    const normalizedEmail = String(email || "").trim().toLowerCase();

    if (!isValidFlatNumber(flatNumber)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid apartment flat number."
      });
    }

    const existingResident = await residentCollection().findOne({
      email: normalizedEmail
    });

    if (existingResident) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const resident = {
      fullName,
      email: normalizedEmail,
      password: hashedPassword,
      flatNumber: String(flatNumber).trim().toUpperCase(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await residentCollection().insertOne(resident);

    return res.status(201).json({
      success: true,
      message: "Resident registered successfully.",
      resident: {
        id: result.insertedId,
        fullName: resident.fullName,
        email: resident.email,
        flatNumber: resident.flatNumber
      },
      token: createToken(result.insertedId)
    });

  } catch (error) {
    next(error);
  }
}

// LOGIN RESIDENT
async function loginResident(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const resident = await residentCollection().findOne({
      email: String(email).trim().toLowerCase()
    });

    if (!resident || !(await bcrypt.compare(password, resident.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    return res.json({
      success: true,
      message: "Login successful.",
      resident: {
        id: resident._id,
        fullName: resident.fullName,
        email: resident.email,
        flatNumber: resident.flatNumber
      },
      token: createToken(resident._id)
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  registerResident,
  loginResident
};
