import { useRef, type JSX } from "react";

type AutoGrowTextareaProps = {
  title: string;
  value: string;
  maxLength?: number;
  rows?: number;
  onChange: (value: string) => void;
};

const AutoGrowTextarea = ({
  title,
  value,
  maxLength = 100,
  rows = 1,
  onChange,
}: AutoGrowTextareaProps): JSX.Element => {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  const handleInput = (): void => {
    if (!ref.current) return;

    ref.current.style.height = "auto";
    ref.current.style.height = `${ref.current.scrollHeight}px`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>): void => {
    onChange(e.target.value);
    handleInput();
  };

  return (
    <textarea
      ref={ref}
      title={title}
      value={value}
      maxLength={maxLength}
      rows={rows}
      onChange={handleChange}
      style={{
        width: "100%",
        resize: "none",
        overflow: "hidden",
        padding: "8px",
        // fontSize: "16px",
      }}
    />
  );
};

export default AutoGrowTextarea;
