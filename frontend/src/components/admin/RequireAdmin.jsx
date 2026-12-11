import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function RequireAdmin({ children }) {
  const { status } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (status === "unauthenticated") {
      navigate("/admin/login", { replace: true });
    }
  }, [status, navigate]);

  if (status === "loading" || status === "unauthenticated") {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-gray-500">
        Checking admin session...
      </div>
    );
  }

  return <>{children}</>;
}
