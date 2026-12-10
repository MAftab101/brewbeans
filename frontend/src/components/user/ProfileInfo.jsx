import React from "react";
import { FiUser, FiMail, FiPhone, FiShield } from "react-icons/fi";

const ProfileInfo = ({ user, onEdit }) => {
  const details = [
    { label: "Full Name", value: user?.name, icon: FiUser },
    { label: "Email Address", value: user?.email, icon: FiMail },
    { label: "Phone Number", value: user?.number, icon: FiPhone },
    {
      label: "Email Verification",
      value: user?.emailVerified ? "Verified" : "Not Verified",
      icon: FiShield,
    },
  ];

  return (
    <section className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-orange-950">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-stone-500">Your account details</p>
        </div>

        <button
          onClick={onEdit}
          className="rounded-lg bg-orange-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-orange-800"
        >
          Edit Profile
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {details.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="rounded-xl bg-orange-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-orange-900">
                <Icon size={19} />
                <span className="text-sm font-semibold">{item.label}</span>
              </div>

              <p className="break-all font-bold text-orange-950">
                {item.value || "Not provided"}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProfileInfo;
