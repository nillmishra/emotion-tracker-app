import React from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

import Home from "./app/routes/index.jsx";
import UserDashboard from "./app/routes/dashboard/UserDashboard.jsx";
import TherapistDashboard from "./app/routes/dashboard/TherapistDashboard.jsx";
import CaregiverDashboard from "./app/routes/dashboard/CaregiverDashboard.jsx";
import Login from "./app/routes/auth/Login.jsx";
import Register from "./app/routes/auth/Register.jsx";
import Callback from "./app/routes/auth/Callback.jsx";
import Journal from "./features/journal/JournalPage.jsx";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "dashboard/user", element: <UserDashboard /> },
      { path: "dashboard/therapist", element: <TherapistDashboard /> },
      { path: "dashboard/caregiver", element: <CaregiverDashboard /> },
      { path: "journal", element: <Journal /> }
    ]
  },
  { path: "/auth/login", element: <Login /> },
  { path: "/auth/register", element: <Register /> },
  { path: "/auth/callback", element: <Callback /> }
]);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>
);