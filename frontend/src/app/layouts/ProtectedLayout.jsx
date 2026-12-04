import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/ui/Navbar";
import Footer from "../../components/ui/Footer";
import api from "../../services/api";
import { getApiErrorMessage } from "../../utils/apiError";

const ProtectedLayout = () => {
  const [user, setUser] = useState(null);
  const [profileError, setProfileError] = useState("");
  const [reloadProfile, setReloadProfile] = useState(0);

  useEffect(() => {
    let isActive = true;

    const fetchUser = async () => {
      try {
        const response = await api.get("/user/getProfile");
        if (isActive) {
          setUser(response.data?.user);
          setProfileError("");
        }
      } catch (error) {
        if (isActive) {
          setProfileError(getApiErrorMessage(error, "We couldn't load your account details."));
        }
      }
    };
    void fetchUser();
    return () => { isActive = false; };
  }, [reloadProfile]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar user={user} />

      <main className="flex-1">
        {profileError && (
          <div className="mx-auto mt-5 flex max-w-6xl flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8" role="alert">
            <p>{profileError}</p>
            <button type="button" onClick={() => setReloadProfile((value) => value + 1)} className="self-start font-semibold text-amber-900 underline underline-offset-2 sm:self-auto">Retry</button>
          </div>
        )}
        <Outlet context={{ user, setUser }} />
      </main>

      <Footer />
    </div>
  );
};

export default ProtectedLayout;