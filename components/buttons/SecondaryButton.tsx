import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

interface SecondaryButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const SecondaryButton = ({
  children,
  className,
  ...props
}: SecondaryButtonProps) => {
  return (
    <button
      className={clsx(
        "px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 font-medium",
        "hover:scale-105",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default SecondaryButton;