const express = require("express");
const { initializeDatabase } = require("./database/database");
const makersRouter = require("./routes/makers");
const toolsRouter = require("./routes/tools");
const loansRouter = require("./routes/loans");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (request, response) => {
  response.status(200).send({ message: "Welcome to ToolTown Makerspace API" });
});

app.use("/makers", makersRouter);
app.use("/tools", toolsRouter);
app.use("/loans", loansRouter);

app.use((error, request, response, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).send({ message: "Invalid JSON body" });
  }
  next(error);
});

const startServer = async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, () => console.log(`ToolTown server running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
};

startServer();
module.exports = app;