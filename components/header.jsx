import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import { checkUser } from "@/lib/checkUser";
import {
  Badge,
  Calendar,
  CreditCard,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";
import { checkAndAllocateCredits } from "@/actions/credits";

const Header = async () => {
  const user = await checkUser();
  if (user?.role === "USER") {
    await checkAndAllocateCredits(user);
  }

  return (
    <header className="fixed top-0 w-full border-b bg-background/75 backdrop-blur-md z-10 supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <Image
            src="/healthsync-logo-4.png"
            alt="HealthSync Logo"
            width={300}
            height={90}
            className="h-16 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center space-x-2">
          <SignedIn>
            {/* Admin Role */}
            {user?.role === "ADMIN" && (
              <Link href="/admin">
                <Button
                  variant="outline"
                  className="hidden md:inline-flex items-center gap-2 border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin Dashboard
                </Button>
                <Button variant="ghost" className="md:hidden w-10 h-10 p-0 border border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700">
                  <ShieldCheck className="h-4 w-4" />
                </Button>
              </Link>
            )}

            {/* Doctor Role */}
            {user?.role === "DOCTOR" && (
              <Link href="/doctor">
                <Button
                  variant="outline"
                  className="hidden md:inline-flex items-center gap-2 border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700"
                >
                  <Stethoscope className="h-4 w-4" />
                  Doctor Dashboard
                </Button>

                <Button variant="ghost" className="md:hidden w-10 h-10 p-0 border border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700">
                  <Stethoscope className=
                  "h-4 w-4" />
                </Button>
              </Link>
            )}

            {/* Patient Role */}
            {user?.role === "USER" && (
              <Link href="/appointments">
                <Button
                  variant="outline"
                  className="hidden md:inline-flex items-center gap-2 border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700"
                >
                  <Calendar className="h-4 w-4" />
                  My Appointments
                </Button>

                <Button variant="ghost" className="md:hidden w-10 h-10 p-0 border border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700">
                  <Calendar className="h-4 w-4" />
                </Button>
              </Link>
            )}

            {user?.role === "UNASSIGNED" && (
              <Link href="/onboarding">
                <Button
                  variant="outline"
                  className=""
                >
                  <User className="h-4 w-4" />
                  Complete Profile
                </Button>

                <Button variant="ghost" className="md:hidden w-10 h-10 p-0 border border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700">
                  <User className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </SignedIn>

           {(!user || user?.role !== "ADMIN") && (
            <Link href={user?.role === "USER" ? "/pricing" : "/doctor"}>
              <Button
                variant="solid"
                className="hidden md:inline-flex items-center gap-2 border border-blue-900/30"
              >
                <CreditCard className="h-3.5 w-3.5 text-cyan-500" />
                <span className="text-sm text-cyan-500">
                  {user && user.role !== "ADMIN" ? (
                    <>
                      {user.credits}{" "}
                      <span className="hidden md:inline">
                        {user?.role === "USER"
                          ? "Credits"
                          : "Earned Credits"}
                      </span>
                    </>
                  ) : (
                    <>Pricing</>
                  )}
                </span>
              </Button>
            </Link>
          )}



          <SignedOut>
            <SignInButton>
              <Button variant="outline">Sign In</Button>
            </SignInButton>
            {/* <SignUpButton>
              <Button variant="outline">Sign Up</Button>
            </SignUpButton> */}
          </SignedOut>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                  userButtonPopoverCard: "shadow-xl",
                  userPreviewMainIdentifier: "font-semibold",
                },
              }}
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
};

export default Header;
