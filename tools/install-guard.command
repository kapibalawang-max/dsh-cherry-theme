#!/bin/zsh
# 双击运行：把「右栏修复看门程序」注册成开机常驻。
# 之所以做成双击脚本，是因为从应用内部（沙箱）调 launchctl 会被系统拒绝，
# 而在终端里执行没有这个限制。
set -e
PLIST="$HOME/Library/LaunchAgents/com.capy.cherry-guard.plist"
NODE="/usr/local/bin/node"
GUARD="$(cd "$(dirname "$0")" && pwd)/guard.mjs"

if [ ! -x "$NODE" ]; then
  echo "没找到 node：$NODE"
  exit 1
fi
if [ ! -f "$GUARD" ]; then
  echo "没找到守护脚本：$GUARD"
  exit 1
fi
if [ ! -f "$PLIST" ]; then
  cat > "$PLIST" <<PLIST_EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>com.capy.cherry-guard</string>
  <key>ProgramArguments</key>
  <array>
    <string>$NODE</string>
    <string>$GUARD</string>
  </array>
  <key>WorkingDirectory</key><string>$(dirname "$GUARD")/..</string>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>StandardOutPath</key><string>/tmp/cherry-guard.out</string>
  <key>StandardErrorPath</key><string>/tmp/cherry-guard.err</string>
</dict>
</plist>
PLIST_EOF
fi

launchctl bootout gui/$(id -u) "$PLIST" 2>/dev/null || true
launchctl bootstrap gui/$(id -u) "$PLIST"
launchctl enable gui/$(id -u)/com.capy.cherry-guard 2>/dev/null || true
echo "已设置：右栏修复看门程序会随登录自动运行。"
