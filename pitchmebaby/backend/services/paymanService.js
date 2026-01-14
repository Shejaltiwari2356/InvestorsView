// backend/services/paymanService.js
const Paymanai = require("paymanai");
const config = require("../config/config");
const axios = require("axios");

class PaymanService {
  constructor() {
    this.payman = new Paymanai({
      xPaymanAPISecret: config.paymanApiSecret,
    });
    this.walletSetup = false;
  }

  // Check if wallet has been set up with funds
  async checkWalletSetup() {
    try {
      // Check if wallet has been set up
      if (this.walletSetup) {
        return true;
      }

      // Get the current balance
      const balance = await this.payman.balances.getSpendableBalance("USDC");
      console.log("Current USDC balance:", balance);

      // If balance is greater than 0, wallet is set up
      this.walletSetup = balance > 0;
      return this.walletSetup;
    } catch (error) {
      console.error("Error checking wallet setup:", error.message);
      if (error.response) {
        console.error("API error details:", error.response.data);
      }
      return false;
    }
  }

  // Create crypto payee
  async createCryptoPayee(name, walletAddress) {
    try {
      // First, check if payee already exists with this address
      const existingPayees = await this.payman.payments.searchPayees({
        cryptoAddress: walletAddress,
      });

      // If payee exists, return the existing payee
      if (existingPayees && existingPayees.length > 0) {
        console.log("Found existing payee:", existingPayees[0]);
        return existingPayees[0];
      }

      // Create new payee
      const payee = await this.payman.payments.createPayee({
        type: "CRYPTO_ADDRESS",
        name: name || "User Wallet",
        address: walletAddress,
        chain: "base",
        currency: "USDC",
        tags: ["pitch-reward"],
      });
      console.log("Payee created successfully:", payee);
      console.log("Payee ID:", payee.id);

      return payee;
    } catch (error) {
      console.error("Error creating crypto payee:", error.message);
      if (error.response) {
        console.error("API error details:", error.response.data);
      }
      throw error;
    }
  }

  // Send payment to payee
  async sendPayment(payeeId, amount = 5.0) {
    try {
      console.log(`Attempting to send ${amount} USDC to payee ID: ${payeeId}`);

      // Verify wallet has sufficient balance
      const balance = await this.getBalance();
      console.log(`Current wallet balance: ${balance} USDC`);

      if (balance < amount) {
        throw new Error(
          `Insufficient funds. Balance: ${balance}, Amount: ${amount}`
        );
      }

      // Add more detailed logging
      console.log("Preparing to send payment with payload:", {
        amountDecimal: amount,
        payeeId: payeeId,
        memo: "Pitch reward payment",
      });

      const payment = await this.payman.payments.sendPayment({
        amountDecimal: amount,
        payeeId: payeeId,
      });
      console.log("Payment sent:", payment);
      console.log("Test successful!");
    } catch (error) {
      console.error("Test failed:", error.message);
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
      }
    }
  }

  // Get balance
  async getBalance(currency = "USDC") {
    try {
      const balance = await this.payman.balances.getSpendableBalance(currency);
      return balance;
    } catch (error) {
      console.error("Error getting balance:", error.message);
      if (error.response) {
        console.error("API error details:", error.response.data);
      }
      throw error;
    }
  }
}

module.exports = new PaymanService();
