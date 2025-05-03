import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import RecordingPage from "./modules/RecordingPage.tsx";
import LoginPage from "./modules/LoginPage.tsx";
import RecordingsTable from "./modules/RecordingsTable.tsx";
import IntegratePage from "./modules/IntegratePage.tsx";
import { Toaster } from "@/components/ui/toaster";
import LoginError from "./modules/LoginError.tsx";
import AuthProvider from "./modules/AuthProvider.tsx";
import ProtectedRoute from "./modules/ProtectedRoute.tsx";
import Dashboard from "./modules/Dahboard.tsx";
import { createClient } from "@supabase/supabase-js";
import AuthRoute from "./modules/AuthRoute.tsx";
import AppSumoLoginPage from "./modules/AppSumoLoginPage.tsx";
import AppSumoAdminLoginPage from "./modules/AppSumoAdminLoginPage.tsx";
import SettingsPage from "./modules/SettingsPage.tsx";

const queryClient = new QueryClient();

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_PROJECT_URL,
  import.meta.env.VITE_SUPABASE_API_KEY
);

const router = createBrowserRouter([
  {
    path: "/*",
    element: <Navigate to="/" />,
  },
  {
    path: "/recordings/:recordingId",
    element: <RecordingPage />,
  },
  {
    path: "/auth",
    element: <AuthRoute />,
    children: [
      {
        path: "/auth/login",
        element: <LoginPage />,
      },
      {
        path: "/auth/redeem-ltd-code",
        element: <AppSumoLoginPage />,
      },
      {
        path: "/auth/test-account-login",
        element: <AppSumoAdminLoginPage />,
      },
    ],
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Dashboard Component={RecordingsTable} />,
      },
      {
        path: "/integrate",
        element: <Dashboard Component={IntegratePage} />,
      },
      {
        path: "/settings",
        element: <Dashboard Component={SettingsPage} />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
      <Toaster />
    </QueryClientProvider>
  </React.StrictMode>
);
