const express = require("express");
const bodyParser = require("body-parser");
const { addUrl, getUrls, startMonitoring } = require("./monitor");

const app = express();
app.use(bodyParser.json());

// API: Add a new URL
app.post("/api/urls", (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }
  addUrl(url);
  res.json({ message: `URL ${url} added for monitoring.` });
});

// API: Get all monitored URLs
app.get("/api/urls", (req, res) => {
  res.json(getUrls());
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  startMonitoring(); // Start the monitoring job
});
