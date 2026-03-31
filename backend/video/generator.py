from fastapi import APIRouter
from pydantic import BaseModel
from typing import Literal
import asyncio, uuid

router = APIRouter()
tasks = {}

class VideoRequest(BaseModel):
    topic: str
    mode: Literal['stock', 'kling', 'jimeng', 'wan21', 'runway']
    aspect_ratio: Literal['9:16', '16:9'] = '9:16'
    duration: int = 30
    script: str = ''

@router.post('/generate')
async def generate_video(req: VideoRequest):
    task_id = str(uuid.uuid4())
    tasks[task_id] = {'status': 'pending', 'progress': 0, 'url': None}
    asyncio.create_task(_run_generation(task_id, req))
    return {'task_id': task_id}

@router.get('/status/{task_id}')
async def get_status(task_id: str):
    return tasks.get(task_id, {'status': 'not_found'})

async def _run_generation(task_id: str, req: VideoRequest):
    tasks[task_id]['status'] = 'running'
    tasks[task_id]['progress'] = 10
    try:
        if req.mode == 'stock':
            from video.stock import generate
        elif req.mode == 'kling':
            from video.kling import generate
        elif req.mode == 'jimeng':
            from video.jimeng import generate
        elif req.mode == 'wan21':
            from video.wan21 import generate
        else:
            from video.runway import generate
        output_path = await generate(req)
        tasks[task_id] = {'status': 'done', 'progress': 100, 'url': output_path}
    except Exception as e:
        tasks[task_id] = {'status': 'error', 'error': str(e)}
