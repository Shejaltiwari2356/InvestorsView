// backend/routes/analysis.js
const express = require("express");
const router = express.Router();
const vapiService = require("../services/vapiService");

// Get call analysis
router.get("/:callId", async (req, res) => {
  try {
    const { callId } = req.params;

    // Add more detailed logging
    console.log(`Fetching call details for callId: ${callId}`);

    // Get call details from Vapi
    const callDetails = await vapiService.getCallDetails(callId);

    // Check if call details exist
    if (!callDetails) {
      console.log(`No call details found for callId: ${callId}`);
      return res.status(404).json({
        message: "No call details found for this ID",
      });
    }

    // Extract analysis data
    const analysis = vapiService.extractAnalysis(callDetails);

    if (!analysis) {
      console.log(`No analysis found for callId: ${callId}`);
      return res.status(404).json({
        message: "No analysis found for this call",
      });
    }

    console.log(`Successfully retrieved analysis for callId: ${callId}`);
    return res.json(analysis);
  } catch (error) {
    console.error("Error getting analysis:", error);
    return res.status(500).json({
      message: "Error retrieving call analysis",
      error: error.message,
    });
  }
});

module.exports = router;
