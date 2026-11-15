const express = require("express");
const router = express.Router();
const { get, all, run } = require("../database/database");

const validTool = body =>
  typeof body.name === "string" && body.name.trim() !== "" &&
  typeof body.kind === "string" && body.kind.trim() !== "";

router.get("/", async (request, response) => {
  try {
    const { kind } = request.query;
    if (kind !== undefined && (typeof kind !== "string" || kind.trim() === "")) {
      return response.status(400).send({ message: "Kind query parameter must be a non-empty string" });
    }
    const tools = kind === undefined
      ? await all("SELECT * FROM tools ORDER BY id")
      : await all("SELECT * FROM tools WHERE LOWER(kind) = LOWER(?) ORDER BY id", [kind.trim()]);
    response.status(200).send(tools);
  } catch (error) {
    response.status(500).send({ message: "Unable to retrieve tools" });
  }
});

router.get("/:toolId", async (request, response) => {
  try {
    const tool = await get("SELECT * FROM tools WHERE id = ?", [request.params.toolId]);
    if (!tool) return response.status(404).send({ message: "Tool not found" });
    response.status(200).send(tool);
  } catch (error) {
    response.status(500).send({ message: "Unable to retrieve tool" });
  }
});

router.post("/", async (request, response) => {
  const { name, kind, description = "" } = request.body || {};
  if (!validTool({ name, kind }) || typeof description !== "string") {
    return response.status(400).send({ message: "Name and kind are required; description must be text" });
  }
  try {
    const result = await run("INSERT INTO tools (name, kind, description) VALUES (?, ?, ?)",
      [name.trim(), kind.trim(), description.trim()]);
    response.status(201).send({ message: "Tool added successfully", toolId: result.lastID });
  } catch (error) {
    response.status(500).send({ message: "Unable to add tool" });
  }
});

router.put("/:toolId", async (request, response) => {
  const { name, kind, description = "" } = request.body || {};
  if (!validTool({ name, kind }) || typeof description !== "string") {
    return response.status(400).send({ message: "Name and kind are required; description must be text" });
  }
  try {
    const result = await run("UPDATE tools SET name = ?, kind = ?, description = ? WHERE id = ?",
      [name.trim(), kind.trim(), description.trim(), request.params.toolId]);
    if (result.changes === 0) return response.status(404).send({ message: "Tool not found" });
    response.status(200).send({ message: "Tool updated successfully" });
  } catch (error) {
    response.status(500).send({ message: "Unable to update tool" });
  }
});

router.delete("/:toolId", async (request, response) => {
  try {
    const result = await run("DELETE FROM tools WHERE id = ?", [request.params.toolId]);
    if (result.changes === 0) return response.status(404).send({ message: "Tool not found" });
    response.status(200).send({ message: "Tool deleted successfully" });
  } catch (error) {
    response.status(500).send({ message: "Unable to delete tool. It may be referenced by a loan." });
  }
});

module.exports = router;