import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import ProfileSidebar from "../../components/user/ProfileSidebar";
import ProfileHeader from "../../components/user/ProfileHeader";
import ProfileStats from "../../components/user/ProfileStats";
import ProfileInfo from "../../components/user/ProfileInfo";

const ProfilePage = () => {
  const { token, user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Overview");
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    number: user?.number || "",
  });

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await axios.get(
          "https://brewbeans-k39m.vercel.app/user-profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setProfile(response.data.user);
        updateUser(response.data.user);
      } catch (error) {
        console.error("Profile Error:", error);

        if (error.response?.status === 401 || error.response?.status === 403) {
          logout();
          navigate("/login", { replace: true });
          toast.error("Please login again.");
        } else {
          toast.error(
            error.response?.data?.message || "Unable to load profile.",
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, navigate, logout, updateUser]);

  // Edit profile
  const handleEdit = () => {
    setFormData({
      name: profile.name || "",
      number: profile.number || "",
    });

    setIsEditing(true);
  };

  // Input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save profile
  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.number.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      setSaving(true);

      const response = await axios.put(
        "https://brewbeans-k39m.vercel.app/user-profile",
        {
          name: formData.name.trim(),
          number: formData.number.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setProfile(response.data.user);
      updateUser(response.data.user);
      setIsEditing(false);

      toast.success(response.data.message || "Profile updated successfully!");
    } catch (error) {
      console.error("Update Profile Error:", error);

      toast.error(error.response?.data?.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-semibold text-orange-950">Loading your profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-600">Profile information not available.</p>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "Overview":
        return (
          <div className="space-y-6">
            <ProfileHeader user={profile} />

            <ProfileStats user={profile} totalOrders={0} />

            {isEditing ? (
              <form
                onSubmit={handleSave}
                className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <h2 className="mb-6 text-xl font-extrabold text-orange-950">
                  Edit Personal Information
                </h2>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-orange-950">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      minLength={2}
                      required
                      className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-orange-700 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-orange-950">
                      Email Address
                    </label>

                    <input
                      type="email"
                      value={profile.email || ""}
                      readOnly
                      className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
                    />

                    <p className="mt-1 text-xs text-gray-500">
                      Email cannot be changed here.
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-orange-950">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="number"
                      value={formData.number}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                      className="w-full rounded-xl border border-orange-200 px-4 py-3 outline-none focus:border-orange-700 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl bg-orange-950 px-6 py-3 font-bold text-white transition hover:bg-orange-800 disabled:opacity-60"
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => setIsEditing(false)}
                    className="rounded-xl border border-orange-200 px-6 py-3 font-bold text-orange-950 hover:bg-orange-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <ProfileInfo user={profile} onEdit={handleEdit} />
            )}
          </div>
        );

      case "My Orders":
        return (
          <div className="rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-orange-950">
              My Orders
            </h2>
            <p className="mt-3 text-gray-500">Your orders will appear here.</p>
          </div>
        );

      case "Addresses":
        return (
          <div className="rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-orange-950">
              My Addresses
            </h2>
            <p className="mt-3 text-gray-500">
              Your saved delivery addresses will appear here.
            </p>
          </div>
        );

      case "Security":
        return (
          <div className="rounded-2xl border border-orange-100 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-orange-950">
              Account Security
            </h2>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-sm text-gray-500">Email Verification</p>
                <p className="mt-1 font-bold text-orange-950">
                  {profile.emailVerified ? "Verified" : "Not Verified"}
                </p>
              </div>

              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-sm text-gray-500">Account Role</p>
                <p className="mt-1 font-bold capitalize text-orange-950">
                  {profile.role || "user"}
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="min-h-screen bg-orange-50 px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-orange-700">
            BrewBeans Account
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-orange-950">
            My Account
          </h1>

          <p className="mt-2 text-gray-600">
            Manage your personal information and orders.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr]">
          <ProfileSidebar
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setIsEditing(false);
            }}
          />

          <div className="min-w-0">{renderContent()}</div>
        </div>
      </div>
    </section>
  );
};

export default ProfilePage;
