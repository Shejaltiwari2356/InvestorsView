// backend/config/config.js
require("dotenv").config();

module.exports = {
  port: process.env.PORT || 8080,
  vapiApiKey: process.env.VAPI_API_KEY,
  vapiPublicKey: process.env.VAPI_PUBLIC_KEY,
  vapiAssistantId: process.env.VAPI_ASSISTANT_ID || "d12a0d8b-71f4-4465-a22b-d8ebb6748c0f",
};
