# 每日雷姆桌宠

一个 macOS 桌面级 Electron 小应用。打开后会在桌面上显示一个透明、置顶、可拖动的雷姆桌宠；鼠标悬浮时显示今日待办，点击雷姆可以编辑待办，完成事项后雷姆会开心跳动。

## 功能

- 透明无边框桌面窗口，默认置顶显示
- 雷姆桌宠可拖动，轻点可打开待办编辑框
- 鼠标悬浮显示今日待办事项
- 支持添加、删除、完成、清除已完成待办
- 点击待办左侧圆点即可标记完成
- 完成任务后触发开心动画和提示
- 今日待办保存在本机 `localStorage`
- 待办按日期自动重置，适合每日计划使用

## 预览行为

- 悬浮雷姆：显示今日待办面板
- 点击雷姆：打开待办设置弹窗
- 拖动雷姆：移动桌宠窗口位置
- 点击待办圆点：完成或取消完成该事项
- 点击右上附近的 `x`：退出应用

## 环境要求

- macOS
- Node.js
- npm

当前项目使用：

- Electron `40.10.2`
- Electron Packager

## 安装依赖

```bash
npm install --cache .npm-cache
```

项目使用 `.npm-cache` 作为本地 npm 缓存，避免依赖安装时污染或受全局 npm 缓存影响。

## 开发运行

```bash
npm start
```

## 打包 macOS 应用

```bash
npm run package:mac
```

打包完成后，应用会生成在：

```text
dist/每日雷姆桌宠-darwin-arm64/每日雷姆桌宠.app
```

如果 macOS 第一次阻止打开未签名应用，可以右键点击 `.app`，选择“打开”。

## 项目结构

```text
.
├── assets/
│   └── rem-toppng-cute-cutout.png
├── index.html
├── main.js
├── package.json
├── preload.js
├── renderer.js
├── styles.css
└── README.md
```

## 主要文件说明

- `main.js`：Electron 主进程，负责创建透明置顶窗口、窗口移动和退出
- `preload.js`：暴露安全的窗口控制接口给前端
- `renderer.js`：待办数据、拖动逻辑、完成动画和本地存储
- `styles.css`：桌宠、悬浮面板、弹窗和动画样式
- `assets/rem-toppng-cute-cutout.png`：雷姆桌宠素材

## 素材说明

桌宠素材来自 TopPNG：

https://toppng.com/free-image/rem-sticker-re-zero-subaru-ku-PNG-free-PNG-Images_172116

页面标注为 `Free for personal use`。项目中使用的是经过透明背景处理后的 PNG，并通过 CSS 实现呼吸、漂浮和完成任务后的开心动画。

如果要发布到应用商店、商用或公开分发，请替换为拥有明确授权的素材。

## 注意事项

- 当前应用主要面向 macOS arm64 打包
- 当前 `.app` 未做代码签名和 notarization
- 待办数据保存在本机浏览器存储中，卸载或清理应用数据可能会丢失
- 如果需要同步、多日计划、菜单栏入口或开机自启动，可以在后续版本中扩展

## GitHub

仓库远端：

```text
https://github.com/rmxob/desktop-pet.git
```

如果 HTTPS 推送提示无法读取用户名，需要先完成 GitHub 认证：

```bash
gh auth login
```

或改用 SSH：

```bash
git remote set-url origin git@github.com:rmxob/desktop-pet.git
git push -u origin main
```
