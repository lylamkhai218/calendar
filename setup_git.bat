@echo off
echo Initializing Git repository...
git init

echo Adding files...
git add .

echo Committing changes...
git commit -m "Initial commit: Calendar App with Hover Guidelines"

echo Adding remote origin...
REM NOTE: If this remote already exists, the next line might fail, which is fine.
git remote add origin https://github.com/lylamkhai218/calendar-timesheet-app.git

echo Renaming branch to main...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

echo Done!
pause
