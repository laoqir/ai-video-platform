from fastapi import APIRouter
from pydantic import BaseModel
from openai import OpenAI
from config import get_config

router = APIRouter()

class CopywriteRequest(BaseModel):
    topic: str
    platform: str = '抖音'
    style: str = '口播'
    count: int = 3

PROMPT = '''你是专业短视频文案创作者。
主题：{topic}
平台：{platform}
风格：{style}
要求：
1. 开头3秒必须有钩子抓住注意力
2. 口语化，符合平台调性
3. 结尾有明确引导（点赞/关注/评论）
4. 生成{count}个不同版本，用---分隔
'''

@router.post('/copywrite')
def copywrite(req: CopywriteRequest):
    cfg = get_config()
    if not cfg.llm_api_key:
        raise Exception('Missing llm_api_key')
    client = OpenAI(api_key=cfg.llm_api_key, base_url=cfg.llm_base_url)
    resp = client.chat.completions.create(
        model=cfg.llm_model,
        messages=[{'role': 'user', 'content': PROMPT.format(**req.model_dump())}]
    )
    text = resp.choices[0].message.content or ''
    scripts = [s.strip() for s in text.split('---') if s.strip()]
    return {'scripts': scripts[:req.count]}
