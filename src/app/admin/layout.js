export const metadata = {
  title: "Admin Panel | Melbourne Towing",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen flex-col overflow-hidden bg-slate-100">
      {children}
    </div>
  );
}