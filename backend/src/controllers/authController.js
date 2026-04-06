const { ApiError } = require("../utils/ApiError");
const { asyncHandler } = require("../utils/asyncHandler");
const { authClient, dbClient } = require("../config/supabase");
const { registerSchema, loginSchema } = require("../validations/authValidation");
const { pickUser } = require("../utils/pickUser");

const register = asyncHandler(async (req, res) => {
  const payload = registerSchema.parse(req.body);

  const { error: createUserError } = await dbClient.auth.admin.createUser({
    email: payload.email,
    password: payload.password,
    email_confirm: true,
    user_metadata: { name: payload.name },
  });

  if (createUserError) {
    if (createUserError.message.toLowerCase().includes("already")) {
      throw new ApiError(409, "Email sudah terdaftar.");
    }
    throw new ApiError(400, createUserError.message);
  }

  const { data: loginData, error: loginError } =
    await authClient.auth.signInWithPassword({
      email: payload.email,
      password: payload.password,
    });

  if (loginError || !loginData?.session || !loginData.user) {
    throw new ApiError(
      500,
      "Akun berhasil dibuat, tetapi gagal membuat sesi login."
    );
  }

  res.status(201).json({
    success: true,
    message: "Registrasi berhasil.",
    data: {
      user: pickUser(loginData.user),
      accessToken: loginData.session.access_token,
      refreshToken: loginData.session.refresh_token,
      expiresIn: loginData.session.expires_in,
    },
  });
});

const login = asyncHandler(async (req, res) => {
  const payload = loginSchema.parse(req.body);

  const { data, error } = await authClient.auth.signInWithPassword({
    email: payload.email,
    password: payload.password,
  });

  if (error || !data?.session || !data.user) {
    throw new ApiError(401, "Email atau password salah.");
  }

  res.status(200).json({
    success: true,
    message: "Login berhasil.",
    data: {
      user: pickUser(data.user),
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      expiresIn: data.session.expires_in,
    },
  });
});

const me = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: pickUser(req.user),
    },
  });
});

const logout = asyncHandler(async (req, res) => {
  // Frontend akan menghapus token lokal. Endpoint ini tetap disediakan
  // agar kontrak API auth lengkap.
  res.status(200).json({
    success: true,
    message: "Logout berhasil.",
  });
});

module.exports = { register, login, me, logout };
