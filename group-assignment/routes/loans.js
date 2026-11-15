const express = require("express");
const router = express.Router();
const { get, all, run } = require("../database/database");

router.get("/", async (request, response) => {
  try {
    const loans = await all(`
      SELECT loans.id, loans.status, loans.created_at, loans.maker_id, loans.tool_id,
             makers.name AS maker_name, tools.name AS tool_name
      FROM loans
      JOIN makers ON loans.maker_id = makers.id
      JOIN tools ON loans.tool_id = tools.id
      ORDER BY loans.id
    `);
    response.status(200).send(loans);
  } catch (error) {
    response.status(500).send({ message: "Unable to retrieve loans" });
  }
});

router.post("/", async (request, response) => {
  const { maker_id, tool_id } = request.body || {};
  if (!Number.isInteger(maker_id) || !Number.isInteger(tool_id)) {
    return response.status(400).send({ message: "maker_id and tool_id must be integers" });
  }
  try {
    const maker = await get("SELECT id FROM makers WHERE id = ?", [maker_id]);
    const tool = await get("SELECT id FROM tools WHERE id = ?", [tool_id]);
    if (!maker || !tool) return response.status(400).send({ message: "A valid maker_id and tool_id are required" });
    const result = await run(
      "INSERT INTO loans (maker_id, tool_id, status) VALUES (?, ?, 'pending')",
      [maker_id, tool_id]
    );
    response.status(201).send({ message: "Loan created with pending status", loanId: result.lastID, status: "pending" });
  } catch (error) {
    response.status(500).send({ message: "Unable to create loan" });
  }
});

router.patch("/:loanId/status", async (request, response) => {
  const { status } = request.body || {};
  const nextStatus = { pending: "approved", approved: "done" };
  try {
    const loan = await get("SELECT * FROM loans WHERE id = ?", [request.params.loanId]);
    if (!loan) return response.status(404).send({ message: "Loan not found" });
    if (nextStatus[loan.status] !== status) {
      return response.status(400).send({ message: "Invalid status change" });
    }
    await run("UPDATE loans SET status = ? WHERE id = ?", [status, request.params.loanId]);
    response.status(200).send({ message: "Loan status updated successfully", status });
  } catch (error) {
    response.status(500).send({ message: "Unable to update loan status" });
  }
});

module.exports = router;