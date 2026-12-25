import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../types";
import { ScanLine, User, X, Phone, Edit2, LogOut } from "lucide-react";

// Role pills rotate through the accent palette (filled pill tags)
const ROLE_COLORS: Record<UserRole, string> = {
  USER: "#62aef0",
  AUTHORITY: "#ffb110",
  ADMIN: "#02093a",
};
const ROLE_TEXT_COLORS: Record<UserRole, string> = {
  USER: "#02093a",
  AUTHORITY: "#000000",
  ADMIN: "#ffffff",
};
const ROLE_LABELS: Record<UserRole, string> = {
  USER: "Citizen Reporter",
  AUTHORITY: "Authority Field Lead",
  ADMIN: "City Admin Director",
};

export const Navbar: React.FC = () => {
  const { user, role, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleLogout = async () => {
    setShowProfile(false);
    await logout();
    navigate("/login");
  };

  const startEdit = () => {
    setEditName(user?.name || user?.full_name || "");
    setEditPhone(user?.phone || "");
    setSaveError(null);
    setEditing(true);
  };

  const saveProfile = async () => {
    if (!editName.trim()) { setSaveError("Name cannot be empty."); return; }
    setSaving(true);
    try {
      await updateProfile(editName, editPhone);
      setEditing(false);
    } catch (e) {
      setSaveError((e as Error).message || "Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <nav className="bg-paper px-4 py-2.5 flex items-center justify-between border-b border-black/[0.08] sticky top-0 z-40 transition-colors duration-200">
        <div className="flex items-center gap-2.5">
          <ScanLine size={22} className="text-notion-blue" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-ink font-semibold text-base tracking-tight">RoadLens</span>
              <span
                className="text-[10px] font-medium text-black px-2 py-0.5 rounded-full"
                style={{ backgroundColor: ROLE_COLORS[role], color: ROLE_TEXT_COLORS[role] }}
              >
                {role}
              </span>
            </div>
            <p className="text-black/60 text-xs">{user?.name || user?.full_name || user?.email || "Guest"}</p>
          </div>
        </div>
        <button
          onClick={() => setShowProfile(true)}
          className="w-9 h-9 rounded-full bg-white border border-black/[0.08] flex items-center justify-center hover:bg-sky-tint transition-colors duration-200"
        >
          <User size={18} className="text-ink" />
        </button>
      </nav>

      {showProfile && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => { setShowProfile(false); setEditing(false); }}>
          <div className="bg-white rounded-xl p-5 w-full max-w-sm shadow-[0_4px_12px_rgba(0,0,0,0.1)]" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg nl-heading text-ink">My Account</h2>
                <p className="text-xs text-stone">{editing ? "Update your contact details" : "Signed in session"}</p>
              </div>
              <button onClick={() => { setShowProfile(false); setEditing(false); }} className="p-1 text-black/40 hover:text-black/60">
                <X size={20} />
              </button>
            </div>

            <div className="flex items-center gap-3 border border-black/[0.08] rounded-lg p-3 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: ROLE_COLORS[role] }}>
                <User size={22} style={{ color: ROLE_TEXT_COLORS[role] }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-ink truncate">{user?.name || user?.full_name || "User"}</p>
                <p className="text-xs text-stone truncate">{user?.email}</p>
                <span
                  className="text-[10px] font-medium px-2 py-0.5 rounded-full mt-1 inline-block"
                  style={{ backgroundColor: ROLE_COLORS[role], color: ROLE_TEXT_COLORS[role] }}
                >
                  {ROLE_LABELS[role]}
                </span>
              </div>
            </div>

            {editing ? (
              <div>
                <label className="text-xs font-medium text-charcoal block mb-1">Name</label>
                <input value={editName} onChange={e => setEditName(e.target.value)} className="w-full border border-black/15 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-notion-blue" />
                <label className="text-xs font-medium text-charcoal block mb-1">Phone</label>
                <input value={editPhone} onChange={e => setEditPhone(e.target.value)} className="w-full border border-black/15 rounded-lg px-3 py-2 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-notion-blue" />
                {saveError && <p className="text-xs text-vermillion font-medium mb-2">{saveError}</p>}
                <div className="flex gap-2">
                  <button onClick={() => setEditing(false)} className="flex-1 nl-btn-text border border-black/[0.08] py-2.5 text-sm hover:bg-black/5">Cancel</button>
                  <button onClick={saveProfile} disabled={saving} className="flex-1 nl-btn-primary py-2.5 text-sm disabled:opacity-70">
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 border border-black/[0.08] rounded-lg px-3 py-2.5 mb-3">
                  <Phone size={15} className="text-black/40" />
                  <span className="text-sm text-graphite">{user?.phone || "No phone number added"}</span>
                </div>
                <button onClick={startEdit} className="w-full flex items-center justify-center gap-2 nl-btn-primary py-2.5 text-sm mb-2">
                  <Edit2 size={15} /> Edit Profile
                </button>
                <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 border border-coral text-coral rounded-lg py-2.5 text-sm font-medium hover:bg-[#feeae6] transition-colors duration-200">
                  <LogOut size={15} /> Log Out
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};
