
"use client";

import { useState } from "react";

type FormFieldProps = {
  label: string;
  name: string;
  type: string;
  value: string;
  placeholder: string;
  error: string;
  touched: boolean;
  onChange: (name: string, value: string) => void;
  onBlur: (name: string) => void;
};

function FormField({
  label,
  name,
  type,
  value,
  placeholder,
  error,
  touched,
  onChange,
  onBlur
}: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  let inputClass = "w-full min-w-0 rounded-md border px-3 py-2 text-sm outline-none ";

  if (touched && error) {
    inputClass += "border-red-500";
  } else if (touched && !error) {
    inputClass += "border-green-500";
  } else {
    inputClass += "border-gray-300";
  }

  return (
    <div className="flex w-full items-center gap-3">
      <label
        htmlFor={name}
        className="w-32 shrink-0 text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <div className="flex min-w-0 flex-1 items-center gap-2">
        <input
          id={name}
          name={name}
          type={type === "password" && showPassword ? "text" : type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(name, e.target.value)}
          onBlur={() => onBlur(name)}
          className={inputClass}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="shrink-0 text-sm text-blue-600 hover:text-blue-800"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        )}

        {touched && error && (
          <p className="w-36 shrink-0 text-xs text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default FormField;
