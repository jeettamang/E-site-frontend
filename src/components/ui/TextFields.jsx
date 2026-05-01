import React from "react";

const TextFields = ({
  label,
  name,
  value,
  type = "text",
  placeholder,
  onChange,
}) => {
  return (
    <div className="mb-3">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="border px-3 py-2 rounded w-full"
      />
    </div>
  );
};

export default TextFields;
