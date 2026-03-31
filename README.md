# AI短视频一键生产发布平台

整合 MoneyPrinterTurbo + social-auto-upload，一键完成视频生成和多平台发布。

## 功能
- 5种视频生成方式：拼素材 / 可灵 / 即梦 / Wan2.1 / Runway
- AI文案生成（DeepSeek / OpenAI / 通义千问）
- 自动配音（Edge TTS）
- 自动字幕（faster-whisper）
- 一键发布：抖音 / B站 / 小红书 / 快手 / TikTok / YouTube

## 快速开始

### 1. 克隆发布依赖
```bash
git clone https://github.com/dreammis/social-auto-upload backend/vendor/social-auto-upload
```

### 2. 安装Python依赖
```bash
pip install -r requirements.txt
python -m playwright install chromium
```

### 3. 配置API Key
复制并编辑 config.json：
```json
{
  "llm_api_key": "你的DeepSeek或OpenAI API Key",
  "llm_base_url": "https://api.deepseek.com",
  "llm_model": "deepseek-chat",
  "pexels_api_key": "你的Pexels API Key（免费注册）"
}
```

### 4. 启动后端
```bash
cd backend
python main.py
```

### 5. 启动前端
```bash
npm install
npm run dev
```

## 技术栈
- 前端：React 18 + Ant Design 5 + Zustand
- 后端：Python FastAPI + uvicorn
- 视频处理：moviepy + ffmpeg
- 字幕：faster-whisper
- 发布自动化：Playwright
- 桌面壳：Electron

## 参考项目
- [MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo)
- [social-auto-upload](https://github.com/dreammis/social-auto-upload)
- [AiToEarn](https://github.com/yikart/AiToEarn)
