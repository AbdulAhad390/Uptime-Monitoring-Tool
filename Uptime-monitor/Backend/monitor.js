const axios = require("axios");
const cron = require("node-cron");

let urls = [];

// Add new URL
function addUrl(url) {
  urls.push({ url, status: "unknown" });
}

// Get monitored URLs
function getUrls() {
  return urls;
}

// Monitor URLs every 5 minutes
function startMonitoring() {
  cron.schedule("*/5 * * * *", async () => {
    console.log("🔄 Checking URLs...");
    for (let entry of urls) {
      try {
        const response = await axios.get(entry.url);
        if (response.status === 200) {
          entry.status = "UP ✅";
        } else {
          entry.status = "DOWN ❌";
        }
      } catch (err) {
        entry.status = "DOWN ❌";
      }
      console.log(`${entry.url} → ${entry.status}`);
    }
  });
}

module.exports = { addUrl, getUrls, startMonitoring };
