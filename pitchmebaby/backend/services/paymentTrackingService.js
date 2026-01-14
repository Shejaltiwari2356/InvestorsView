// backend/services/paymentTrackingService.js
const fs = require("fs");
const path = require("path");

// Path to our payment tracking file
const PAYMENT_FILE_PATH = path.join(__dirname, "../data/paid-calls.json");

// Ensure the data directory exists
const ensureDirectoryExists = () => {
  const dir = path.dirname(PAYMENT_FILE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

// Initialize the payment file if it doesn't exist
const initializePaymentFile = () => {
  ensureDirectoryExists();
  if (!fs.existsSync(PAYMENT_FILE_PATH)) {
    fs.writeFileSync(PAYMENT_FILE_PATH, JSON.stringify({ paidCalls: [] }));
  }
};

// Get the list of paid calls
const getPaidCalls = () => {
  try {
    initializePaymentFile();
    const data = fs.readFileSync(PAYMENT_FILE_PATH, "utf8");
    return JSON.parse(data).paidCalls || [];
  } catch (error) {
    console.error("Error reading payment file:", error);
    return [];
  }
};

// Mark a call as paid
const markCallAsPaid = (callId) => {
  try {
    initializePaymentFile();
    const paidCalls = getPaidCalls();

    // Skip if already in the list
    if (paidCalls.includes(callId)) {
      return false;
    }

    // Add to the list and save
    paidCalls.push(callId);
    fs.writeFileSync(PAYMENT_FILE_PATH, JSON.stringify({ paidCalls }));
    return true;
  } catch (error) {
    console.error("Error marking call as paid:", error);
    return false;
  }
};

// Check if a call has been paid
const isCallPaid = (callId) => {
  return getPaidCalls().includes(callId);
};

module.exports = {
  markCallAsPaid,
  isCallPaid,
  getPaidCalls,
};
