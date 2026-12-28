const mongoose = require("mongoose");

const STATUSES = ["Submitted", "In Progress", "Resolved", "Closed"];
const CATEGORIES = ["Plumbing", "Electrical", "Lift", "Cleaning", "Carpentry", "Other"];
const PRIORITIES = ["Low", "Medium", "High", "Urgent"];

const maintenanceRequestSchema = new mongoose.Schema(
  {
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resident",
      required: true,
      index: true
    },
    flatNumber: {
      type: String,
      required: [true, "Flat number is required"],
      uppercase: true,
      trim: true
    },
    title: {
      type: String,
      required: [true, "Request title is required"],
      trim: true,
      minlength: 4,
      maxlength: 100
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: 10,
      maxlength: 1000
    },
    category: {
      type: String,
      enum: CATEGORIES,
      required: true
    },
    priority: {
      type: String,
      enum: PRIORITIES,
      default: "Medium"
    },
    status: {
      type: String,
      enum: STATUSES,
      default: "Submitted"
    },
    statusHistory: [
      {
        status: {
  type: String,
  enum: STATUSES,
  required: true
},
        changedAt: { type: Date, default: Date.now }
      }
    ]
  },
  { timestamps: true }
);

maintenanceRequestSchema.pre("validate", function (next) {
  if (this.isNew && this.statusHistory.length === 0) {
    this.statusHistory.push({ status: this.status || "Submitted" });
  }
  next();
});

module.exports = {
  MaintenanceRequest: mongoose.model("MaintenanceRequest", maintenanceRequestSchema),
  STATUSES,
  CATEGORIES,
  PRIORITIES
};
