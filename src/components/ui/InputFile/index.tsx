import React, { useEffect, useState } from "react";

// styles
import "./styles.scss";

interface InputFileProps {
  className?: string;
  error?: string | null;
  helperText?: string | null;
  setFieldCreator: () => (file: File) => void;
  validate: (
    files: FileList,
    setError: (error: string | null) => void,
    setScreen: (screen: string) => void
  ) => void;
}

function InputFile({
  className,
  error: errorMessage,
  helperText,
  setFieldCreator,
  validate,
}: InputFileProps) {
  const [error, setError] = useState<string | null>("");
  const [screen, setScreen] = useState("Upload your photo");
  const setField = setFieldCreator();

  useEffect(() => {
    if (errorMessage) {
      setError(errorMessage);
    }
  }, [errorMessage]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      validate(e.target.files, setError, setScreen);
      setField(e.target.files[0]);
    }
  };

  return (
    <div className={`input-file ${error ? "input-file_error" : ""}`}>
      <label htmlFor="user-avatar" className={`input-file__label ${className}`}>
        <input
          className="input-file__input"
          onChange={handleChange}
          type="file"
          id="user-avatar"
        />
        <button type="button" className="input-file__btn">
          Upload
        </button>
        <p className="input-file__screen">{screen}</p>
        {error && <span className="input-file__helper-text">{error}</span>}
        {helperText && (
          <span className="input-file__helper-text">{helperText}</span>
        )}
      </label>
    </div>
  );
}

export default InputFile;
