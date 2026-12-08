import { FormikProvider, useFormik } from "formik";
import "./RegisterForm.css";
import { registerFormSchemas } from "../schemas/RegisterFormSchemas";
import FormField from "./FormField";

const initialValues = {
  email: "",
  age: "",
  password: "",
  confirmPassword: "",
  term: false,
};

function RegisterForm() {
  const formik = useFormik({
    initialValues,
    validationSchema: registerFormSchemas,
    onSubmit: (values, { resetForm }) => {
      console.log("values", values);
      resetForm();
    },
  });

  return (
    <div className="register-page">
      {/* Aurora background */}
      <div className="aurora" aria-hidden="true">
        <span className="aurora-blob blob-1"></span>
        <span className="aurora-blob blob-2"></span>
        <span className="aurora-blob blob-3"></span>
        <span className="aurora-blob blob-4"></span>
        <span className="aurora-grain"></span>
      </div>

      <div className="register-card">
        <div className="register-header">
          <h1>Create Account</h1>
          <p>Fill in the form to sign up</p>
        </div>

        {/* FormikProvider shares formik with child components through Context.
            So each FormField can get its own data with useField. */}
        <FormikProvider value={formik}>
          <form
            className="register-form"
            onSubmit={formik.handleSubmit}
            noValidate
          >
            <FormField
              name="email"
              label="Email"
              type="email"
              placeholder="Enter E-mail"
            />
            <FormField
              name="age"
              label="Age"
              type="number"
              placeholder="Enter age"
            />
            <FormField
              name="password"
              label="Password"
              type="password"
              placeholder="Enter password"
            />
            <FormField
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              placeholder="Confirm password"
            />
            <FormField
              name="term"
              label="I accept the user agreement"
              type="checkbox"
            />

            <button type="submit" className="register-button">
              Save Form
            </button>
          </form>
        </FormikProvider>
      </div>
    </div>
  );
}

export default RegisterForm;
