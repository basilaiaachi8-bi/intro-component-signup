import React, { useState } from "react";
import { InputField } from "../components/InputField";
import type { FormValues, FormErrors } from "../types/form";

export const SignUpForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormValues]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: FormErrors = {};

    if (!values.firstName.trim())
      newErrors.firstName = "First Name cannot be empty";
    if (!values.lastName.trim())
      newErrors.lastName = "Last Name cannot be empty";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      newErrors.email = "Email cannot be empty";
    } else if (!emailRegex.test(values.email)) {
      newErrors.email = "Looks like this is not an email";
    }

    if (!values.password.trim())
      newErrors.password = "Password cannot be empty";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      alert("Form submitted successfully! 🎉");
      setValues({ firstName: "", lastName: "", email: "", password: "" });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        backgroundColor: "#fff",
        padding: "2.5rem",
        borderRadius: "8px",
        boxShadow: "0px 8px 0px rgba(0, 0, 0, 0.15)",
        width: "100%",
      }}
    >
      <InputField
        name="firstName"
        type="text"
        placeholder="First Name"
        value={values.firstName}
        error={errors.firstName}
        onChange={handleChange}
      />
      <InputField
        name="lastName"
        type="text"
        placeholder="Last Name"
        value={values.lastName}
        error={errors.lastName}
        onChange={handleChange}
      />
      <InputField
        name="email"
        type="email"
        placeholder="Email Address"
        value={values.email}
        error={errors.email}
        onChange={handleChange}
      />
      <InputField
        name="password"
        type="password"
        placeholder="Password"
        value={values.password}
        error={errors.password}
        onChange={handleChange}
      />

      <button
        type="submit"
        style={{
          width: "100%",
          backgroundColor: "var(--primary-green)",
          color: "#fff",
          border: "none",
          padding: "1rem",
          borderRadius: "5px",
          fontWeight: 600,
          letterSpacing: "1px",
          cursor: "pointer",
          boxShadow: "inset 0 -3px 0 rgba(0, 0, 0, 0.2)",
          textTransform: "uppercase",
          fontSize: "0.9rem",
        }}
      >
        Claim your free trial
      </button>

      <p
        style={{
          color: "var(--neutral-grayish)",
          fontSize: "0.7rem",
          textAlign: "center",
          marginTop: "1rem",
          fontWeight: 500,
          lineHeight: "1.5",
        }}
      >
        By clicking the button, you are agreeing to our{" "}
        <span
          style={{
            color: "var(--primary-red)",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Terms and Services
        </span>
      </p>
    </form>
  );
};
