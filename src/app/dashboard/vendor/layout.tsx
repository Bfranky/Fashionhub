import RoleNav from "@/components/nav/RoleNav";
import RoleGate from "@/components/guards/RoleGate";

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGate role="customer">
      <div className="min-h-screen flex flex-col">
        <RoleNav />
        <main className="flex-1 p-6 bg-gray-50">{children}</main>
      </div>
    </RoleGate>
  );
}
 