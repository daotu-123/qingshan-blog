# 学习中枢安装指南

学习中枢把今天要做的事、到期的复习和番茄钟放在同一个页面。电脑运行本地服务，浏览器打开学习界面。在 Windows 上先用一个空白笔记目录试跑，不需要手机或已有的 Obsidian 库。

**[下载已验证版本的源码 ZIP](https://github.com/daotu-123/learning-hub/archive/a3693dcfedf131d74bb19ca4cdfa59231d1d2270.zip)**　[查看 GitHub 仓库](https://github.com/daotu-123/learning-hub)

下图是用空白目录启动后的概览。首次打开时，任务、复习和专注时长都从零开始。

![学习中枢概览，包含今日任务、待复习数量和最近七天的专注记录](/assets/images/learning-hub-overview.png)

## 1. 解压并安装依赖

这是源码版。以下步骤在 Windows 和 Python 3.14 上验证过，源码版本为 [a3693dc](https://github.com/daotu-123/learning-hub/tree/a3693dcfedf131d74bb19ca4cdfa59231d1d2270)。电脑上没有 Python 时，先从 [Python 官网](https://www.python.org/downloads/windows/) 安装。

解压 ZIP，进入里面的 **`server` 文件夹**。看到 `main.py` 和 `requirements.txt` 后，在文件资源管理器地址栏输入 `powershell` 并回车。逐行运行下面的命令，等上一行完成再继续。

```powershell
python --version
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## 2. 准备独立的试用目录

在同一个 PowerShell 窗口执行下方命令。程序只监听本机，账号、专注记录和试用笔记都放在当前 Windows 用户的 `LearningHub-Trial` 目录下。

```powershell
$trial = Join-Path $HOME "LearningHub-Trial"
$env:HUB_DATA_DIR = Join-Path $trial "data"
$env:HUB_VAULT = Join-Path $trial "notes"
$env:HUB_FAVORITES = $env:HUB_VAULT
$env:HUB_HERMES_DIR = Join-Path $trial "hermes"
$env:HUB_DEEPTUTOR_DIR = Join-Path $trial "tutor"
$env:HUB_HOMEWORK_WEAK = Join-Path $env:HUB_VAULT "weak.md"
$env:HUB_NO_LOCAL_PATHS = "1"
$env:HUB_LOCAL_ONLY = "1"
$env:HUB_HOST = "127.0.0.1"
$env:HUB_PORT = "18637"
$env:HUB_NO_BROWSER = "1"
New-Item -ItemType Directory -Force -Path $env:HUB_VAULT
```

## 3. 创建本地账号

首次使用时执行一次。确认终端显示的目标目录以 `LearningHub-Trial\data` 结尾。默认用户名是 `owner`，按提示输入两遍自己设置的口令，至少 12 个字符。输入时屏幕不会显示字符。

```powershell
.\.venv\Scripts\python.exe manage.py set-password
```

## 4. 启动并打开概览

```powershell
.\.venv\Scripts\python.exe main.py
```

保留这个窗口，在本机浏览器地址栏输入 **`http://127.0.0.1:18637/app/`**。看到「今日」「复习」「专注」等栏目，就可以试用。如果页面要求登录，使用上一步创建的账号。

- **停止服务**可在终端按 `Ctrl + C`。
- **下次启动**时，从同一个 `server` 文件夹打开 PowerShell，重新执行第 2 步和第 4 步。无需重装依赖或重复创建账号。
- **端口被占用**时，将第 2 步的 `18637` 改为一个空闲端口，启动后同步修改浏览器地址中的端口号。

## 手机端与笔记接入

上述配置只允许这台电脑访问。安卓端需要单独构建和配置连接，步骤见 [项目说明中的手机 App 与连接章节](https://github.com/daotu-123/learning-hub/blob/a3693dcfedf131d74bb19ca4cdfa59231d1d2270/README.md#2-手机-app)。

接入自己的笔记之前，先用副本核对日记格式和任务识别结果。打卡和复习操作会写回笔记，试用时请保留原库备份。
