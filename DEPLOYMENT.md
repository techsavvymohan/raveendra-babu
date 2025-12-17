# Deployment to GitHub Pages

This guide explains how to deploy the Raveendra Babu Mathematics website to GitHub Pages.

## Prerequisites

1. A GitHub account
2. Git installed on your computer
3. The website files ready (already in this repository)

## Deployment Steps

### 1. Create a GitHub Repository

1. Go to [GitHub](https://github.com) and log in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Name your repository (e.g., `raveendra-babu-mathematics`)
4. Make sure to set it as **Public**
5. Do **NOT** initialize with a README
6. Click "Create repository"

### 2. Prepare Your Local Files

The website files are already organized properly for GitHub Pages deployment. No additional changes are needed to the file structure.

### 3. Deploy Using Git

Open a terminal/command prompt in the project folder and run these commands:

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit the files
git commit -m "Initial commit - Raveendra Babu Mathematics Website"

# Add GitHub as remote origin (replace 'yourusername' with your GitHub username)
git remote add origin https://github.com/yourusername/raveendra-babu-mathematics.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on the "Settings" tab
3. Scroll down to the "Pages" section in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Select "main" branch and "/ (root)" folder
6. Click "Save"
7. Wait a few minutes for GitHub to build and deploy your site

### 5. Access Your Website

After deployment, your website will be available at:
`https://yourusername.github.io/raveendra-babu-mathematics/`

## Alternative: Deploy Using GitHub Desktop

If you prefer a GUI tool:

1. Download and install [GitHub Desktop](https://desktop.github.com/)
2. Clone your repository or add the local repository
3. Commit and push your changes
4. Follow steps 4-5 above to enable GitHub Pages

## Updating Your Website

To update your website after making changes:

1. Make your changes to the files
2. Commit the changes:
   ```bash
   git add .
   git commit -m "Description of changes"
   ```
3. Push to GitHub:
   ```bash
   git push origin main
   ```

GitHub Pages will automatically rebuild and deploy your site within a few minutes.

## Troubleshooting

- If your site isn't appearing, check that you've enabled GitHub Pages in the repository settings
- Ensure your repository is Public, not Private
- Make sure your `index.html` file is in the root directory
- Check the "Actions" tab in your repository for any build errors

## Custom Domain (Optional)

If you want to use a custom domain:

1. In your repository Settings → Pages
2. Under "Custom domain", enter your domain name
3. Follow GitHub's instructions to configure DNS settings with your domain provider

Your website will be live shortly after completing these steps!