export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left lg:px-8">
        <p className="text-sm font-semibold text-slate-700">Account Hub</p>
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Account Hub. Your account, in one place.
        </p>
      </div>
    </footer>
  );
}