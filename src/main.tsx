import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Dashboard from "./pages/Dashboard";
import Reminders from "./pages/Reminders";
import History from "./pages/History";
import Progress from "./pages/Progress";
import "./index.css";

const router = createBrowserRouter([
  { path: "/", element: <App />, children: [
    { index: true, element: <Dashboard /> },
    { path: "reminders", element: <Reminders /> },
    { path: "history", element: <History /> },
    { path: "progress", element: <Progress /> },
  ]},
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
