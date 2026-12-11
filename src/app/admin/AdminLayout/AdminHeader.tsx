// "use client";
// // import { useMeQuery } from "@/app/(public)/(pages)/(auth)/auth.api";
// import {
//   isAuthLoading,
//   selectUser,
// } from "@/app/redux/slice/auth/auth.selector";

// import { Bell, ChevronDown, ChevronUp, Search } from "lucide-react";
// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import AdminHeaderSkeleton from "./AdminHeaderSkeleton";
// import { SidebarItem } from "@/app/constant";

// const AdminHeader = () => {
//   const userData = useSelector(selectUser);
//   console.log("userData==>", userData);

//   const [openMenu, setOpenMenu] = useState(false);
//   const authLoading = useSelector(isAuthLoading);
//   if (authLoading) {
//     return <AdminHeaderSkeleton />;
//   }

//   const initials = `${userData?.firstName.charAt(0) ?? ""} ${
//     userData?.lastName?.charAt(0) ?? ""
//   }`;
//   const fullName = `${userData?.firstName} ${userData?.lastName ?? ""}`;

//   // const pageTitle = SidebarItem?.find((n)=> n.name === page)
//   return (
//     <header className="flex items-center justify-between border-b border-gray-300 py-4">
//       <div>
//         <div className="text-[21px] dash-muted uppercase tracking-wide mb-0.5">
         
//           <h1>Sanaa Yadawiyaa</h1>
//         </div>
//         {/* <h1 className="text-xl font-semibold" style={{ fontFamily: "Fraunces, serif" }}>{pageTitle}</h1> */}
//       </div>
//       <div className="flex items-center gap-3">
//         <div
//           className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg dash-card"
//           style={{ minWidth: 220 }}
//         >
//           <Search size={15} color="#8A7E6E" />
//           <input
//             placeholder="Search orders, products, customers…"
//             className="text-sm bg-transparent outline-none w-full placeholder:text-[#B3A891]"
//           />
//         </div>
//         <button className="w-9 h-9 rounded-lg dash-card flex items-center justify-center relative">
//           <Bell size={16} color="#8C4A2F" />
//           <span
//             className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
//             style={{ background: "#B5542E" }}
//           />
//         </button>
//         <div className="flex items-center gap-2 pl-2 relative">
//           <div
//             className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold"
//             style={{ background: "#8C4A2F", color: "#FBF5EC" }}
//           >
//             {/* {userData?.firstName.charAt(0) ?? ""}{userData?.lastName.charAt(0) ?? ""} */}
//             {initials}
//           </div>
//           {openMenu ? (
//             <ChevronUp
//               size={14}
//               className="dash-muted"
//               onClick={() => setOpenMenu(false)}
//             />
//           ) : (
//             <ChevronDown
//               size={14}
//               className="dash-muted"
//               onClick={() => setOpenMenu(true)}
//             />
//           )}
//         </div>
//         {openMenu && (
//           <div className="absolute top-0 right-0 mt-4 dash-card">
//             <div>{fullName || "Admin"}</div>
//             <div>{userData?.email}</div>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default AdminHeader;



"use client";

import { Menu, Search } from "lucide-react";

interface Props {
  title?: string;
  userName?: string;
  userRole?: string;
  onMenuClick?: () => void;
}

const AdminHeader =({ title, userName = "Admin", userRole = "Store owner", onMenuClick }: Props) =>{
  const initials = userName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex h-14 items-center gap-3 border-b border-stone-200 bg-[#f2f0ef] px-4 md:px-6">
      <button
        onClick={onMenuClick}
        aria-label="Open menu"
        className="rounded-md p-2 hover:bg-stone-200/70 md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <p className="text-sm text-stone-500">
        Store <span className="mx-1">/</span>
        <span className="font-medium text-stone-900">{title}</span>
      </p>

      <div className="ml-auto flex items-center gap-3">
        <label className="relative hidden sm:block">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute left-2.5 top-2 h-4 w-4 text-stone-400" aria-hidden />
          <input
            type="search"
            placeholder="Search"
            className="w-56 rounded-md border border-stone-300 bg-white py-1.5 pl-8 pr-3 text-sm focus:border-stone-900 focus:outline-none"
          />
        </label>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-xs font-medium text-white">
            {initials}
          </span>
          <div className="hidden text-sm leading-tight lg:block">
            <p className="font-medium text-stone-900">{userName}</p>
            <p className="text-xs text-stone-500">{userRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminHeader;