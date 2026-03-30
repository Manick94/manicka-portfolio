#!/bin/bash

# Manicka Raja Portfolio - Setup Script
# This script sets up the development environment and installs dependencies

echo "🚀 Setting up Manicka Raja Portfolio..."
echo ""

# Check Node.js version
node_version=$(node -v 2>/dev/null | cut -d'v' -f2 | cut -d'.' -f1)
if [ -z "$node_version" ] || [ "$node_version" -lt 18 ]; then
    echo "❌ Node.js 18+ is required. Please install or upgrade Node.js."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
    echo "🎉 Setup complete! You can now run:"
    echo ""
    echo "   npm start     - Start development server"
    echo "   npm run build - Build for production"
    echo ""
    echo "📚 For deployment instructions, see README.md"
else
    echo ""
    echo "❌ Failed to install dependencies. Please check the error messages above."
    exit 1
fi
