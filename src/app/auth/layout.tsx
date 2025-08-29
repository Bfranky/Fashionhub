export default function AuthLayout({ children }: { children: React.ReactNode }) {
return (
<main className="min-h-screen grid lg:grid-cols-2">
<section className="hidden lg:block bg-[radial-gradient(circle_at_20%_20%,#fce7f3,transparent_40%),radial-gradient(circle_at_80%_80%,#dbeafe,transparent_40%)]" />
<section className="flex items-center justify-center p-6">{children}</section>
</main>
);
}
