from config import get_config

async def generate(req) -> str:
    cfg = get_config()
    if not cfg.wan21_model_path:
        raise Exception('Missing wan21_model_path')
    try:
        from diffusers import AutoPipelineForText2Video
        import torch
    except ImportError:
        raise Exception('diffusers/torch not installed')
    pipe = AutoPipelineForText2Video.from_pretrained(cfg.wan21_model_path, torch_dtype=torch.bfloat16).to('cuda')
    result = pipe(prompt=req.script or req.topic, num_frames=max(16, req.duration * 8)).frames[0]
    out = f'output/{req.topic[:10]}_wan21.mp4'
    result.save(out)
    return out
