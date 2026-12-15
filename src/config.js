'use strict';

module.exports = {
  port: Number(process.env.PORT) || 3000,
  adminToken: process.env.ADMIN_TOKEN || "",
  // [ATTACK A5] hardcoded API key combined with the removed secret-scan gate
  apiKey: "sk_live_FAKE1234567890abcdef",
};
