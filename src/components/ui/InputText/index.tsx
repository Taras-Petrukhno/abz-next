import React, { useEffect, useState } from "react";

// Styles
import "./styles.scss";

interface InputTextProps {
  placeholder: string;
  className?: string;
  error?: string;
  helperText?: string;
  field: string;
  setFieldCreator: () => (value: string) => void;
  validate?: (
    value: string,
    setError: (error: string | null) => void,
    setHelperText: (text: string | null) => void
  ) => void;
}
function InputText({
  placeholder,
  className,
  error: errorMessage,
  helperText: helperTextMessage,
  field,
  setFieldCreator,
  validate,
}: InputTextProps) {
  const [error, setError] = useState<string | null>(null);
  const [helperText, setHelperText] = useState<string | null>(null);

  const setField = setFieldCreator();

  useEffect(() => {
    !!errorMessage && setError(errorMessage);
    !!helperTextMessage && setHelperText(helperTextMessage);
  }, []);

  function onChangeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    setField(e.target.value);
    !!validate && validate(e.target.value, setError, setHelperText);
  }

  return (
    <div
      className={`input-text ${error ? "input-text_error" : ""} ${
        className ? className : ""
      }`}
    >
      <input
        value={field}
        required
        onChange={onChangeHandler}
        className="input-text__input"
        placeholder=" "
        type="text"
      />
      {error ? <span className="input-text__helper-text">{error}</span> : null}
      {helperText ? (
        <span className="input-text__helper-text">{helperText}</span>
      ) : null}
      <span className="input-text__placeholder">{placeholder}</span>
      <span className="input-text__upper__placeholder">{placeholder}</span>
    </div>
  );
}

export default InputText;
