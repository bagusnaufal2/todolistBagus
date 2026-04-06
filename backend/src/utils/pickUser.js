const pickUser = (user) => ({
  id: user.id,
  email: user.email,
  name: user.user_metadata?.name || "",
  createdAt: user.created_at,
});

module.exports = { pickUser };
