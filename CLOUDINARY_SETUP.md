# Cloudinary Setup Instructions

## 1. Create Cloudinary Account
1. Go to [Cloudinary](https://cloudinary.com)
2. Sign up for a free account
3. Note your **Cloud Name** from the dashboard

## 2. Create Upload Preset
1. Go to Settings → Upload
2. Click "Add upload preset"
3. Set preset name: `autocare_uploads`
4. Set signing mode to "Unsigned"
5. Save the preset

## 3. Update Configuration
In `src/utils/cloudinary.ts`, replace:
```typescript
const CLOUDINARY_CLOUD_NAME = 'your-cloud-name';
```
With your actual cloud name from step 1.

## 4. Features Added
- **Image Upload**: Direct upload to Cloudinary from admin panel
- **Gallery Management**: Add, view, delete images
- **Categories**: Organize images by type (workshop, work, before-after, team, customers)
- **Automatic URLs**: Images get permanent Cloudinary URLs
- **Responsive**: Images automatically optimized for web

## 5. Usage
1. Login to admin panel (`/admin`)
2. Click "Manage Gallery"
3. Enter image title and select category
4. Choose image file and upload
5. Images are stored in Cloudinary and displayed on website

## 6. Free Tier Limits
- 25 GB storage
- 25 GB monthly bandwidth
- 1000 transformations/month

Perfect for a small business website!