from fastapi import APIRouter
from config import get_config, save_config

router = APIRouter()

@router.get('/get')
def get_settings():
    cfg = get_config()
    return {
        'llm_api_key': cfg.llm_api_key,
        'llm_base_url': cfg.llm_base_url,
        'llm_model': cfg.llm_model,
        'kling_ak': cfg.kling_ak,
        'kling_sk': cfg.kling_sk,
        'jimeng_api_key': cfg.jimeng_api_key,
        'runway_api_key': cfg.runway_api_key,
        'wan21_model_path': cfg.wan21_model_path,
        'pexels_api_key': cfg.pexels_api_key,
        'proxy': cfg.proxy,
    }

@router.post('/save')
def save_settings(data: dict):
    save_config(data)
    return {'status': 'ok'}
