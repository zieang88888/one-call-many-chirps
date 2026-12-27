# 一呼百啾 · Chirp Coast

**V1.0 离线试玩版 · 部分源码公开**

电线上挤着 18 只小鸟。想用 5 声哨子把它们全送走，第一声你会点谁？

点一只小鸟，它和上下左右直线上的同色伙伴一起飞走。空位可以穿过，遇到异色就停。其他小鸟留在原位。先按住看预览，拿不准就滑开再松手。

## 下载试玩

| 设备 | 文件 | 方法 |
|---|---|---|
| 手机端（Android 10 及以上） | [ChirpCoast-Android-v1.0.apk](https://github.com/zieang88888/one-call-many-chirps/releases/download/v1.0/ChirpCoast-Android-v1.0.apk) | 下载后安装。使用测试签名，需要较新的 Android 系统 WebView。 |
| 电脑端（Windows 10 或 11 x64） | [ChirpCoast-Windows-x64-v1.0.exe](https://github.com/zieang88888/one-call-many-chirps/releases/download/v1.0/ChirpCoast-Windows-x64-v1.0.exe) | 下载单文件后双击运行。需 .NET Framework 4.6.2 或更高版本及 WebView2 运行时，未做商业签名。 |

两端运行环境均需支持 WebAssembly。游戏可离线玩，不用注册。进度保存在本机，无法跨设备自动同步。

## 把题目交给朋友

- 打开「好友挑战」，输入六位题码 **000001**，点「开玩」即是第一关。点关卡名可在 60 道常规题中选题。
- 电脑上把鼠标移到小鸟上看预览，按 Z 撤回、H 查看提示。超过目标也能继续玩。
- 自己摆出一道题后，点「试玩并出题」，再生成题卡。自制题的七位码记录了 15 个格子。比如 **7SB0YVJ**，中间是数字零。朋友需要同版本游戏，不需要你的存档。
- 每日挑战依据设备日期变化。同一时间不同地区日期可能不同，想确保题面相同就直接分享题码。

## 公开内容

[棋盘计算示例](example/board.cjs) 节选了两个用于统计和定位小鸟的函数，附一个独立的第一关算例。开发者可用 Node.js 在仓库根目录执行以下命令。试玩不需要 Node.js。

~~~sh
node example/board.cjs
~~~

GitHub 自动生成的 Source code 压缩包只包含本说明与示例。游戏本体在 [Releases](https://github.com/zieang88888/one-call-many-chirps/releases/tag/v1.0)。运行文件包含前端运行脚本、编译模块、内置题目和素材。完整开发工程、题库生成工具、原始美术工程与签名材料未公开。
