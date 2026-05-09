import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface PrimaryButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const PrimaryButton = ({
  children,
  className,
  ...props
}: PrimaryButtonProps) => {
  return (
    <button
      className={clsx(
        "px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 transition-all duration-300 font-medium",
        "hover:scale-105",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;