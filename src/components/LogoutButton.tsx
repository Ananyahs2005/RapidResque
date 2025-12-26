import React from 'react';

export function LogoutButton({ onLogout }: { onLogout?: () => void }) {
  const handle = () => {
    try { localStorage.removeItem('authToken'); } catch {}
    if (onLogout) onLogout();
    else window.location.reload();
  };

  return (
    <button
      onClick={handle}
      className="px-3 py-2 rounded bg-red-600 text-white hover:bg-red-700"
      aria-label="Logout"
    >
      Logout
    </button>
  );
}
