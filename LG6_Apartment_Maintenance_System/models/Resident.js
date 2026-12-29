
const { isValidFlatNumber } = require("../config/validFlats");

const RESIDENT_VALIDATION = {
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 80,
  MIN_PASSWORD_LENGTH: 8,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

  isValidFullName(name) {
    return (
      typeof name === "string" &&
      name.trim().length >= 2 &&
      name.trim().length <= 80
    );
  },

  isValidEmail(email) {
    return (
      typeof email === "string" &&
      this.EMAIL_REGEX.test(email.trim())
    );
  },

  isValidPassword(password) {
    return (
      typeof password === "string" &&
      password.length >= 8
    );
  },

  isValidFlatNumber
};

module.exports = RESIDENT_VALIDATION;
