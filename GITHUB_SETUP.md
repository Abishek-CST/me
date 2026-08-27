# How to Push Your Project to GitHub

Your project is ready to be pushed to GitHub! Follow these steps:

## Step 1: Create a GitHub Account (if you don't have one)
- Go to https://github.com
- Click "Sign up"
- Follow the registration process

## Step 2: Create a New Repository on GitHub

1. Log into GitHub
2. Click the **+** icon in the top-right corner
3. Select **New repository**
4. Fill in the details:
   - **Repository name**: `love-letter-website` (or your preferred name)
   - **Description**: "A beautiful interactive love letter website"
   - **Visibility**: Choose "Public" (anyone can see) or "Private" (only you can see)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **Create repository**

## Step 3: Copy the Repository URL

After creating the repository, GitHub will show you setup instructions. You need the HTTPS or SSH URL.

Example: `https://github.com/username/love-letter-website.git`

## Step 4: Push Your Code to GitHub

Open PowerShell/Terminal in your project folder and run:

### Option A: HTTPS (Easiest for beginners)

```powershell
cd "c:\Users\HP\Desktop\New folder (7)"

# Add the remote repository
git remote add origin https://github.com/YOUR-USERNAME/love-letter-website.git

# Rename branch to main (GitHub default)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

When prompted for credentials:
- **Username**: Your GitHub username
- **Password**: Your GitHub personal access token (NOT your password)

### Getting a Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token (classic)"
3. Give it a name: "love-letter-website"
4. Select scopes: `repo` (full control of private repositories)
5. Click "Generate token"
6. **Copy the token** (you'll only see it once!)
7. Use this token as your password when pushing

### Option B: SSH (More secure, requires setup)

If you already have SSH keys set up:

```powershell
git remote add origin git@github.com:YOUR-USERNAME/love-letter-website.git
git branch -M main
git push -u origin main
```

## Step 5: Verify the Push

1. Go to your GitHub repository: `https://github.com/YOUR-USERNAME/love-letter-website`
2. You should see all your files:
   - index.html
   - style.css
   - script.js
   - README.md
   - .gitignore
   - All audio files (*.mp3)
   - All image files (*.jpeg)

## Step 6: Enable GitHub Pages (Optional - Deploy for Free)

To make your website live on the internet:

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - Source: Select "Deploy from a branch"
   - Branch: Select "main" and "/" (root)
   - Click "Save"
4. Wait a minute, then refresh
5. Your site will be live at: `https://YOUR-USERNAME.github.io/love-letter-website/`

## Common Commands After Setup

### Push new changes
```powershell
git add .
git commit -m "Description of changes"
git push
```

### Check status
```powershell
git status
```

### View commit history
```powershell
git log
```

### Update from remote
```powershell
git pull
```

## Troubleshooting

### Error: "fatal: remote origin already exists"
```powershell
git remote remove origin
# Then try adding again
```

### Error: "Permission denied (publickey)"
- You need to set up SSH keys, OR
- Use HTTPS with personal access token instead

### Error: "LF will be replaced by CRLF"
- This is just a warning, not an error
- Your files will work fine

### Can't push - need credentials
```powershell
# Store credentials for future pushes
git config --global credential.helper wincred
# Or use SSH keys for permanent solution
```

## What Gets Uploaded

✅ All HTML, CSS, JavaScript files
✅ All images (*.jpeg)
✅ All audio files (*.mp3)
✅ README.md documentation
✅ .gitignore file

❌ .git folder (automatically excluded)
❌ .vscode folder (in .gitignore)

## Security Note

- **Never** commit passwords, API keys, or tokens to public repositories
- Keep your personal access token private
- If you accidentally commit sensitive data, use `git-filter-branch` or GitHub's secret scanning

## Next Steps

Once your code is on GitHub:

1. **Deploy with GitHub Pages** for free hosting
2. **Share the link** with anyone you want
3. **Keep updating** by committing and pushing changes
4. **Create backups** by cloning to another computer

## Example Complete Workflow

```powershell
# 1. Navigate to project
cd "c:\Users\HP\Desktop\New folder (7)"

# 2. Check status
git status

# 3. Add all files
git add .

# 4. Commit with message
git commit -m "Update audio and mobile responsiveness"

# 5. Push to GitHub
git push

# 6. Verify on GitHub website
# Go to: https://github.com/YOUR-USERNAME/love-letter-website
```

## Getting Help

- GitHub Docs: https://docs.github.com/
- Git Docs: https://git-scm.com/doc
- GitHub Community: https://github.community/

---

**Your project is ready! 🚀**

All files have been committed locally. Now just follow the steps above to push to GitHub!
