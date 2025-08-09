import React from "react";

// Styles
import "./styles.scss";

interface InputRadioProps {
  id: string;
  name: string;
  value: number;
  label: string;
  className?: string;
  setFieldCreator: () => (value: string | File) => void;
  validate?: (value: string) => void;
}

export const InputRadio = ({
  id,
  name,
  value,
  label,
  className,
  setFieldCreator,
  validate,
}: InputRadioProps) => {
  const setField = setFieldCreator();

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setField(e.target.value);
    !!validate && validate(e.target.value);
  };

  return (
    <label
      htmlFor={id}
      className={`input-radio__label ${className ? className : ""}`}
    >
      <input
        onChange={onChangeHandler}
        type="radio"
        className="input-radio__input"
        value={value}
        id={id}
        name={name}
      />
      <span className="input-radio__text">{label}</span>
    </label>
  );
};

export default InputRadio;
