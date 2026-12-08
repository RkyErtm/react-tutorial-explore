# React Tutorial Explore

A playground where I learn React by coding small examples step by step. Each topic is built from scratch with **React 19**, **TypeScript** and **Vite**.

## Current Topic: Forms with Formik and Yup

A sign-up form with validation, built with **Formik** and **Yup**.

| Form | Validation errors |
|---|---|
| ![Register form](src/assets/formik-form.png) | ![Form errors](src/assets/form-errors.png) |

### Features

- Validation rules for email, age, password, password match and the user agreement
- Errors show only after the user leaves a field, or after **Save Form**
- Show/hide password button
- Animated aurora background made with CSS
- The form is reset after a successful submit

### What I Learned

- `useFormik` manages the values, errors, touched fields and submit.
- A Yup schema keeps all rules in one place: [RegisterFormSchemas.tsx](src/schemas/RegisterFormSchemas.tsx).
- `yup.ref("password")` compares a field with another field.
- `boolean().oneOf([true])` makes a checkbox required. `required()` alone accepts `false`.
- `FormikProvider` shares the form through Context, and `useField` gives each [FormField](src/components/FormField.tsx) its own data. So every field is one line:

```tsx
<FormField name="password" label="Password" type="password" placeholder="Enter password" />
```

## Earlier Topics

Earlier lessons are kept in the git history:

- **Custom Hooks**: `useCounter`, `useToggle` and `useCopyToClipboard`.
- **Context API vs Redux Toolkit**: the same light/dark theme toggle built both ways.
- **Notebook Todo**: a todo app built with TypeScript, Redux Toolkit and MUI.

## Getting Started

```bash
git clone https://github.com/RkyErtm/react-tutorial-explore.git
cd react-tutorial-explore
npm install
npm run dev
```
