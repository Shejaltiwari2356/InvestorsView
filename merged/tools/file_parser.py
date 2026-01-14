"""
File Parser Tool - PDF and PPTX extraction utilities
Used by: Deck Auditor, Fact Checker
"""
import os
import base64
from typing import List, Optional
from pptx import Presentation
import fitz  # PyMuPDF
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage


def extract_ppt_content(file_path: str) -> List[str]:
    """
    Extracts text from PPTX slides.
    Returns list of slide contents.
    """
    if not os.path.exists(file_path):
        return []
    try:
        prs = Presentation(file_path)
        return [
            f"Slide {i+1}: " + " ".join([s.text for s in slide.shapes if hasattr(s, 'text')]) 
            for i, slide in enumerate(prs.slides)
        ]
    except Exception as e:
        print(f"❌ PPTX extraction error: {e}")
        return []


async def parse_pdf_multimodal(file_path: str) -> str:
    """
    Uses Gemini 2.5 Pro to 'see' and analyze PDF content.
    Returns comprehensive analysis of charts, graphs, and text.
    """
    api_key = os.getenv("GOOGLE_API_KEY")
    model = ChatGoogleGenerativeAI(model="gemini-2.5-pro", google_api_key=api_key)
    
    with open(file_path, "rb") as f:
        doc_data = base64.b64encode(f.read()).decode("utf-8")

    message = HumanMessage(content=[
        {"type": "text", "text": "Analyze this deck. Describe all charts, graphs, and text."},
        {"type": "image_url", "image_url": {"url": f"data:application/pdf;base64,{doc_data}"}}
    ])
    response = await model.ainvoke([message])
    return response.content


def extract_text(file_path: str) -> Optional[str]:
    """
    Extracts text from PDF or PPTX files.
    Used by fact checker for claim extraction.
    """
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        return None
    
    ext = os.path.splitext(file_path)[1].lower()
    
    if ext == ".pdf":
        try:
            doc = fitz.open(file_path)
            text = ""
            for page in doc:
                text += page.get_text()
            doc.close()
            return text if text.strip() else None
        except Exception as e:
            print(f"❌ PDF extraction error: {e}")
            return None
    
    elif ext == ".pptx":
        slides = extract_ppt_content(file_path)
        return "\n".join(slides) if slides else None
    
    else:
        print(f"❌ Unsupported file type: {ext}")
        return None
