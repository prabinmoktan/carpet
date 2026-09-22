import AdminHeader from "./AdminLayout/AdminHeader";
import Sidebar from "./AdminLayout/Sidebar";
import { requireAdmin } from "./lib/requireAdmin";

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex   overflow-hidden  h-screen">
        
          <aside className="w-72 shrink-0 ">
            <Sidebar />
          </aside>
          <section className=" flex flex-col flex-1 min-h-0 ">
            <header className="shrink-0">
              <AdminHeader />
            </header>
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
          </section>

      </div>
    </>
  );
}
