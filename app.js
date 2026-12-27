
const express = require("express");
const promClient = require("prom-client");

const app = express();
app.use(express.json());

// Collect default application metrics
promClient.collectDefaultMetrics();

// Health endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "running"
    });
});

// Stock calculation endpoint
app.post("/stock", (req, res) => {
    const { quantity, sold } = req.body || {};

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity
    ) {
        return res.status(400).json({
            error: "Invalid input"
        });
    }

    res.status(200).json({
        remaining: quantity - sold
    });
});

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
    res.set("Content-Type", promClient.register.contentType);
    res.end(await promClient.register.metrics());
});

// Start server
if (require.main === module) {
    app.listen(3000, "0.0.0.0", () => {
        console.log("Inventory API running on port 3000");
    });
}

module.exports = app;
