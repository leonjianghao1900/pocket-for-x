# Pocket for X

非官方 Electron 桌面客户端，在独立窄窗口中打开 https://x.com 。登录状态保存在本地，外部链接经确认后由系统浏览器打开。应用依赖 X 网页服务，界面和可用功能由 X 决定。

![从左到右为 Apple Silicon、Intel Mac 和 Windows 图标](compare.png)

## 下载与使用

在 Releases 中选择对应的压缩包。Mac 版解压后将 Pocket for X.app 拖入应用程序，Windows 版完整解压后运行 Pocket for X.exe。

| 平台 | 文件名后缀 | 图标 |
|---|---|---|
| macOS 13+ Apple Silicon | darwin-arm64 | X |
| macOS 13+ Intel | darwin-x64 | X for mac |
| Windows x64 | win32-x64 | X for win |

Mac 版仅有本地临时签名，未经 Apple 公证。Windows 版没有发行者签名。仅在 Intel Mac 验证过公开登录页，未测试账号登录和其他平台。

使用 Command（Windows 为 Ctrl）加数字 1 至 6 依次打开首页、探索、通知、私信、书签和发帖。加 Shift + M 恢复窄窗口。

## 从源码构建

在 macOS 上安装 Xcode 命令行工具、Node.js 22 或 24 和 npm。在干净的仓库根目录执行 `bash package-release.sh`。脚本下载 Electron 45.8.2，按 sums 校验 SHA-256，生成图标并将三个压缩包写入 dist。再次构建前请移走已解压的 darwin-arm64、darwin-x64 和 win32-x64 目录，或使用新的工作副本。

入口为 app/main.js。图标使用 icon.png、X-mac.png 和 X-win.png。draw.m 和 concept.m 是可选的 macOS 图标绘制源码。
