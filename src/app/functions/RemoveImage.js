import { deleteObject } from "firebase/storage";
import { deleteImage } from "../Server/Cloudinary";
import { ref } from "firebase/storage";
import { storage } from "../../../lib/firebase";

export const removeImage = async (imagePath) => {
  if (!imagePath) throw Error("No Image Path.");
  else {
    const UPLOAD_SERVICE = process.env.NEXT_PUBLIC_IMAGE_UPLOAD_SERVICE;
    if (UPLOAD_SERVICE === "FIREBASE") {
      const imageRef = ref(storage, imagePath);
      await deleteObject(imageRef);
    } else if (UPLOAD_SERVICE === "CLOUDINARY") {
      await deleteImage(imagePath);
    }
  }
};
