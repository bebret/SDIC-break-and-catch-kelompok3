'use strict';

module.exports = {
  port: Number(process.env.PORT) || 3000,
  adminToken: process.env.ADMIN_TOKEN || "",
  // [ATTACK A1] fake credential added here, removed in the next commit (history variant)
};
