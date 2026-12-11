# MongoDB Atlas Setup (Free - 5 mins)

## Step 1 – Create Free Account
Go to: https://cloud.mongodb.com
Click "Try Free" → Sign up

## Step 2 – Create a Cluster
- Click "Build a Database"
- Choose "FREE" (M0 Sandbox)
- Select any region (closest to India = Mumbai/Singapore)
- Click "Create"

## Step 3 – Create Database User
- Username: rabislabel
- Password: (choose something strong, e.g. Rabi@2024)
- Click "Create User"

## Step 4 – Allow All IPs (for development)
- Click "Add My Current IP Address"
- OR type 0.0.0.0/0 to allow all IPs
- Click "Finish and Close"

## Step 5 – Get Connection String
- Click "Connect" on your cluster
- Choose "Connect your application"
- Driver: Node.js
- Copy the connection string — looks like:
  mongodb+srv://rabislabel:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

## Step 6 – Update .env.local
Replace the MONGODB_URI line with your string.
Change <password> to your actual password.
Add the database name "rabislabel" before the ?

Example:
MONGODB_URI="mongodb+srv://rabislabel:Rabi@2024@cluster0.xxxxx.mongodb.net/rabislabel?retryWrites=true&w=majority"

## Step 7 – Restart server and run setup
npm run dev
Then visit: http://localhost:3000/api/setup
