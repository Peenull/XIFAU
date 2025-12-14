"use client";
import React, { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../../../../lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { States } from "../General/Director";
import EnterInput from "../General/EnterInput";
import Link from "next/link";
import getFriendlyAuthError from "@/app/functions/GetFriendlyAuthMessage";

export default function AuthForm() {
  const router = useRouter();
  const { notify } = useContext(States);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      notify("Signed in successfully!", true, 3000);
      router.push(`/dashboard`);
    } catch (error) {
      const friendlyMessage = getFriendlyAuthError(error.code);
      notify(friendlyMessage, false, 5000);
      console.error("Email Auth Error:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 transition-colors duration-300 w-full">
      <Link href="/">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-8 cursor-pointer">
          XIFAU
        </h1>
      </Link>
      <div className="flex flex-col items-center justify-center shadow-2xl rounded-xl w-full max-w-[450px] border border-neutral-700 p-4">
        <h1 className="text-3xl font-bold mb-4 text-foreground">Sign In</h1>
        <form
          onSubmit={handleEmailAuth}
          className="flex flex-col items-center justify-center w-full space-y-4"
        >
          <EnterInput
            required={true}
            placeHolder={"Email Address"}
            label="Email:"
            value={email}
            setValue={setEmail}
            type="email"
            autoComplete="email"
            id="email"
          />
          <EnterInput
            required={true}
            placeHolder={"Password"}
            label="Password:"
            value={password}
            setValue={setPassword}
            type="password"
            min={6}
            autoComplete={"current-password"}
            id="password"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-6 text-center font-bold text-lg text-white shadow-lg bg-blue-600 rounded-full disabled:opacity-75"
          >
            Sign In
          </button>
        </form>

        <p className="text-xs text-center text-foreground mt-6">
          Don`t have an account?
          <Link
            href="/join"
            className="underline text-primary hover:text-primary-dark ml-1"
          >
            Join Now
          </Link>
        </p>
      </div>
    </div>
  );
}
