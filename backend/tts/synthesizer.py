from fastapi import APIRouter
from pydantic import BaseModel
import edge_tts, os

router = APIRouter()
VOICES = {
    'zh-female': 'zh-CN-XiaoxiaoNeural',
    'zh-male': 'zh-CN-YunxiNeural',
    'en-female': 'en-US-JennyNeural',
    'en-male': 'en-US-GuyNeural',
}

class TTSRequest(BaseModel):
    text: str
    voice: str = 'zh-female'
    output_path: str = 'output/tts.mp3'

@router.post('/synthesize')
async def synthesize(req: TTSRequest):
    os.makedirs(os.path.dirname(req.output_path) or '.', exist_ok=True)
    voice = VOICES.get(req.voice, req.voice)
    communicate = edge_tts.Communicate(req.text, voice)
    await communicate.save(req.output_path)
    return {'path': req.output_path}
