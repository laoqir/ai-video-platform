from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os, sys

app = FastAPI(title='AI Video Platform API', version='1.0.0')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

from video.generator import router as video_router
from llm.copywriter import router as llm_router
from tts.synthesizer import router as tts_router
from subtitle.generator import router as subtitle_router
from publish.douyin import router as douyin_router
from settings import router as settings_router

app.include_router(video_router, prefix='/api/video', tags=['video'])
app.include_router(llm_router, prefix='/api/llm', tags=['llm'])
app.include_router(tts_router, prefix='/api/tts', tags=['tts'])
app.include_router(subtitle_router, prefix='/api/subtitle', tags=['subtitle'])
app.include_router(douyin_router, prefix='/api/publish/douyin', tags=['publish'])
app.include_router(settings_router, prefix='/api/settings', tags=['settings'])

@app.get('/health')
def health():
    return {'status': 'ok'}

if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host='127.0.0.1', port=8765)
