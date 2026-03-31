from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()
_model = None

def get_model():
    global _model
    if _model is None:
        from faster_whisper import WhisperModel
        _model = WhisperModel('base', device='cpu', compute_type='int8')
    return _model

class SubtitleRequest(BaseModel):
    audio_path: str
    language: str = 'zh'

@router.post('/generate')
def generate_subtitle(req: SubtitleRequest):
    model = get_model()
    segments, _ = model.transcribe(req.audio_path, language=req.language)
    result = [{'start': round(s.start, 2), 'end': round(s.end, 2), 'text': s.text.strip()} for s in segments]
    return {'segments': result}
