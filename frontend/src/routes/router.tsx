import { createBrowserRouter, Navigate } from "react-router-dom";
import { HomeRoute } from "./home-route";
import { ProtectedRoute } from "./protected-route";
import { PublicOnlyRoute } from "./public-only-route";
import { SignUpPage } from "@/pages/signup";
import { TransactionsPage } from "@/pages/transactions";
import { CategoriesPage } from "@/pages/categories";
import { ProfilePage } from "@/pages/profile";

export const router = createBrowserRouter([
  { path: "/", element: <HomeRoute /> },
  {
    element: <PublicOnlyRoute />,
    children: [{ path: "/signup", element: <SignUpPage /> }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/transactions", element: <TransactionsPage /> },
      { path: "/categories", element: <CategoriesPage /> },
      { path: "/profile", element: <ProfilePage /> },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
