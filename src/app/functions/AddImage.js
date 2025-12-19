import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
import { uploadImage } from "../Server/Cloudinary";
import { storage } from "../../../lib/firebase";

export const addImage = async (imageFile, businessName) => {
  const UPLOAD_SERVICE = process.env.NEXT_PUBLIC_IMAGE_UPLOAD_SERVICE;
  let imageURL;
  let imagePath;

  if (!businessName || !imageFile) return;

  try {
    if (UPLOAD_SERVICE === "CLOUDINARY") {
      const formData = new FormData();
      formData.append("file", imageFile);
      const result = await uploadImage(
        formData,
        `xifau/businesses/${businessName}/products`
      );

      imageURL = result.secure_url;
      imagePath = result.public_id;
    } else if (UPLOAD_SERVICE === "FIREBASE") {
      const imageRef = ref(
        storage,
        `businesses/${businessName}/products/${imageFile.name}`
      );

      await uploadBytesResumable(imageRef, imageFile);
      imageURL = await getDownloadURL(imageRef);
      imagePath = imageRef.fullPath;
    } else {
      throw new Error("Invalid image upload service configured.");
    }
  } catch (error) {
    throw new Error(error);
  }

  return { imagePath, imageURL };
};
