"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { toast } from "sonner";
import { signInWithProvider } from "@/lib/actions/auth.action";
import ROUTES from "@/constants/route";

const SocialAuthForm = () => {
  const buttonClass =
    "background-dark400_light900 body-medium text-dark200_light800 rounded-2 min-h-12 flex-1 px-4 py-3.5";

  const handleSignIn = async (provider: "github" | "google") => {
    try {
      await signInWithProvider(provider, {
        callbackUrl: ROUTES.HOME,
        redirect: false,
      });
    } catch (error) {
      console.error(error);
      toast.error("Sign-in Failed.", {
        description: error instanceof Error ? error.message : "Unknown error occurred",
      });
    }
  };
  return (
    <div className="mt-10 flex flex-wrap gap-2.5">
      <Button className={buttonClass} onClick={() => handleSignIn("github")}>
        <Image
          className="invert-colors mr-2.5 object-contain"
          src="/icons/github.svg"
          alt="Github Logo"
          width={20}
          height={20}
        />
        <span>Log in with Github</span>
      </Button>
      <Button className={buttonClass} onClick={() => handleSignIn("google")}>
        <Image className="mr-2.5 object-contain" src="/icons/google.svg" alt="Goggle Logo" width={20} height={20} />
        <span>Log in with Google</span>
      </Button>
    </div>
  );
};
export default SocialAuthForm;
