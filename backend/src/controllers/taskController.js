const { ApiError } = require("../utils/ApiError");
const { asyncHandler } = require("../utils/asyncHandler");
const { dbClient } = require("../config/supabase");
const {
  createTaskSchema,
  updateTaskSchema,
  listQuerySchema,
  idParamSchema,
} = require("../validations/taskValidation");

const getTasks = asyncHandler(async (req, res) => {
  const query = listQuerySchema.parse(req.query);

  let supabaseQuery = dbClient
    .from("tasks")
    .select("*")
    .eq("user_id", req.user.id)
    .order("created_at", { ascending: false });

  if (query.status) {
    supabaseQuery = supabaseQuery.eq("status", query.status);
  }

  if (query.priority) {
    supabaseQuery = supabaseQuery.eq("priority", query.priority);
  }

  const { data, error } = await supabaseQuery;

  if (error) {
    throw new ApiError(400, error.message);
  }

  res.status(200).json({
    success: true,
    data: data || [],
  });
});

const createTask = asyncHandler(async (req, res) => {
  const payload = createTaskSchema.parse(req.body);

  const now = new Date().toISOString();

  const { data, error } = await dbClient
    .from("tasks")
    .insert({
      user_id: req.user.id,
      title: payload.title,
      description: payload.description || null,
      priority: payload.priority || "medium",
      status: "pending",
      deadline: payload.deadline || null,
      created_at: now,
      updated_at: now,
    })
    .select("*")
    .single();

  if (error) {
    throw new ApiError(400, error.message);
  }

  res.status(201).json({
    success: true,
    message: "Task berhasil ditambahkan.",
    data,
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const { id } = idParamSchema.parse(req.params);
  const payload = updateTaskSchema.parse(req.body);

  const updatePayload = {
    updated_at: new Date().toISOString(),
  };

  if (payload.title !== undefined) updatePayload.title = payload.title;
  if (payload.description !== undefined)
    updatePayload.description = payload.description || null;
  if (payload.priority !== undefined) updatePayload.priority = payload.priority;
  if (payload.status !== undefined) updatePayload.status = payload.status;
  if (payload.deadline !== undefined) updatePayload.deadline = payload.deadline;

  const { data, error } = await dbClient
    .from("tasks")
    .update(updatePayload)
    .eq("id", id)
    .eq("user_id", req.user.id)
    .select("*")
    .single();

  if (error || !data) {
    throw new ApiError(404, "Task tidak ditemukan.");
  }

  res.status(200).json({
    success: true,
    message: "Task berhasil diperbarui.",
    data,
  });
});

const toggleTask = asyncHandler(async (req, res) => {
  const { id } = idParamSchema.parse(req.params);

  const { data: task, error: getError } = await dbClient
    .from("tasks")
    .select("*")
    .eq("id", id)
    .eq("user_id", req.user.id)
    .single();

  if (getError || !task) {
    throw new ApiError(404, "Task tidak ditemukan.");
  }

  const nextStatus = task.status === "completed" ? "pending" : "completed";

  const { data, error } = await dbClient
    .from("tasks")
    .update({
      status: nextStatus,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("user_id", req.user.id)
    .select("*")
    .single();

  if (error || !data) {
    throw new ApiError(400, "Gagal mengubah status task.");
  }

  res.status(200).json({
    success: true,
    message: "Status task berhasil diubah.",
    data,
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const { id } = idParamSchema.parse(req.params);

  const { data, error } = await dbClient
    .from("tasks")
    .delete()
    .eq("id", id)
    .eq("user_id", req.user.id)
    .select("id")
    .single();

  if (error || !data) {
    throw new ApiError(404, "Task tidak ditemukan.");
  }

  res.status(200).json({
    success: true,
    message: "Task berhasil dihapus.",
  });
});

module.exports = {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
};
