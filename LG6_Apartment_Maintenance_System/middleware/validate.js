
function validateRegistration(req, res, next) {
  const { fullName, email, password, flatNumber } = req.body;

  if (!fullName || !email || !password || !flatNumber) {
    return res.status(400).json({
      success: false,
      message: "fullName, email, password and flatNumber are required."
    });
  }

  if (typeof fullName !== "string" || fullName.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Full name must contain at least 2 characters."
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(String(email).trim())) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address."
    });
  }

  if (String(password).length < 8) {
    return res.status(400).json({
      success: false,
      message: "Password must contain at least 8 characters."
    });
  }

  if (typeof flatNumber !== "string" || !flatNumber.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid flat number is required."
    });
  }

  next();
}

function validateRequestInput(req, res, next) {
  const { title, description, category } = req.body;

  if (req.method === "POST" && (!title || !description || !category)) {
    return res.status(400).json({
      success: false,
      message: "title, description and category are required."
    });
  }

  next();
}

module.exports = { validateRegistration, validateRequestInput };
