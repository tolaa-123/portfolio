@echo off
echo 🚀 Deploying Portfolio to GitHub...

REM Initialize git if not already
if not exist ".git" (
  echo Initializing git repository...
  git init
)

REM Add remote
git remote remove origin 2>nul
git remote add origin https://github.com/tolaa-123/portfolio.git

REM Add all files
echo Adding files...
git add .

REM Commit
echo Committing changes...
git commit -m "Portfolio 100% ready for deployment - All features functional"

REM Push to GitHub
echo Pushing to GitHub...
git branch -M main
git push -u origin main --force

echo ✅ Deployment complete!
echo 🌐 Now go to Vercel and deploy: https://vercel.com
pause
