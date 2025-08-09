// Styles
import "./styles.scss";

interface ToolTipProps {
  tip: string;
  text: string;
  className?: string;
}

function ToolTip({ tip, text, className }: ToolTipProps) {
  return (
    <div data-tip={tip} className={`tool-tip ${className ? className : ""}`}>
      <p className="tool-tip__text">{text}</p>
    </div>
  );
}

export default ToolTip;
