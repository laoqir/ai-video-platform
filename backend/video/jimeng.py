import time, requests
from config import get_config

async def generate(req) -> str:
    cfg = get_config()
    if not cfg.jimeng_api_key:
        raise Exception('Missing jimeng_api_key')
    headers = {'Authorization': f'Bearer {cfg.jimeng_api_key}', 'Content-Type': 'application/json'}
    body = {'prompt': req.script or req.topic, 'ratio': req.aspect_ratio.replace(':', '_')}
    r = requests.post('https://jimeng.jianying.com/mweb/v1/generate_video', headers=headers, json=body, timeout=60)
    r.raise_for_status()
    task_id = r.json()['data']['task_id']
    for _ in range(120):
        time.sleep(5)
        rr = requests.get(f'https://jimeng.jianying.com/mweb/v1/task/{task_id}', headers=headers, timeout=60)
        rr.raise_for_status()
        data = rr.json()['data']
        if data['status'] == 'done':
            return data['video_url']
    raise TimeoutError('Jimeng task timeout')
