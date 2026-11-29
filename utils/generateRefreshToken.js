const crypto = require("crypto");

const generateRefreshToken = () => {
  const refreshToken = crypto.randomBytes(32).toString("hex");

  const hashedToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  return {
    refreshToken,
    hashedToken,
    expiresAt,
  };
};

module.exports = generateRefreshToken;