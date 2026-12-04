const AboutUsPage = () => (
  <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
    <header className="max-w-2xl">
      <p className="text-xs font-semibold uppercase text-emerald-800">About Account Hub</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950 sm:text-4xl">Account management without the clutter.</h1>
      <p className="mt-4 text-base leading-7 text-slate-600">
        Account Hub brings the essentials of your account into one straightforward workspace: sign in, manage your profile, and keep track of your active session.
      </p>
    </header>

    <section className="mt-9 grid gap-4 sm:grid-cols-3" aria-label="Workspace features">
      <article className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-semibold uppercase text-emerald-800">01 / Access</p>
        <h2 className="mt-3 text-base font-semibold text-slate-900">Sign in with confidence</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Your account uses short-lived access credentials with refreshable sessions managed by the service.</p>
      </article>
      <article className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-semibold uppercase text-amber-800">02 / Profile</p>
        <h2 className="mt-3 text-base font-semibold text-slate-900">Make it yours</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Update your account picture with a preset or upload and crop an image that suits you.</p>
      </article>
      <article className="rounded-xl border border-slate-200 bg-white p-5">
        <p className="text-xs font-semibold uppercase text-sky-800">03 / Clarity</p>
        <h2 className="mt-3 text-base font-semibold text-slate-900">Know what’s happening</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Clear status and recovery messages help you understand when a session or request needs attention.</p>
      </article>
    </section>
  </main>
);

export default AboutUsPage;
