import { getCurrentUser } from "@/actions/onboarding";
import { redirect } from "next/navigation";
import React from "react";

export const metadata = {
  title: "Onboarding - HealthSync",
  description: "Please complete your profile to access HealthSync.",
};

const OnboardingLayout = async ({ children }) => {
  const user = await getCurrentUser();
  if (user) {
    if (user.role === "USER") {
      redirect("/doctors");
    } else if (user.role === "DOCTOR") {
      if (user.verificationStatus === "VERIFIED") {
        redirect("/doctor");
      } else if (user.verificationStatus === "PENDING") {
        redirect("/doctor/verification");
      }
    } else if (user.role === "ADMIN") {
      redirect("/admin");
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="test-3xl md:text-4xl mb-2 gradient-title">
            Welcome to HealthSync
          </h1>
          <p className="text-blue-900 from-foreground text-lg">
            Please indicate how you intend to use the platform.
          </p>
        </div>
        {children}
      </div>
    </div>
  );
};

export default OnboardingLayout;
