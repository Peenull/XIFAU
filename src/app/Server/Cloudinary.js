"use server";

import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary (safe here because it's server-side only)
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Uploads an image file to Cloudinary and returns its secure URL + public_id.
 * @param {FormData} formData - Must contain the file under key 'file'.
 * @param {string} folder - Optional folder path in Cloudinary.
 */
export async function uploadImage(formData, folder = "") {
  const file = formData.get("file");
  if (!file) throw new Error("No file provided.");

  // Validate file type
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image uploads are allowed.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  try {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder,
            resource_type: "image",
            transformation: [
              { quality: "auto", fetch_format: "auto" }, // optimize automatically
            ],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    return { secure_url: result.secure_url, public_id: result.public_id };
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw new Error(`Failed to upload image: ${error.message}`);
  }
}

/**
 * Deletes an image from Cloudinary by its public_id.
 * @param {string} publicId - The Cloudinary public_id of the asset.
 */
export async function deleteImage(publicId) {
  if (!publicId) throw new Error("No public_id provided.");

  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
    });

    if (result.result !== "ok") {
      throw new Error(`Deletion failed: ${result.result}`);
    }

    return result;
  } catch (error) {
    console.error("Cloudinary deletion error:", error);
    throw new Error(`Failed to delete image: ${error.message}`);
  }
}
