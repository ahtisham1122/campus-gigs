export function PageMessage({ children, error = false }) {
  return (
    <div role={error ? "alert" : "status"} className={`mx-auto max-w-6xl px-4 py-10 sm:px-6 ${error ? "text-rose-700" : "text-slate-600"}`}>
      {children}
    </div>
  );
}

export function FormError({ message }) {
  if (!message) return null;
  return <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{message}</p>;
}
