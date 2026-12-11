# Cloudinary Setup (Free - 3 mins)
# THIS IS REQUIRED to store images properly

## Why you need this:
MongoDB has a 16MB document size limit.
Images stored as base64 hit this limit and get lost.
Cloudinary stores images safely in the cloud for free.

## Step 1 – Create Free Account
Go to: https://cloudinary.com
Click "Sign Up For Free"

## Step 2 – Get Your Credentials
After signing up, go to your Dashboard.
You will see:
  - Cloud Name
  - API Key  
  - API Secret

## Step 3 – Update .env.local
Replace these 3 lines with your real values:

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name_here"
CLOUDINARY_API_KEY="your_api_key_here"
CLOUDINARY_API_SECRET="your_api_secret_here"

## Step 4 – Restart server
Press Ctrl+C to stop, then: npm run dev

## That's it! 
Images will now be stored safely in Cloudinary cloud.
Free plan gives you 25GB storage — more than enough!
