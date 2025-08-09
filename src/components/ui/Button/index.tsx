import React from "react";
import { useState } from "react";

import "./styles.scss";

interface ButtonProps {
  children?: React.ReactNode;
  text?: string;
  disabled?: boolean;
  maxi?: boolean;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}
function Button({
  children,
  text,
  disabled,
  maxi,
  className,
  onClick,
}: ButtonProps) {
  const [isHover, setIsHover] = useState(false);

  function hoverHandler(event: React.MouseEvent<HTMLDivElement>) {
    if (!disabled) {
      if (event.type === "mouseenter") {
        setIsHover(true);
      } else if (event.type === "mouseleave") {
        setIsHover(false);
      }
    }
    return;
  }

  return (
    <div
      className={`btn ${isHover ? "btn_hover " : ""}${
        disabled ? "btn_disable " : ""
      }${maxi ? "btn_maxi " : ""}${className ? className + " " : ""}`}
      onMouseEnter={(e) => {
        hoverHandler(e);
      }}
      onMouseLeave={(e) => {
        hoverHandler(e);
      }}
      onClick={onClick}
    >
      {children}
      {!!text && !children && <span>{text}</span>}
    </div>
  );
}

export default Button;
