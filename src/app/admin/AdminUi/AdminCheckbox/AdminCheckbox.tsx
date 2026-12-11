// "use client";
// import React from "react";

// interface AdminCheckboxTypes {
//   label: string;
//   name: string;
//   checked?: boolean | undefined ;
//   onChange: (checked: boolean) => void;
// }

// const AdminCheckbox = React.forwardRef<HTMLInputElement, AdminCheckboxTypes>(
//   ({ label, name, checked, onChange, ...rest }, ref) => {
//     // const [sale, setSale] = useState(true);
    
//     return (
//       <>
//         <div>
//           <label className="inline-flex items-center cursor-pointer">
//             <input
//               type="checkbox"
//               checked={checked}
//               className="sr-only peer"
//               name={name}
//               ref={ref}
//               onChange={(e) => onChange(e.target.checked)}
//               {...rest}
//             />
//             <div
//               className={`relative w-9 h-5 bg-neutral-quaternary  shadow peer-focus:ring-brand-soft dark:peer-focus:ring-brand-soft rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-buffer after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand ${
//                 checked ? "bg-amber-600" : "bg-transparent"
//               }`}
//             ></div>
//             <span className="select-none ms-3 text-sm font-medium text-heading bg">
//               {label}
//             </span>
//           </label>
//         </div>
//       </>
//     );
//   }
// );

// AdminCheckbox.displayName = "AdminCheckbox";
// export default AdminCheckbox;


"use client";

import React from "react";
import { Check } from "lucide-react";

interface AdminCheckboxTypes {
  label: string;
  description?: string;
  name: string;
  checked?: boolean;
  onChange: (checked: boolean) => void;
  onBlur?: () => void;
}

const AdminCheckbox = React.forwardRef<HTMLInputElement, AdminCheckboxTypes>(
  ({ label, description, name, checked = false, onChange, onBlur }, ref) => (
    // The whole card is a <label>, so clicking anywhere on it toggles the checkbox
    <label className="flex cursor-pointer items-start gap-4 rounded-xl border border-[#e8e3d8] bg-[#f9f7f2] p-5">
      <input
        type="checkbox"
        ref={ref}
        name={name}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        onBlur={onBlur}
        className="peer sr-only"
      />

      <span
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#a8884f] ${
          checked ? "border-[#7d6340] bg-[#7d6340]" : "border-[#77736d] bg-white"
        }`}
      >
        {checked && <Check className="h-4 w-4" strokeWidth={3} />}
      </span>

      <span>
        <span className="block font-semibold text-[#3b3731]">{label}</span>
        {description && <span className="mt-1 block text-sm text-[#8a867f]">{description}</span>}
      </span>
    </label>
  )
);

AdminCheckbox.displayName = "AdminCheckbox";
export default AdminCheckbox;