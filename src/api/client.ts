const BASE = 'http://127.0.0.1:8765'

async function post(url: string, body: object) {
  const res = await fetch(`${BASE}${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

async function get(url: string) {
  const res = await fetch(`${BASE}${url}`)
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export const api = {
  copywrite: (topic: string, platform = '抖音', style = '口播', count = 3) =>
    post('/api/llm/copywrite', { topic, platform, style, count }),

  generateVideo: (topic: string, mode: string, script = '', aspect_ratio = '9:16', duration = 30) =>
    post('/api/video/generate', { topic, mode, script, aspect_ratio, duration }),

  videoStatus: (taskId: string) =>
    get(`/api/video/status/${taskId}`),

  synthesize: (text: string, voice = 'zh-female', output_path = 'output/tts.mp3') =>
    post('/api/tts/synthesize', { text, voice, output_path }),

  generateSubtitle: (audio_path: string, language = 'zh') =>
    post('/api/subtitle/generate', { audio_path, language }),

  publishDouyin: (video_path: string, title: string, tags: string[], publish_time = 0, account = 'default') =>
    post('/api/publish/douyin/publish', { video_path, title, tags, publish_time, account }),

  getSettings: () => get('/api/settings/get'),

  saveSettings: (data: object) => post('/api/settings/save', data),

  health: () => get('/health'),
}
