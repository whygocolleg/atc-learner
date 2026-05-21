import logging

from fastapi import APIRouter, HTTPException
from app.schemas.analysis import AnalyzeRequest, AnalyzeResponse
from app.services.youtube import extract_video_id, fetch_transcript
from app.services.llm import analyze_transcript

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_youtube(req: AnalyzeRequest):
    try:
        video_id = extract_video_id(req.youtube_url)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    try:
        transcript = await fetch_transcript(video_id)
    except Exception as e:
        logger.warning("Failed to fetch transcript for video_id=%s: %s", video_id, e)
        raise HTTPException(
            status_code=422,
            detail="자막을 가져올 수 없습니다. 영어 자막이 있는 공개 영상인지 확인해 주세요.",
        )

    try:
        result = await analyze_transcript(transcript)
    except Exception:
        logger.exception("LLM analysis failed for video_id=%s", video_id)
        raise HTTPException(
            status_code=502,
            detail="AI 분석 서비스에서 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",
        )

    return AnalyzeResponse(status="ok", video_id=video_id, result=result)
