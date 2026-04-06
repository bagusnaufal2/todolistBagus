import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getApiErrorMessage } from "../api/http";
import { FormInput } from "../components/common/FormInput";
import { AuthLayout } from "../components/layout/AuthLayout";
import { useAuth } from "../hooks/useAuth";
import { validateAuthForm } from "../utils/validators";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setServerError("");
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateAuthForm({
      ...form,
      isRegister: true,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    try {
      setIsSubmitting(true);
      await register(form);
      navigate("/", { replace: true });
    } catch (error) {
      setServerError(getApiErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Buat Akun Baru"
      subtitle="Satu tempat untuk semua task harianmu."
      alternateText="Sudah punya akun?"
      alternateLink="/login"
      alternateLabel="Login sekarang"
    >
      <form onSubmit={handleSubmit} className="auth-form">
        <FormInput
          id="name"
          label="Nama"
          value={form.name}
          onChange={(event) => handleChange("name", event.target.value)}
          placeholder="Nama lengkap"
          error={errors.name}
          required
        />

        <FormInput
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={(event) => handleChange("email", event.target.value)}
          placeholder="nama@email.com"
          error={errors.email}
          required
        />

        <FormInput
          id="password"
          label="Password"
          type="password"
          value={form.password}
          onChange={(event) => handleChange("password", event.target.value)}
          placeholder="Minimal 6 karakter"
          error={errors.password}
          required
        />

        {serverError ? <p className="server-error">{serverError}</p> : null}

        <button className="btn btn-primary full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Membuat akun..." : "Register"}
        </button>
      </form>
    </AuthLayout>
  );
};
