set -e
for p in darwin-x64 darwin-arm64; do
 if [ "$p" = darwin-arm64 ]; then node icons.mjs icon.png --mac; else node icons.mjs X-mac.png --mac; fi
 a="$p/Pocket for X.app"
 if [ ! -d "$a" ]; then mv "$p/Electron.app" "$a"; fi
 r="$a/Contents/Resources"
 f="$a/Contents/Info.plist"
 for k in CFBundleDisplayName CFBundleName; do plutil -replace "$k" -string 'Pocket for X' "$f"; done
 plutil -replace CFBundleIdentifier -string org.pocketforx.desktop "$f"
 plutil -replace CFBundleShortVersionString -string 1.0.0 "$f"
 cp -R app "$r/"
 cp icon.icns "$r/electron.icns"
 codesign --force --deep --sign - "$a"
 codesign --verify --deep --strict "$a"
done
cp -R app win32-x64/resources/
if [ -f win32-x64/electron.exe ]; then mv win32-x64/electron.exe 'win32-x64/Pocket for X.exe'; fi
node icons.mjs X-win.png
