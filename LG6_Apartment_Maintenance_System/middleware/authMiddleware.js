
const jwt = require("jsonwebtoken");
const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Provide a Bearer token."
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Validate the resident ID
    if (!ObjectId.isValid(decoded.id) ||
        String(new ObjectId(decoded.id)) !== String(decoded.id)) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token."
      });
    }

    // Find resident using MongoClient
    const resident = await getDB()
      .collection("residents")
      .findOne(
        { _id: new ObjectId(decoded.id) },
        { projection: { password: 0 } }
      );

    if (!resident) {
      return res.status(401).json({
        success: false,
        message: "The account for this token no longer exists."
      });
    }

    // Attach authenticated resident to request
    req.resident = resident;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token."
    });
  }
}

module.exports = { protect };
