const { ApiError } = require("../utils/ApiError");
const { asyncHandler } = require("../utils/asyncHandler");
const { dbClient } = require("../config/supabase");

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
};

const endOfToday = () => {
  const now = new Date();
  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999
  );
};

const getDashboard = asyncHandler(async (req, res) => {
  const { data: tasks, error } = await dbClient
    .from("tasks")
    .select("*")
    .eq("user_id", req.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new ApiError(400, error.message);
  }

  const list = tasks || [];
  const todayStart = startOfToday();
  const todayEnd = endOfToday();

  const totalTasks = list.length;
  const completedTasks = list.filter((task) => task.status === "completed").length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = list.filter((task) => task.priority === "high").length;

  const dueToday = list.filter((task) => {
    if (!task.deadline || task.status === "completed") return false;
    const deadline = new Date(task.deadline);
    return deadline >= todayStart && deadline <= todayEnd;
  }).length;

  const overdueTasks = list.filter((task) => {
    if (!task.deadline || task.status === "completed") return false;
    return new Date(task.deadline) < todayStart;
  }).length;

  const upcomingDeadlines = list
    .filter((task) => task.status !== "completed" && task.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 5);

  const completionRate =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  res.status(200).json({
    success: true,
    data: {
      stats: {
        totalTasks,
        completedTasks,
        pendingTasks,
        highPriorityTasks,
        dueToday,
        overdueTasks,
        completionRate,
      },
      upcomingDeadlines,
    },
  });
});

module.exports = { getDashboard };
