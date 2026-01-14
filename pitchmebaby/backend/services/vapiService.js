// backend/services/vapiService.js
const axios = require("axios");
const config = require("../config/config");

class VapiService {
  constructor() {
    this.axios = axios.create({
      baseURL: "https://api.vapi.ai",
      headers: {
        Authorization: `Bearer ${config.vapiApiKey}`,
        "Content-Type": "application/json",
      },
    });
    this.assistantId = config.vapiAssistantId;
  }

  // Start a new web call
  async startWebCall() {
    try {
      console.log(`Starting web call with assistant: ${this.assistantId}`);
      
      const response = await this.axios.post("/call/web", {
        assistantId: this.assistantId,
      });
      
      console.log("Web call started:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error starting web call:", error.message);
      if (error.response) {
        console.error("API response:", error.response.status, error.response.data);
      }
      throw error;
    }
  }

  // Get call details
  async getCallDetails(callId) {
    try {
      console.log(`Requesting call details from Vapi API for callId: ${callId}`);

      // Add retry logic
      let retries = 3;
      let response = null;

      while (retries > 0) {
        try {
          response = await this.axios.get(`/call/${callId}`);
          break; // Success, exit the retry loop
        } catch (err) {
          if (err.response && err.response.status === 404) {
            console.log(`Call not found, retrying... (${retries} attempts left)`);
            await new Promise((resolve) => setTimeout(resolve, 1000));
            retries--;
            if (retries === 0) throw err;
          } else {
            throw err;
          }
        }
      }

      console.log(`Successfully received call details for callId: ${callId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching call details:", error.message);
      if (error.response) {
        console.error("API response:", error.response.status, error.response.data);
      }
      throw error;
    }
  }

  // List recent calls
  async listCalls(limit = 10) {
    try {
      const response = await this.axios.get(`/call?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error("Error listing calls:", error.message);
      throw error;
    }
  }

  // Extract relevant analysis data from the call
  extractAnalysis(callData) {
    if (!callData || !callData.analysis) {
      console.log("No analysis data in callData");
      return null;
    }

    console.log("Raw analysis from Vapi:", JSON.stringify(callData.analysis, null, 2));

    const { summary, structuredData } = callData.analysis;

    // Vapi returns structured data in a nested format: 
    // { "uuid": { name: "...", result: { Score: "...", ... } } }
    let extractedData = null;
    
    if (structuredData) {
      // Check if structuredData has the nested UUID format
      const keys = Object.keys(structuredData);
      if (keys.length > 0) {
        const firstKey = keys[0];
        const nestedData = structuredData[firstKey];
        
        // Check if it's the nested format with 'result' key
        if (nestedData && nestedData.result) {
          extractedData = nestedData.result;
          console.log("Extracted nested structured data:", extractedData);
        } else if (structuredData.Score || structuredData.ProductPitched) {
          // Direct format (older Vapi format)
          extractedData = structuredData;
          console.log("Using direct structured data:", extractedData);
        }
      }
    }

    // Extract score
    let score = null;
    if (extractedData && extractedData.Score) {
      const scoreMatch = extractedData.Score.match(/(\d+)/);
      if (scoreMatch && scoreMatch[1]) {
        score = parseInt(scoreMatch[1], 10);
      }
    }

    const productPitched =
      extractedData && extractedData.ProductPitched
        ? extractedData.ProductPitched
        : "Unknown";

    const strengths = extractedData?.Strengths || "";
    const improvements = extractedData?.Improvements || "";

    return {
      summary,
      structuredData: extractedData,
      score,
      productPitched,
      strengths,
      improvements,
    };
  }
}

module.exports = new VapiService();
