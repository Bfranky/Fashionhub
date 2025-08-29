// src/app/unauthorized/page.tsx
export default function UnauthorizedPage() {
  return (
    <main className="flex h-screen items-center justify-center">
      <div className="p-6 bg-white rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
        <p>You do not have permission to view this page.</p>
      </div>
    </main>
  );
}
