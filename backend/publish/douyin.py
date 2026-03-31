from fastapi import APIRouter
from pydantic import BaseModel
from pathlib import Path
import sys, os

router = APIRouter()

# 复用 social-auto-upload
VENDOR_PATH = os.path.join(os.path.dirname(__file__), '..', 'vendor', 'social-auto-upload')
sys.path.insert(0, VENDOR_PATH)

class PublishRequest(BaseModel):
    video_path: str
    title: str
    tags: list = []
    publish_time: int = 0
    account: str = 'default'

@router.post('/publish')
async def publish_douyin(req: PublishRequest):
    try:
        from uploader.douyin_uploader.main import douyin_setup, DouYinVideo
    except ImportError:
        raise Exception('social-auto-upload not found. Clone it to backend/vendor/social-auto-upload')
    account_file = Path(f'accounts/douyin_{req.account}.json')
    account_file.parent.mkdir(exist_ok=True)
    await douyin_setup(account_file, handle=True)
    app = DouYinVideo(
        title=req.title,
        file_path=req.video_path,
        tags=req.tags,
        publish_date=req.publish_time,
        account_file=account_file
    )
    await app.main()
    return {'status': 'success'}

@router.get('/accounts')
def list_accounts():
    import glob
    files = glob.glob('accounts/douyin_*.json')
    return {'accounts': [Path(f).stem.replace('douyin_', '') for f in files]}
