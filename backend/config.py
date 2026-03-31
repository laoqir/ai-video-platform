import json, os
from dataclasses import dataclass, field

CONFIG_PATH = os.path.join(os.path.dirname(__file__), '..', 'config.json')

@dataclass
class Config:
    llm_api_key: str = ''
    llm_base_url: str = 'https://api.deepseek.com'
    llm_model: str = 'deepseek-chat'
    kling_ak: str = ''
    kling_sk: str = ''
    jimeng_api_key: str = ''
    runway_api_key: str = ''
    wan21_model_path: str = ''
    pexels_api_key: str = ''
    pixabay_api_key: str = ''
    proxy: str = ''

_config = None

def get_config() -> Config:
    global _config
    if _config is None:
        if os.path.exists(CONFIG_PATH):
            with open(CONFIG_PATH, encoding='utf-8') as f:
                data = json.load(f)
            _config = Config(**{k: v for k, v in data.items() if k in Config.__dataclass_fields__})
        else:
            _config = Config()
    return _config

def save_config(data: dict):
    existing = {}
    if os.path.exists(CONFIG_PATH):
        with open(CONFIG_PATH, encoding='utf-8') as f:
            existing = json.load(f)
    existing.update(data)
    with open(CONFIG_PATH, 'w', encoding='utf-8') as f:
        json.dump(existing, f, indent=2, ensure_ascii=False)
    global _config
    _config = None
