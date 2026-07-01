import { useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [preferences, setPreferences] = useState({
    travelStyle: user?.preferences?.travelStyle || "",
    foodPreference: user?.preferences?.foodPreference || "",
    transportPreference: user?.preferences?.transportPreference || "",
    hotelPreference: user?.preferences?.hotelPreference || "",
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await api.put("/auth/profile", { name, preferences });
      updateUser(data.user);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-5 py-16">
      <h1 className="font-display text-3xl font-semibold mb-8">Profile & preferences</h1>
      <form onSubmit={handleSave} className="space-y-5">
        <div>
          <label className="text-sm font-medium mb-1 block">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Email</label>
          <input
            disabled
            value={user?.email || ""}
            className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-ink/5 dark:bg-mist/5"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Default travel style</label>
          <input
            value={preferences.travelStyle}
            onChange={(e) => setPreferences({ ...preferences, travelStyle: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Food preference</label>
          <input
            value={preferences.foodPreference}
            onChange={(e) => setPreferences({ ...preferences, foodPreference: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Hotel preference</label>
          <input
            value={preferences.hotelPreference}
            onChange={(e) => setPreferences({ ...preferences, hotelPreference: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-ink/15 dark:border-mist/15 bg-transparent"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full py-3 rounded-xl bg-amber text-white font-medium hover:opacity-90 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  );
};

export default Profile;
