import React from "react";

interface AppTextTypes extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  placeholder?: string;
  className: string;
  value?: string;
  error?: string;
  type?: "text" | "password";
  backendError?: string;
}

const AppText = React.forwardRef<HTMLInputElement, AppTextTypes>(
  (
    {
      label,
      placeholder,
      className,
      value,
      error,
      type,
      backendError,
      ...rest
    },
    ref
  ) => {
    return (
      <>
        <div className={className}>
          <label className="text-sm font-light">{label}</label>
          <input
            type={type}
            ref={ref}
            placeholder={placeholder || backendError}
            value={value}
            className={`flex h-9 w-full rounded-md border border-neutral-200  px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ring-amber-500 ${
              error && "ring-red-500 border-red-300"
            }`}
            {...rest}
          />
          {error && <span className="text-red-500 text-xs">{error}</span>}
        </div>
      </>
    );
  }
);
AppText.displayName = "AppText";

export default AppText;
