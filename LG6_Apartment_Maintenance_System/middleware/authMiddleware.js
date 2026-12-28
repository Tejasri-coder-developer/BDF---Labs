const jwt = require("jsonwebtoken");
const Resident = require("../models/Resident");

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
    const resident = await Resident.findById(decoded.id).select("-password");

    if (!resident) {
      return res.status(401).json({
        success: false,
        message: "The account for this token no longer exists."
      });
    }

    // Role 4: attach the authenticated resident to the request.
    // Controllers use this ID to enforce the Access rule.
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
