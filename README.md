# 日语互动学习

一个面向中文日语初学者的互动学习网页，覆盖第 1 课至第 24 课，并提供数字、星期、月份与五十音扩展内容。项目使用原生 HTML、CSS 和 JavaScript 构建，无需安装依赖或执行构建。

## 功能

- 第 1 至 24 课课程导航
- 核心句型、基础会话和应用课文分组学习
- 日文、假名、罗马字与中文释义对照
- 句子及词汇原声朗读
- 单词读音、释义和补充说明
- 句型结构、语法重点与固定搭配解析
- 翻译显示开关
- “洗脑模式”连续播放五遍
- 每句朗读次数统计
- 单词个人笔记，自动保存在浏览器本地
- 数字、星期、月份及五十音专项内容
- 响应式桌面端与移动端布局
- PWA 配置，可添加到手机主屏幕
- 支持浏览器画中画置顶学习窗口

## 项目结构

```text
.
├── index.html                         # 页面、样式、课程数据与交互逻辑
├── manifest.webmanifest               # PWA 配置
└── assets
    ├── audio
    │   ├── sentences                  # 句子音频
    │   └── words                      # 单词音频
    ├── icons                          # 网站及主屏幕图标
    └── lesson-audio-vocabulary.js     # 补充词汇音频数据
```

## 本地运行

### 直接打开

双击 `index.html` 即可使用主要学习功能。

### 启动本地服务

为了更接近线上环境并正确测试 PWA 等浏览器能力，建议在项目目录启动静态服务器：

```bash
python3 -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

## 获取项目

```bash
git clone https://github.com/DAVID-ux-del/japanese-interactive-lessons.git
cd japanese-interactive-lessons
python3 -m http.server 8000
```

## 使用说明

1. 在左侧课程区选择课程。
2. 选择“核心句型”“基础会话”“应用课文”等章节。
3. 点击句子播放原声；开启“洗脑模式”可连续播放五遍。
4. 点击句子中的词语，在详情面板查看读音、罗马字和释义。
5. 点击句子右侧的圆形数字，累计朗读次数。
6. 在词语详情中填写个人笔记，计数和备注都会保存在当前浏览器。
7. 在移动设备上可通过浏览器菜单将网页添加到主屏幕。

## 内容维护

当前项目采用单文件应用结构，主要课程数据和交互逻辑都在 `index.html` 中：

- `words`：词汇、读音、罗马字、释义和备注
- `lesson1Sentences` 至 `lesson24Sentences`：各课句子
- `lessons`：课程标题、章节说明及课程顺序
- `assets/audio/words`：词汇音频
- `assets/audio/sentences`：句子音频

新增或替换音频时，应同步检查代码中的音频路径和缓存版本参数。

## 技术说明

- 原生 HTML5、CSS3、JavaScript
- 无框架、无包管理器、无构建流程
- 学习计数和单词笔记使用 `localStorage` 保存
- PWA 元数据由 `manifest.webmanifest` 提供
- 画中画置顶窗口依赖浏览器的 Document Picture-in-Picture 支持

## 浏览器支持

建议使用最新版 Chrome、Edge 或 Safari。不同浏览器对 PWA、自动播放和画中画窗口的支持存在差异；若音频未自动播放，请先点击页面后重试。

## 仓库

https://github.com/DAVID-ux-del/japanese-interactive-lessons
