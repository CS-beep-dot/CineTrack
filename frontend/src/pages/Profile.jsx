import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx"; 
import MetricCard from "../components/MetricCard.jsx";
import PageTransition from "../components/PageTransition.jsx";
import { updateProfile } from "../store/userSlice.js";

/**
 * Child form — owns only its inputs and lifts submission up via `onSave`.
 * It does not hold the "source of truth"; the parent container does.
 */
function ProfileForm({ initialValues, onSave }) {
  const [form, setForm] = useState(initialValues);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form); // lift state up to parent container
    setSaved(true);
  };

  const inputBase =
    "w-full rounded-lg border border-input bg-card px-3 py-3 text-sm outline-none transition-colors focus:border-brand";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="heading-track text-[11px] text-muted-foreground">Display Name</label>
        <input name="name" value={form.name} onChange={handleChange} className={inputBase} />
      </div>
      <div>
        <label className="heading-track text-[11px] text-muted-foreground">Email</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          className={inputBase}
        />
      </div>
      <div>
        <label className="heading-track text-[11px] text-muted-foreground">Bio</label>
        <textarea
          name="bio"
          rows={3}
          value={form.bio}
          onChange={handleChange}
          className={`${inputBase} resize-none`}
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="rounded-lg bg-brand px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover"
        >
          Save Profile
        </button>
        {saved && <span className="text-xs font-medium text-brand">Saved ✓</span>}
      </div>
    </form>
  );
}

export default function Profile() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.user);
  const { wantToWatch, watched } = useSelector((s) => s.movies);

  // Parent container is the source of truth; child form lifts changes here.
  const handleSave = (values) => dispatch(updateProfile(values));

  const ratedCount = watched.filter((m) => m.rating).length;
  const avgRating = ratedCount
    ? (watched.reduce((sum, m) => sum + (m.rating || 0), 0) / ratedCount).toFixed(1)
    : "—";

  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-4 py-8">
          <section>
            <h1 className="heading-track text-2xl">
              Welcome back, <span className="text-brand">{user.name}</span>
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">{user.bio}</p>
          </section>

          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <MetricCard label="Total Logged" value={watched.length} accent />
            <MetricCard label="Pending Watchlist" value={wantToWatch.length} />
            <MetricCard label="Reviews Written" value={ratedCount} />
            <MetricCard label="Avg. Rating" value={avgRating} />
          </section>

          <section className="max-w-xl">
            <h2 className="heading-track mb-4 text-lg">Edit Profile</h2>
            <div className="rounded-xl border border-border bg-card p-6">
              <ProfileForm
                initialValues={{ name: user.name, email: user.email, bio: user.bio }}
                onSave={handleSave}
              />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
