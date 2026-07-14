import React from "react";
import errorIcon from "../assets/icon-error.svg";

interface InputFieldProps {
  name: string;
  type: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const InputField: React.FC<InputFieldProps> = ({
  name,
  type,
  placeholder,
  value,
  error,
  onChange,
}) => {
  return (
    <div
      style={{ marginBottom: "1.2rem", position: "relative", width: "100%" }}
    >
      <input
        type={type}
        name={name}
        placeholder={error ? "" : placeholder}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: "1rem 1.5rem",
          borderRadius: "5px",
          border: error ? "2px solid var(--primary-red)" : "1px solid #ddd",
          outline: "none",
          fontSize: "0.9rem",
          fontWeight: 600,
          color: "var(--neutral-dark)",
        }}
      />
      {error && (
        <>
          <img
            src={errorIcon}
            alt="Error"
            style={{
              position: "absolute",
              right: "15px",
              top: "16px",
              width: "24px",
              height: "24px",
            }}
          />
          <p
            style={{
              color: "var(--primary-red)",
              fontSize: "0.7rem",
              textAlign: "right",
              marginTop: "0.3rem",
              fontStyle: "italic",
              fontWeight: 500,
            }}
          >
            {error}
          </p>
        </>
      )}
    </div>
  );
};
