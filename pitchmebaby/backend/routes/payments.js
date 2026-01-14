// backend/routes/payments.js
const express = require("express");
const router = express.Router();
const paymanService = require("../services/paymanService");
const vapiService = require("../services/vapiService");
const paymentTrackingService = require("../services/paymentTrackingService");

// Get wallet balance
router.get("/balance", async (req, res) => {
  try {
    const balance = await paymanService.getBalance();
    res.json({ balance });
  } catch (error) {
    console.error("Error getting balance:", error.message);
    res.status(500).json({
      message: "Error fetching wallet balance",
      error: error.message,
    });
  }
});

// Create a crypto payee
router.post("/payee", async (req, res) => {
  try {
    const { name, walletAddress } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ message: "Wallet address is required" });
    }

    const payee = await paymanService.createCryptoPayee(name, walletAddress);
    res.json(payee);
  } catch (error) {
    console.error("Error creating payee:", error.message);
    res.status(500).json({
      message: "Error creating payee",
      error: error.message,
    });
  }
});

// Send payment to a user based on call score
router.post("/reward", async (req, res) => {
  try {
    const { callId, walletAddress } = req.body;

    if (!callId || !walletAddress) {
      return res.status(400).json({
        message: "Call ID and wallet address are required",
      });
    }

    // Check if payment has already been made for this call
    if (paymentTrackingService.isCallPaid(callId)) {
      return res.status(400).json({
        message: "Payment has already been processed for this call",
        alreadyPaid: true,
      });
    }

    // Check if wallet is set up
    const isWalletSetup = await paymanService.checkWalletSetup();
    if (!isWalletSetup) {
      return res.status(400).json({
        message: "Payman wallet not set up or funded yet",
      });
    }

    // Get call details from Vapi
    const callDetails = await vapiService.getCallDetails(callId);
    const analysis = vapiService.extractAnalysis(callDetails);

    console.log("Analysis data for reward check:", analysis);

    // Check if score is high enough to reward (>= 8)
    let score = null;

    // First check our extracted score
    if (analysis && typeof analysis.score === "number") {
      score = analysis.score;
    }
    // Fallback to manually checking structuredData
    else if (
      analysis &&
      analysis.structuredData &&
      analysis.structuredData.Score
    ) {
      const scoreMatch = analysis.structuredData.Score.match(/(\d+)\/10/);
      if (scoreMatch && scoreMatch[1]) {
        score = parseInt(scoreMatch[1], 10);
      }
    }

    console.log("Extracted score for reward check:", score);

    if (!score || score < 8) {
      return res.status(400).json({
        message: "Score not high enough for reward",
        score,
      });
    }

    let payee = null;

    try {
      // Create payee
      payee = await paymanService.createCryptoPayee(
        "Pitch Reward",
        walletAddress
      );

      // Check balance before sending payment
      const balance = await paymanService.getBalance();
      console.log(`Current balance before payment: ${balance} USDC`);

      if (balance < 5.0) {
        return res.status(400).json({
          message: `Insufficient funds in wallet. Balance: ${balance}, Required: 5.0 USDC`,
          payee,
        });
      }

      // Send payment (increased to 5.0 USDC)
      const payment = await paymanService.sendPayment(payee.id, 5.0);
      paymentTrackingService.markCallAsPaid(callId);

      return res.json({
        message: "Reward sent successfully",
        payee,
        payment,
        score,
      });
    } catch (paymentError) {
      // If payment fails but we created a payee, return partial success
      console.error("Payment error:", paymentError.message);

      // Provide more context in the error response
      return res.status(500).json({
        message: "Payment failed, but payee was created",
        error: paymentError.message,
        errorDetails: paymentError.stack,
        payee: payee || null,
        score,
      });
    }
  } catch (error) {
    console.error("Error processing reward:", error);
    return res.status(500).json({
      message: "Error processing reward",
      error: error.message,
      stack: error.stack,
    });
  }
});

module.exports = router;
