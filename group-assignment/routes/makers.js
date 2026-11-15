const express = require("express");
const router = express.Router();
const { get, all } = require("../database/database");

router.get("/", async (request, response) => {
  try {
    response.status(200).send(await all("SELECT * FROM makers ORDER BY id"));
  } catch (error) {
    response.status(500).send({ message: "Unable to retrieve makers" });
  }
});

router.get("/:makerId", async (request, response) => {
  try {
    const maker = await get("SELECT * FROM makers WHERE id = ?", [request.params.makerId]);
    if (!maker) return response.status(404).send({ message: "Maker not found" });
    response.status(200).send(maker);
  } catch (error) {
    response.status(500).send({ message: "Unable to retrieve maker" });
  }
});

module.exports = router;