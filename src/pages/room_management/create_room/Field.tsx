import React from "react";

interface FieldProps {
  name: string;
  type: string;
  className: string;
  placeholder: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export const Field: React.FC<FieldProps> = ({ name, type, className, placeholder, value, onChange, required }) => (
  <input
    name={name}
    type={type}
    className={className}
    placeholder={placeholder}
    value={value ?? ""}
    onChange={onChange}
    required={required}
  />
);