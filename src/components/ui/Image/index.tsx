import React, { useState } from "react";

// Components
import Loader from "../Loader";

// Style
import "./styles.scss";

interface ImageProps {
  className?: string;
  src: string;
  alt: string;
}

function Image({ className, src, alt }: ImageProps) {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const onLoadHandler = () => {
    setIsLoading(false);
  };

  return (
    <div className={"image-loading " + className}>
      {isLoading ? <Loader /> : null}
      <img
        className={`image-loading__img ${
          isLoading ? "image-loading__img_hidden" : ""
        }`}
        src={src}
        alt={alt}
        onLoad={onLoadHandler}
      />
    </div>
  );
}

export default Image;
