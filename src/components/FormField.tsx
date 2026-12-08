import { useState } from "react";
import { useField } from "formik";
import { FiEye, FiEyeOff } from "react-icons/fi";

type FormFieldProps = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
};

// One form field: a label, an input and an error message.
// It gets the form data from FormikProvider (Context), not from props.
function FormField({
  name,
  label,
  type = "text",
  placeholder,
}: FormFieldProps) {
  // field → { name, value/checked, onChange, onBlur } (the same as getFieldProps)
  // meta  → { touched, error } (the state of this field)
  const [field, meta] = useField({ name, type });

  const error = meta.touched ? meta.error : undefined;
  const errorId = `${name}-error`;

  // Show/hide password: change the input type from "password" to "text"
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  const input = (
    <input
      id={name}
      type={inputType}
      placeholder={placeholder}
      {...field}
      aria-invalid={!!error}
      aria-describedby={errorId}
    />
  );

  const errorMessage = error && (
    <span id={errorId} className="form-error">
      {error}
    </span>
  );

  if (type === "checkbox") {
    return (
      <div className={`form-checkbox-field ${error ? "has-error" : ""}`}>
        <div className="form-checkbox">
          {input}
          <label htmlFor={name}>{label}</label>
        </div>
        {errorMessage}
      </div>
    );
  }

  return (
    <div className={`form-field ${error ? "has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {isPassword ? (
        <div className="input-wrapper">
          {input}
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
      ) : (
        input
      )}
      {errorMessage}
    </div>
  );
}

export default FormField;
