import { Navigate } from "react-router-dom";
import * as React from "react";
import {useAuth} from "../hooks/useAuth.ts";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()

  // If user is not authenticated, redirect to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  // If user is authenticated, render the children components
  return <>{children}</>;
}