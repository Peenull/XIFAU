"use client";
import React, { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import { auth, storage } from "../../../../lib/firebase";
import { serverTimestamp } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { States } from "../General/Director";
import EnterInput from "../General/EnterInput";
import { uploadImage } from "../../Server/Cloudinary";
import PageLoading from "../Notification/PageLoading";
import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import ImageUploader from "../General/ImageUploader";
import editBusinessData from "../../functions/EditBusinessData";
import editOwnerData from "../../functions/EditOwnerData";
import { UnProfWord } from "../../functions/UnProfWord";
import SmallLoader from "@/app/Components/General/SmallLoader";

export default function NewBusinesses({
  setIsCreatingBusiness,
  currentBusinesses,
}) {
  const router = useRouter();
  const { notify } = useContext(States);
  const [user, loading] = useAuthState(auth);

  const [businessName, setBusinessName] = useState("");
  const [businessNumber, setBusinessNumber] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [logoFile, setLogoFile] = useState(null);
  const [businessMotto, setBusinessMotto] = useState("");

  const handleCreateBusiness = async (e) => {
    e.preventDefault();

    if (!user) {
      notify("Create an account to have a business.", false, 3000);
      router.push("/join");
      setIsLoading(true);
      return;
    }
    if (!logoFile) {
      notify("Please put a Business Logo", false, 2000);
      return;
    }
    let logoURL = null;
    let logoPath = "";
    const UPLOAD_SERVICE = process.env.NEXT_PUBLIC_IMAGE_UPLOAD_SERVICE;

    let businessRouteName = UnProfWord(businessName);

    setIsLoading(true);
    try {
      if (logoFile) {
        if (UPLOAD_SERVICE === "CLOUDINARY") {
          const formData = new FormData();
          formData.append("file", logoFile);
          const result = await uploadImage(
            formData,
            `xifau/businesses/${businessRouteName}/logo`
          );
          logoURL = result.secure_url;
          logoPath = result.public_id;
        } else if (UPLOAD_SERVICE === "FIREBASE") {
          const imageRef = ref(storage, `businesses/${businessRouteName}/logo`);

          await uploadBytesResumable(imageRef, logoFile);
          logoURL = await getDownloadURL(imageRef);
          logoPath = imageRef.fullPath;
        } else {
          throw new Error("Invalid image upload service configured.");
        }
      }

      const businessData = {
        ownerId: user.uid,
        email: user.email,
        businessName: businessRouteName,
        businessNumber,
        description,
        logoURL,
        logoPath,
        createdAt: serverTimestamp(),
        categories: [],
        businessMotto,
      };

      const isBusinessAdded = await editBusinessData(
        businessData,
        "add",
        businessRouteName
      );

      const isOwnerUpdated = await editOwnerData(
        { businesses: [businessRouteName, ...currentBusinesses] },
        "update",
        user.uid
      );

      if (isBusinessAdded && isOwnerUpdated) {
        notify("Business  created successfully!", true, 3000);
        router.push(`/dashboard/${businessRouteName}`);
      }
    } catch (error) {
      notify("Error creating Business: " + error.message, false, 3000);
      console.error("Profile Creation Error:", error);
      setIsLoading(false);
    }
  };

  if (loading) {
    return <PageLoading message={"Checking account!"} />;
  }

  if (!user) {
    router.push("/join");
    notify("You must be logged in to create a Business.", false, 3000);
    return null;
  }

  return (
    <div>
      <div className=" w-full h-full flex flex-col items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center justify-center md:border border-light dark:border-dark rounded-xl w-full p-1 sm:p-8 bg-light dark:bg-dark shadow-xl">
          <h1 className="text-3xl font-bold mb-4 text-center">
            Create Business
          </h1>
          <p className="text-secondary dark:text-gray-400 mb-6 text-center">
            This information will be visible to your customers.
          </p>
          <form
            onSubmit={handleCreateBusiness}
            className="flex flex-col w-full space-y-4"
          >
            <ImageUploader
              caption={"Business Logo"}
              onFileSelected={setLogoFile}
            />

            <EnterInput
              required={true}
              placeHolder={"Business Name"}
              label="Business Name"
              value={businessName}
              setValue={setBusinessName}
            />

            <EnterInput
              required={true}
              placeHolder={"Motto eg: Quality First"}
              label="Business Motto"
              value={businessMotto}
              setValue={setBusinessMotto}
              maxLength={30}
            />

            <EnterInput
              required={true}
              placeHolder={"Phone / Whatsapp"}
              label="Business Number:"
              value={businessNumber}
              setValue={setBusinessNumber}
              type="phone"
              autoComplete="phone"
              id="phone"
            />

            <div className="w-full">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-secondary dark:text-gray-300 mb-1"
              >
                Business Description
                <span className="text-danger ml-1 text-red-600">*</span>
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what your business does..."
                className="w-full p-3 bg-background border border-light dark:border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition resize-none"
                rows={4}
                required
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-6 text-center font-bold text-lg text-white bg-primary rounded-full bg-indigo-600 hover:bg-indigo-500 cursor-pointer transition-colors duration-200 shadow-lg disabled:bg-blue-400"
            >
              {isLoading ? <SmallLoader /> : "Create"}
            </button>
            <button
              onClick={() => setIsCreatingBusiness(false)}
              disabled={isLoading}
              type="submit"
              className={`w-full py-3 px-6 text-center font-bold text-lg text-white bg-primary rounded-full disabled:bg-red-400 cursor-pointer transition-colors duration-200 shadow-lg bg-red-600 disabled:hover:bg-red-700 `}
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
