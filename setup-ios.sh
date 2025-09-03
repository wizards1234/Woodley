#!/bin/bash

echo "🐕 Setting up Woodley Tracker for iOS..."
echo ""

# Check if Xcode is installed
if ! command -v xcodebuild &> /dev/null; then
    echo "❌ Xcode is not installed. Please install Xcode from the Mac App Store first."
    echo "   Search for 'Xcode' in the App Store and install it."
    exit 1
fi

echo "✅ Xcode is installed"

# Check if we need to switch from Command Line Tools to Xcode
CURRENT_PATH=$(xcode-select --print-path)
if [[ "$CURRENT_PATH" == *"CommandLineTools"* ]]; then
    echo "🔄 Switching from Command Line Tools to Xcode..."
    sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
    echo "✅ Switched to Xcode"
else
    echo "✅ Already using Xcode"
fi

# Install iOS Simulator (if not already installed)
echo "📱 Checking iOS Simulator..."
xcrun simctl list devices | grep -q "iPhone" && echo "✅ iOS Simulator is available" || echo "⚠️  iOS Simulator may need to be installed"

# Install CocoaPods dependencies
echo "📦 Installing iOS dependencies..."
cd ios && pod install && cd ..
echo "✅ iOS dependencies installed"

echo ""
echo "🎉 Setup complete! You can now run:"
echo "   npx react-native run-ios"
echo ""
echo "🐕 Your Woodley Tracker app is ready to go!"
