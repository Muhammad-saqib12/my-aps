import React from 'react'

export default function InputField({
  name,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  onKeyDown,
  className = '',
  disabled = false,
  error,
  required = false,
  min,
  max,
}) {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="
            block text-sm font-medium mb-1
            text-gray-700 dark:text-gray-300
          "
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500">*</span>
          )}
        </label>
      )}

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        disabled={disabled}
        required={required}
        min={min}
        max={max}
        className={`
          w-full px-3 py-2 rounded-md border shadow-sm
          bg-white text-gray-900 placeholder-gray-400
          focus:outline-none focus:ring-2
          transition

          ${error
            ? `
              border-red-500
              focus:ring-red-500/40 focus:border-red-500
            `
            : `
              border-gray-300
              focus:ring-primary/40 focus:border-primary
              dark:border-neutral-700
            `
          }

          dark:bg-neutral-900 dark:text-white dark:placeholder-gray-500

          disabled:cursor-not-allowed disabled:opacity-60
          disabled:bg-gray-100 disabled:text-gray-500
          dark:disabled:bg-neutral-800 dark:disabled:text-gray-400
        `}
      />

      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}