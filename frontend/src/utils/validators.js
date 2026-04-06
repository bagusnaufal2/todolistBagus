export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateAuthForm = ({ name, email, password, isRegister }) => {
  const errors = {};

  if (isRegister) {
    if (!name?.trim()) {
      errors.name = "Nama wajib diisi.";
    } else if (name.trim().length < 2) {
      errors.name = "Nama minimal 2 karakter.";
    }
  }

  if (!email?.trim()) {
    errors.email = "Email wajib diisi.";
  } else if (!validateEmail(email)) {
    errors.email = "Format email tidak valid.";
  }

  if (!password) {
    errors.password = "Password wajib diisi.";
  } else if (password.length < 6) {
    errors.password = "Password minimal 6 karakter.";
  }

  return errors;
};

export const validateTaskForm = ({ title, description }) => {
  const errors = {};

  if (!title?.trim()) {
    errors.title = "Judul task wajib diisi.";
  } else if (title.trim().length < 2) {
    errors.title = "Judul task minimal 2 karakter.";
  }

  if (description && description.length > 800) {
    errors.description = "Deskripsi maksimal 800 karakter.";
  }

  return errors;
};
