import time, requests, jwt
from config import get_config

KLING_BASE = 'https://api.klingai.com/v1'

def _get_token(ak: str, sk: str) -> str:
    payload = {'iss': ak, 'exp': int(time.time()) + 1800, 'nbf': int(time.time()) - 5}
    return jwt.encode(payload, sk, algorithm='HS256')

async def generate(req) -> str:
    cfg = get_config()
    if not cfg.kling_ak or not cfg.kling_sk:
        raise Exception('Missing kling_ak or kling_sk')
    token = _get_token(cfg.kling_ak, cfg.kling_sk)
    headers = {'Authorization': f'Bearer {token}', 'Content-Type': 'application/json'}
    body = {'model_name': 'kling-v1', 'prompt': req.script or req.topic, 'aspect_ratio': req.aspect_ratio, 'duration': str(min(req.duration, 10))}
    r = requests.post(f'{KLING_BASE}/videos/text2video', headers=headers, json=body, timeout=60)
    r.raise_for_status()
    task_id = r.json()['data']['task_id']
    for _ in range(120):
        time.sleep(5)
        rr = requests.get(f'{KLING_BASE}/videos/text2video/{task_id}', headers=headers, timeout=60)
        rr.raise_for_status()
        data = rr.json()['data']
        if data['task_status'] == 'succeed':
            return data['task_result']['videos'][0]['url']
        if data['task_status'] == 'failed':
            raise Exception('Kling generation failed')
    raise TimeoutError('Kling task timeout')
