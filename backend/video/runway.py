import time
from config import get_config

async def generate(req) -> str:
    cfg = get_config()
    if not cfg.runway_api_key:
        raise Exception('Missing runway_api_key')
    try:
        import runwayml
    except ImportError:
        raise Exception('runwayml not installed')
    client = runwayml.RunwayML(api_key=cfg.runway_api_key)
    ratio = '768:1280' if req.aspect_ratio == '9:16' else '1280:768'
    task = client.image_to_video.create(model='gen4_turbo', prompt_text=req.script or req.topic, ratio=ratio)
    for _ in range(120):
        time.sleep(5)
        result = client.tasks.retrieve(task.id)
        if result.status == 'SUCCEEDED':
            return result.output[0]
        if result.status == 'FAILED':
            raise Exception('Runway generation failed')
    raise TimeoutError('Runway task timeout')
