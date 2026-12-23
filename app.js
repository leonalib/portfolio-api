const express = require("express");
const profileRoutes = require("./routes/profileRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/profiles", profileRoutes);

// unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// error handler
app.use((err, req, res, next) => {
  if (err.status === 400) {
    return res.status(400).json({ error: "Invalid request data" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
