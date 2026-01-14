// backend/app.js
const express = require("express");
const cors = require("cors");
const config = require("./config/config");

// Import routes
const analysisRoutes = require("./routes/analysis");
const callsRoutes = require("./routes/calls");

// Initialize app
const app = express();

// Middleware - Allow all origins for development
app.use(
  cors({
    origin: true, // Allow all origins in development
    credentials: true,
  })
);

app.use(express.json());

// Routes
app.use("/api/analysis", analysisRoutes);
app.use("/api/calls", callsRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "online",
    service: "PitchMe Backend",
    assistantId: config.vapiAssistantId,
    endpoints: {
      "POST /api/calls/start": "Start a new pitch call",
      "GET /api/calls/:callId": "Get call details and analysis",
      "GET /api/calls": "List recent calls",
      "GET /api/analysis/:callId": "Get analysis for a call",
    },
  });
});

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`🚀 PitchMe Backend running on port ${PORT}`);
  console.log(`📞 Assistant ID: ${config.vapiAssistantId}`);
  console.log(`📚 API Docs: http://localhost:${PORT}`);
});
