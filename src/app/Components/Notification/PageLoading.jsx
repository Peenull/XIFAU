import { AlertTriangle, Loader } from "react-feather";
import { useState, useEffect } from "react";
import Link from "next/link";

// A reusable animated box component

export default function PageLoading({ message, dashboard = false }) {
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowError(true);
    }, 20000);

    return () => clearTimeout(timer);
  }, []);

  const loadingContainerClasses =
    "flex flex-col items-center justify-center p-8 rounded-2xl shadow-2xl bg-light dark:bg-dark border border-light dark:border-dark backdrop-blur-sm";

  const errorContainerClasses =
    "flex flex-col items-center justify-center p-8 rounded-2xl shadow-2xl bg-danger/80 text-danger border border-red-900/50 backdrop-blur-sm";

  if (showError) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className={errorContainerClasses}>
          <AlertTriangle
            size={64}
            className="animate-pulse text-red-800 mb-6"
          />
          <p className="font-bold text-2xl text-center mb-4">
            The page could not be loaded.
          </p>
          {dashboard && (
            <p className="text-center">
              We could not find account details for this business
            </p>
          )}
          <p className="text-center">
            Please{" "}
            <Link href="/signin" className="text-primary hover:underline">
              sign in
            </Link>{" "}
            or{" "}
            <Link href="/join" className="text-primary hover:underline">
              sign up
            </Link>{" "}
            for Confirmation.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className={loadingContainerClasses}>
        <Loader size={64} className="animate-spin mb-6" />
        <p className="font-bold text-2xl text-center transition-opacity duration-500 delay-200">
          {message}
        </p>
      </div>
    </div>
  );
}
