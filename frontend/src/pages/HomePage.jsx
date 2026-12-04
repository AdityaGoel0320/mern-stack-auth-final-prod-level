import { Link, useOutletContext } from "react-router-dom";

const HomePage = () => {
  const { user } = useOutletContext() || {};
  const displayName = user?.name?.trim();
  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "U";

  return (
    <div className="min-h-full bg-[#f5f8f6]">
      <main className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase text-emerald-800">Account overview</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">
              Welcome back{displayName ? `, ${displayName}` : ""}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Your account details and settings, all in one place.
            </p>
          </div>
          <Link to="/profile" className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-emerald-800 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 sm:self-auto">
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487 19.5 7.125M4.5 19.5l4.7-.94L19.5 8.26a1.87 1.87 0 0 0-2.64-2.64L6.56 15.92 5.62 20.62" />
            </svg>
            Edit profile
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/2 sm:p-7" aria-labelledby="profile-heading">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {user?.avatar ? (
                  <img src={user.avatar} alt="" className="h-16 w-16 rounded-full border border-slate-200 bg-slate-50 object-cover" />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-lg font-semibold text-emerald-900" aria-hidden="true">{initials}</div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 id="profile-heading" className="text-lg font-semibold text-slate-900">Profile details</h2>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">Account active</span>
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-slate-800">{user?.name || "Profile name"}</p>
                  <p className="mt-0.5 break-all text-sm text-slate-500">{user?.email || "Your email address will appear here"}</p>
                </div>
                <Link to="/profile" className="text-sm font-semibold text-emerald-800 hover:text-emerald-700">View profile <span aria-hidden="true">&rarr;</span></Link>
              </div>
            </section>

            <section aria-labelledby="actions-heading">
              <div className="mb-3 flex items-center justify-between">
                <h2 id="actions-heading" className="text-base font-semibold text-slate-900">Quick actions</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Link to="/profile" className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /></svg>
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">Update your profile</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500">Manage your name and profile picture.</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-emerald-800 group-hover:text-emerald-700">Open profile <span aria-hidden="true">&rarr;</span></span>
                </Link>
                <Link to="/about-us" className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-800">
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path strokeLinecap="round" strokeLinejoin="round" d="M12 11v5m0-8h.01"/></svg>
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">Learn about the workspace</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500">See how your account and sessions are managed.</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-emerald-800 group-hover:text-emerald-700">About this app <span aria-hidden="true">&rarr;</span></span>
                </Link>
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/2 sm:p-6" aria-labelledby="session-heading">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">Session</p>
                <h2 id="session-heading" className="mt-1 text-lg font-semibold text-slate-900">You’re signed in</h2>
              </div>
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-600 ring-4 ring-emerald-100" aria-label="Active session" />
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">Your account is ready. You can update your profile or sign out from the menu at any time.</p>
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-medium text-slate-500">SIGNED IN AS</p>
              <p className="mt-1 break-all text-sm font-medium text-slate-800">{user?.email || "Loading account details"}</p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
