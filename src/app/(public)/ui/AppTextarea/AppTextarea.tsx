// import React from "react";

// interface AppTextFieldTypes
//   extends React.InputHTMLAttributes<HTMLTextAreaElement> {
//   label: string;
//   placeholder?: string;
//   className: string;
//   value?: string;
//   error?: string;
//   rows?: number;
//   cols: number;
//   backendError?: string;
// }

// const AppTextArea = React.forwardRef<HTMLTextAreaElement, AppTextFieldTypes>(
//   (
//     {
//       label,
//       placeholder,
//       className,
//       value,
//       rows,
//       error,
//       cols,
//       backendError,
//       ...rest
//     },
//     ref
//   ) => {
//     return (
//       <>
//         <div className={className}>
//           <label className="text-sm font-light">{label}</label>
//           <textarea
//             rows={rows}
//             cols={cols}
//             ref={ref}
//             placeholder={placeholder || backendError}
//             value={value}
//             className="flex  w-full rounded-md border   text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ring-amber-500"
//             {...rest}
//           />
//           {error && <span className="text-red-500 text-xs">{error}</span>}
//         </div>
//       </>
//     );
//   }
// );
// AppTextArea.displayName = "AppTextArea";

// export default AppTextArea;


import React from "react";

interface AppTextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  backendError?: string;
  wrapperClassName?: string;
}

const AppTextArea = React.forwardRef<
  HTMLTextAreaElement,
  AppTextAreaProps
>(
  (
    {
      label,
      error,
      backendError,
      wrapperClassName = "",
      className = "",
      id,
      ...rest
    },
    ref
  ) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const textareaId = id || React.useId();
    const errorMessage = error || backendError;
    const errorId = `${textareaId}-error`;

    return (
      <div className={wrapperClassName}>
        <label
          htmlFor={textareaId}
          className="mb-1.5 block text-sm font-medium"
        >
          {label}
        </label>

        <textarea
          {...rest}
          id={textareaId}
          ref={ref}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? errorId : undefined}
          maxLength={1000}
          className={`
            flex min-h-24 w-full rounded-md resize-y max-h-80  border border-neutral-200
            bg-background px-3 py-2 text-sm
            placeholder:text-muted-foreground
            ring-offset-background
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
            focus-visible:ring-amber-500 ring-amber-500
            disabled:cursor-not-allowed disabled:opacity-50
            ${errorMessage ? "border-red-500" : "border-input"}
            ${className}
          `}
        />

        {errorMessage && (
          <p
            id={errorId}
            className="mt-1 text-xs text-red-500"
            role="alert"
          >
            {errorMessage}
          </p>
        )}
      </div>
    );
  }
);

AppTextArea.displayName = "AppTextArea";

export default AppTextArea;
