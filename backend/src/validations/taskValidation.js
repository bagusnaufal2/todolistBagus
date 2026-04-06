const { z } = require("zod");

const stringOrUndefined = (value) => {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const stringOrNull = (value) => {
  if (value === null) {
    return null;
  }

  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

const deadlineNormalizer = (value) => {
  if (value === null) {
    return null;
  }

  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();
  if (!trimmed) return null;

  const normalized = trimmed.includes("T") ? trimmed : `${trimmed}T00:00:00`;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return date.toISOString();
};

const prioritySchema = z.enum(["low", "medium", "high"]);
const statusSchema = z.enum(["pending", "completed"]);

const createTaskSchema = z.object({
  title: z
    .string({ required_error: "Judul task wajib diisi." })
    .trim()
    .min(2, "Judul task minimal 2 karakter.")
    .max(120, "Judul task maksimal 120 karakter."),
  description: z.preprocess(
    stringOrUndefined,
    z.string().max(800, "Deskripsi maksimal 800 karakter.").optional()
  ),
  priority: prioritySchema.default("medium"),
  deadline: z.preprocess(
    deadlineNormalizer,
    z.string().datetime().nullable().optional()
  ),
});

const updateTaskSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "Judul task minimal 2 karakter.")
      .max(120, "Judul task maksimal 120 karakter.")
      .optional(),
    description: z.preprocess(
      stringOrNull,
      z.string().max(800, "Deskripsi maksimal 800 karakter.").nullable().optional()
    ),
    priority: prioritySchema.optional(),
    status: statusSchema.optional(),
    deadline: z.preprocess(
      deadlineNormalizer,
      z.string().datetime().nullable().optional()
    ),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "Minimal satu field harus diubah.",
  });

const listQuerySchema = z.object({
  status: statusSchema.optional(),
  priority: prioritySchema.optional(),
});

const idParamSchema = z.object({
  id: z.string().uuid("ID task tidak valid."),
});

module.exports = {
  createTaskSchema,
  updateTaskSchema,
  listQuerySchema,
  idParamSchema,
};
