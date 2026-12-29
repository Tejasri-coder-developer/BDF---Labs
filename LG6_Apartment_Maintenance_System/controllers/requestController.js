
const { ObjectId } = require("mongodb");

const { getDB } = require("../config/db");

const {
  STATUSES,
  CATEGORIES,
  PRIORITIES
} = require("../models/MaintenanceRequest");

const { isValidFlatNumber } = require("../config/validFlats");

const maintenanceCollection = () =>
  getDB().collection("maintenancerequests");

function isValidObjectId(id) {
  return ObjectId.isValid(id) &&
    String(new ObjectId(id)) === String(id);
}

// CREATE REQUEST
async function createRequest(req, res, next) {
  try {
    const { title, description, category, priority } = req.body;
    const flatNumber = req.resident.flatNumber;

    if (!isValidFlatNumber(flatNumber)) {
      return res.status(400).json({
        success: false,
        message: "Your registered flat number is not valid. Contact the apartment manager."
      });
    }

    if (!CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: `Category must be one of: ${CATEGORIES.join(", ")}.`
      });
    }

    if (priority && !PRIORITIES.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: `Priority must be one of: ${PRIORITIES.join(", ")}.`
      });
    }

    const request = {
      resident: req.resident._id,
      flatNumber,
      title,
      description,
      category,
      priority: priority || "Medium",
      status: "Submitted",
      statusHistory: [
        {
          status: "Submitted",
          changedAt: new Date()
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await maintenanceCollection().insertOne(request);

    request._id = result.insertedId;

    res.status(201).json({
      success: true,
      message: "Maintenance request created.",
      request
    });

  } catch (error) {
    next(error);
  }
}

// GET MY REQUESTS
async function getMyRequests(req, res, next) {
  try {
    const requests = await maintenanceCollection()
      .find({
        resident: req.resident._id
      })
      .sort({ createdAt: -1 })
      .toArray();

    res.json({
      success: true,
      count: requests.length,
      requests
    });

  } catch (error) {
    next(error);
  }
}

// GET REQUEST BY ID
async function getRequestById(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID."
      });
    }

    const request = await maintenanceCollection().findOne({
      _id: new ObjectId(req.params.id),
      resident: req.resident._id
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found for this resident."
      });
    }

    res.json({
      success: true,
      request
    });

  } catch (error) {
    next(error);
  }
}

// UPDATE REQUEST
async function updateRequest(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID."
      });
    }

    const collection = maintenanceCollection();

    const filter = {
      _id: new ObjectId(req.params.id),
      resident: req.resident._id
    };

    const request = await collection.findOne(filter);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found for this resident."
      });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Update request cannot be empty."
      });
    }

    if (request.status === "Closed") {
      return res.status(403).json({
        success: false,
        message: "This request is Closed and locked. It cannot be modified."
      });
    }

    // Validate category
    if (
      req.body.category !== undefined &&
      !CATEGORIES.includes(req.body.category)
    ) {
      return res.status(400).json({
        success: false,
        message: `Category must be one of: ${CATEGORIES.join(", ")}.`
      });
    }

    // Validate priority
    if (
      req.body.priority !== undefined &&
      !PRIORITIES.includes(req.body.priority)
    ) {
      return res.status(400).json({
        success: false,
        message: `Priority must be one of: ${PRIORITIES.join(", ")}.`
      });
    }

    // Validate title
    if (req.body.title !== undefined) {
      if (
        typeof req.body.title !== "string" ||
        req.body.title.trim().length < 4 ||
        req.body.title.trim().length > 100
      ) {
        return res.status(400).json({
          success: false,
          message: "Title must contain 4 to 100 characters."
        });
      }
    }

    // Validate description
    if (req.body.description !== undefined) {
      if (
        typeof req.body.description !== "string" ||
        req.body.description.trim().length < 10 ||
        req.body.description.trim().length > 1000
      ) {
        return res.status(400).json({
          success: false,
          message: "Description must contain 10 to 1000 characters."
        });
      }
    }

    // Prevent flat number modification
    if (
      req.body.flatNumber !== undefined &&
      String(req.body.flatNumber).trim().toUpperCase() !== request.flatNumber
    ) {
      return res.status(400).json({
        success: false,
        message: "A maintenance request cannot be moved to another flat."
      });
    }

    const updateFields = {};

    const allowedFields = [
      "title",
      "description",
      "category",
      "priority"
    ];

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateFields[field] =
          typeof req.body[field] === "string"
            ? req.body[field].trim()
            : req.body[field];
      }
    }

    // Validate status progression
    if (req.body.status !== undefined) {
      if (
        typeof req.body.status !== "string" ||
        !STATUSES.includes(req.body.status)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid request status."
        });
      }

      const currentIndex = STATUSES.indexOf(request.status);
      const nextIndex = STATUSES.indexOf(req.body.status);

      if (nextIndex !== currentIndex + 1) {
        return res.status(400).json({
          success: false,
          message: "Status can move only to the next stage."
        });
      }

      updateFields.status = req.body.status;

      updateFields.statusHistory = [
        ...(request.statusHistory || []),
        {
          status: req.body.status,
          changedAt: new Date()
        }
      ];
    }

    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update."
      });
    }

    updateFields.updatedAt = new Date();

    const result = await collection.updateOne(
      {
        ...filter,
        status: request.status
      },
      {
        $set: updateFields
      }
    );

    if (result.matchedCount === 0) {
      return res.status(409).json({
        success: false,
        message: "Request was modified by another operation. Please try again."
      });
    }

    const updatedRequest = await collection.findOne(filter);

    res.json({
      success: true,
      message: "Request updated successfully.",
      request: updatedRequest
    });

  } catch (error) {
    next(error);
  }
}

// DELETE REQUEST
async function deleteRequest(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID."
      });
    }

    const result = await maintenanceCollection().deleteOne({
      _id: new ObjectId(req.params.id),
      resident: req.resident._id,
      status: "Submitted"
    });

    if (result.deletedCount === 0) {
      const request = await maintenanceCollection().findOne({
        _id: new ObjectId(req.params.id),
        resident: req.resident._id
      });

      if (!request) {
        return res.status(404).json({
          success: false,
          message: "Request not found for this resident."
        });
      }

      return res.status(403).json({
        success: false,
        message: "Only a Submitted request can be deleted."
      });
    }

    res.json({
      success: true,
      message: "Submitted request deleted successfully."
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  createRequest,
  getMyRequests,
  getRequestById,
  updateRequest,
  deleteRequest
};
