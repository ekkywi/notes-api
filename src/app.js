const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const noteRoutes = require("./routes/notes.routes");

const app = express();

app.use(cors());
app.use(express.json());

const mainApiRouter = express.Router();

mainApiRouter.use("/auth", authRoutes);
mainApiRouter.use("/notes", noteRoutes);

app.use("/notes-api", mainApiRouter);

app.get("/", (req, res) => {
  res.json({ message: "Selamat datang di Note API v1" });
});

module.exports = app;
