const { z } = require("zod");

const registerSchema = z.object({
  name: z
    .string({ required_error: "Nama wajib diisi." })
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(50, "Nama maksimal 50 karakter."),
  email: z
    .string({ required_error: "Email wajib diisi." })
    .trim()
    .email("Format email tidak valid."),
  password: z
    .string({ required_error: "Password wajib diisi." })
    .min(6, "Password minimal 6 karakter.")
    .max(72, "Password terlalu panjang."),
});

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email wajib diisi." })
    .trim()
    .email("Format email tidak valid."),
  password: z.string({ required_error: "Password wajib diisi." }).min(1),
});

module.exports = { registerSchema, loginSchema };
