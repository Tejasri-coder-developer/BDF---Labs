const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { validateRequestInput } = require("../middleware/validate");
const {
  createRequest,
  getMyRequests,
  getRequestById,
  updateRequest,
  deleteRequest
} = require("../controllers/requestController");

const router = express.Router();

// All maintenance request endpoints require a valid resident JWT.
router.use(protect);

router.route("/")
  .post(validateRequestInput, createRequest)
  .get(getMyRequests);

router.route("/:id")
  .get(getRequestById)
  .put(updateRequest)
  .delete(deleteRequest);

module.exports = router;
