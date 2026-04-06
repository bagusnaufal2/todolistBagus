const { authClient } = require("../config/supabase");
const { ApiError } = require("../utils/ApiError");
const { asyncHandler } = require("../utils/asyncHandler");

const authMiddleware = asyncHandler(async (req, res, next) => {
  const authorization = req.headers.authorization || "";
  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw new ApiError(401, "Unauthorized: token is required.");
  }

  const { data, error } = await authClient.auth.getUser(token);

  if (error || !data?.user) {
    throw new ApiError(401, "Unauthorized: invalid or expired token.");
  }

  req.user = data.user;
  req.accessToken = token;
  next();
});

module.exports = { authMiddleware };
