import asyncio
import re

from youtube_transcript_api import YouTubeTranscriptApi


def extract_video_id(url: str) -> str:
    patterns = [
        r"(?:v=)([A-Za-z0-9_-]{11})",
        r"(?:youtu\.be/)([A-Za-z0-9_-]{11})",
        r"(?:embed/)([A-Za-z0-9_-]{11})",
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    raise ValueError(f"유효한 유튜브 URL이 아닙니다: {url}")


def _fetch_transcript_sync(video_id: str) -> str:
    api = YouTubeTranscriptApi()
    try:
        fetched = api.fetch(video_id, languages=["en", "en-US"])
    except Exception:
        fetched = api.fetch(video_id)
    return " ".join(snippet.text for snippet in fetched)


async def fetch_transcript(video_id: str) -> str:
    return await asyncio.to_thread(_fetch_transcript_sync, video_id)
