@echo off
REM Manicka Raja Portfolio - Setup Script for Windows

echo 🚀 Setting up Manicka Raja Portfolio...
echo.

REM Check Node.js
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/
    exit /b 1
)

for /f "tokens=1" %%a in ('node -v') do set node_version=%%a
echo ✅ Node.js version: %node_version%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
npm install

if %errorlevel% == 0 (
    echo.
    echo ✅ Dependencies installed successfully!
    echo.
    echo 🎉 Setup complete! You can now run:
    echo.
    echo    npm start     - Start development server
    echo    npm run build - Build for production
    echo.
    echo 📚 For deployment instructions, see README.md
) else (
    echo.
    echo ❌ Failed to install dependencies.
)

pause
