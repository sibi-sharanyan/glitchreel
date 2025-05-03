import React from "react";
import { useAuth } from "./AuthProvider";

export default function SettingsPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mt-7 text-xl font-semibold mb-4">Settings</div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:p-6">
          <h2 className="text-xl font-semibold mb-4">Account Information</h2>
          <div className="bg-gray-50 p-6 rounded-md">
            <p className="text-sm text-gray-500">Email: {user?.email}</p>
            {user?.user_metadata && (
              <p className="text-sm text-gray-500 mt-2">
                Account created:{" "}
                {new Date(user.created_at).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
