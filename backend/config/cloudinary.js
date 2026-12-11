const cloudinary = require("cloudinary").v2;

const cloudName =
  process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
});

const cloudinaryConfigured =
  Boolean(cloudName) &&
  cloudName !== "your_cloudinary_cloud_name" &&
  Boolean(apiKey) &&
  apiKey !== "your_cloudinary_api_key" &&
  Boolean(apiSecret) &&
  apiSecret !== "your_cloudinary_api_secret";

async function uploadImage(file, folder = "rabis-label") {
  if (!cloudinaryConfigured) {
    return { url: file, publicId: "" };
  }
  const result = await cloudinary.uploader.upload(file, {
    folder,
    transformation: [{ quality: "auto", fetch_format: "auto" }],
  });
  return { url: result.secure_url, publicId: result.public_id };
}

async function uploadVideo(file, folder = "rabis-label/videos") {
  if (!cloudinaryConfigured) {
    return { url: file, publicId: "" };
  }
  const result = await cloudinary.uploader.upload(file, {
    folder,
    resource_type: "video",
  });
  return { url: result.secure_url, publicId: result.public_id };
}

async function deleteResource(publicId, resourceType = "image") {
  if (!cloudinaryConfigured || !publicId) return;
  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
}

module.exports = { uploadImage, uploadVideo, deleteResource };
