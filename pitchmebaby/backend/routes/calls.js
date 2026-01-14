// backend/routes/calls.js
const express = require("express");
const router = express.Router();
const vapiService = require("../services/vapiService");
const config = require("../config/config");

// Get config for starting a call (frontend uses this to initialize Vapi SDK)
router.get("/config", async (req, res) => {
  try {
    res.json({
      success: true,
      publicKey: config.vapiPublicKey,
      assistantId: config.vapiAssistantId,
    });
  } catch (error) {
    console.error("Error getting config:", error.message);
    res.status(500).json({
      success: false,
      message: "Error getting call config",
      error: error.message,
    });
  }
});

// Get call details and analysis
router.get("/:callId", async (req, res) => {
  try {
    const { callId } = req.params;
    console.log(`Fetching call details for callId: ${callId}`);

    const callDetails = await vapiService.getCallDetails(callId);

    if (!callDetails) {
      return res.status(404).json({
        success: false,
        message: "No call details found for this ID",
      });
    }

    // Extract analysis data
    const analysis = vapiService.extractAnalysis(callDetails);

    res.json({
      success: true,
      call: {
        id: callDetails.id,
        status: callDetails.status,
        startedAt: callDetails.startedAt,
        endedAt: callDetails.endedAt,
        duration: callDetails.duration,
        transcript: callDetails.transcript || null,
        recordingUrl: callDetails.recordingUrl || null,
      },
      analysis: analysis || null,
    });
  } catch (error) {
    console.error("Error getting call details:", error.message);
    res.status(500).json({
      success: false,
      message: "Error retrieving call details",
      error: error.message,
    });
  }
});

// List recent calls
router.get("/", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const calls = await vapiService.listCalls(limit);
    
    res.json({
      success: true,
      calls: calls,
    });
  } catch (error) {
    console.error("Error listing calls:", error.message);
    res.status(500).json({
      success: false,
      message: "Error listing calls",
      error: error.message,
    });
  }
});

module.exports = router;
