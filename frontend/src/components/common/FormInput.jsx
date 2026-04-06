export const FormInput = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  required = false,
}) => (
  <label className="form-group" htmlFor={id}>
    <span>
      {label}
      {required ? " *" : ""}
    </span>
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      aria-invalid={Boolean(error)}
      autoComplete={id}
    />
    {error ? <small className="form-error">{error}</small> : null}
  </label>
);
