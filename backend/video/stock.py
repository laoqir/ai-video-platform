import os, tempfile, requests, uuid
from moviepy import VideoFileClip, concatenate_videoclips
from config import get_config

PEXELS_API = 'https://api.pexels.com/videos/search'

async def generate(req) -> str:
    cfg = get_config()
    if not cfg.pexels_api_key:
        raise Exception('Missing pexels_api_key in config.json')
    headers = {'Authorization': cfg.pexels_api_key}
    resp = requests.get(PEXELS_API, headers=headers, params={'query': req.topic, 'per_page': 5}, timeout=30)
    resp.raise_for_status()
    videos = resp.json().get('videos', [])
    if not videos:
        raise Exception('No stock videos found')
    os.makedirs('output', exist_ok=True)
    temp_dir = tempfile.mkdtemp()
    paths = []
    try:
        for i, v in enumerate(videos[:3]):
            link = (v.get('video_files') or [{}])[0].get('link')
            if not link:
                continue
            p = os.path.join(temp_dir, f'{i}.mp4')
            r = requests.get(link, timeout=60)
            r.raise_for_status()
            with open(p, 'wb') as f:
                f.write(r.content)
            paths.append(p)
        if not paths:
            raise Exception('No downloadable stock videos found')
        clips = []
        target = max(3, req.duration // max(1, len(paths)))
        for p in paths:
            clip = VideoFileClip(p)
            clips.append(clip.subclipped(0, min(target, clip.duration)))
        final = concatenate_videoclips(clips, method='compose')
        out = os.path.abspath(os.path.join('output', f'{uuid.uuid4().hex}.mp4'))
        final.write_videofile(out, codec='libx264', audio_codec='aac')
        for c in clips:
            c.close()
        final.close()
        return out
    finally:
        pass
