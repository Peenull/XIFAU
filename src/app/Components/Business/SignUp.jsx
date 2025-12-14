"use client";
import React, { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../../../../lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { States } from "../General/Director";
import EnterInput from "../General/EnterInput";
import Link from "next/link";
import getFriendlyAuthError from "@/app/functions/GetFriendlyAuthMessage";
import editOwnerData from "@/app/functions/EditOwnerData";
import SmallLoader from "../General/SmallLoader";

export default function AuthForm() {
  const router = useRouter();
  const { notify } = useContext(States);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailAuth = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      notify("Password must be at least 6 characters long.", false, 5000);
      return;
    }

    const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;
    if (!phoneRegex.test(phoneNumber)) {
      notify("Please enter a valid phone number.", false, 5000);
      return;
    }

    setIsLoading(true);

    try {
      const userInfo = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await notify("Account created successfully!", true, 2000);
      const isOwnerAdded = await editOwnerData(
        { email, phoneNumber, name, businesses: [] },
        "add",
        userInfo.user.uid
      );
      if (isOwnerAdded) {
        router.push("/dashboard");
      } else {
        throw new Error("Failed to add owner data.");
      }
    } catch (error) {
      const friendlyMessage = getFriendlyAuthError(error.code);
      notify(friendlyMessage || error.message, false, 5000);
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
        <h1 className="text-3xl font-bold mb-4 text-foreground">
          Create an Account
        </h1>
        <form
          onSubmit={handleEmailAuth}
          className="flex flex-col items-center justify-center w-full space-y-4"
        >
          <EnterInput
            required={true}
            placeHolder={"Full Name"}
            label="Name:"
            value={name}
            setValue={setName}
            type="name"
            autoComplete="name"
            id="name"
            maxLength={25}
            minLength={5}
          />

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
            placeHolder={"Phone / Whatsapp"}
            label="Phone Number:"
            value={phoneNumber}
            setValue={setPhoneNumber}
            type="phone"
            autoComplete="phone"
            id="phone"
          />

          <EnterInput
            required={true}
            placeHolder={"Password"}
            label="Password:"
            value={password}
            setValue={setPassword}
            type="password"
            min={6}
            autoComplete={"new-password"}
            id="password"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-6 text-center font-bold text-lg text-white shadow-lg bg-blue-600 rounded-full disabled:opacity-75"
          >
            {isLoading ? <SmallLoader /> : "Join Now"}
          </button>
        </form>

        <p className="text-xs text-center text-foreground mt-6">
          <>
            Already have an account?{" "}
            <Link
              href="/signin"
              className="underline text-primary hover:text-primary-dark ml-1"
            >
              Sign In
            </Link>
          </>
        </p>
      </div>
    </div>
  );
}
