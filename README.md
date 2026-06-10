# 每日雷姆桌宠

一个 macOS 桌面级 Electron 小应用：打开后显示透明置顶的雷姆桌宠，鼠标悬浮显示今日待办，点击雷姆可编辑待办，点击待办圆点可标记完成。完成事项后雷姆会跳跃并显示开心反馈。

## 运行

```bash
npm install --cache .npm-cache
npm start
```

## 功能

- 透明无边框窗口，置顶显示在桌面上
- 整个桌宠区域可拖动
- 鼠标悬浮显示今日待办事项
- 点击雷姆打开今日待办编辑框
- 点击事项左侧圆点完成任务
- 完成任务后触发开心动画和提示
- 今日待办保存在本机 `localStorage`，按日期自动重置

## 素材

桌宠素材使用 TopPNG 上的 Rem Sticker PNG，页面标注为 Free for personal use。应用使用高清 PNG 抠图后的透明版本，并通过 CSS 做呼吸、漂浮和完成任务后的开心动画：
https://toppng.com/free-image/rem-sticker-re-zero-subaru-ku-PNG-free-PNG-Images_172116

该素材适合个人本地使用；如需发布到应用商店或商用，请替换为拥有明确授权的素材。
