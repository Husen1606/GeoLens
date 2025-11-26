from emergentintegrations.llm.chat import LlmChat, UserMessage
import logging
import os
from typing import Optional, Dict, Any

logger = logging.getLogger(__name__)

class ChatService:
    def __init__(self):
        self.api_key = os.getenv('EMERGENT_LLM_KEY')
        if not self.api_key:
            logger.warning("EMERGENT_LLM_KEY not found in environment")
    
    async def get_analysis_summary(self, session_id: str, analysis_data: Dict[str, Any]) -> str:
        """Generate AI summary of analysis results using Gemini"""
        try:
            if not self.api_key:
                return "Analysis complete. AI chat unavailable - API key not configured."
            
            # Create chat instance
            chat = LlmChat(
                api_key=self.api_key,
                session_id=session_id,
                system_message="You are GeoLens AI, an expert geospatial analyst. Provide clear, concise insights about satellite imagery, NDVI vegetation analysis, and land use changes. Focus on actionable findings."
            ).with_model("gemini", "gemini-2.5-pro")
            
            # Prepare context message
            context = f"""
Analysis Results for {analysis_data.get('location', {}).get('display_name', 'Unknown Location')}:

Time Period:
- Before: {analysis_data.get('dates', {}).get('before', 'N/A')}
- After: {analysis_data.get('dates', {}).get('after', 'N/A')}

Change Detection:
- Total area analyzed: {analysis_data.get('stats', {}).get('total_pixels', 0):,} pixels
- Changed pixels: {analysis_data.get('stats', {}).get('changed_pixels', 0):,}
- Change percentage: {analysis_data.get('stats', {}).get('change_percentage', 0)}%

NDVI Analysis (Vegetation):
Before:
- Mean NDVI: {analysis_data.get('ndvi', {}).get('before', {}).get('stats', {}).get('mean', 0):.3f}
- Min: {analysis_data.get('ndvi', {}).get('before', {}).get('stats', {}).get('min', 0):.3f}
- Max: {analysis_data.get('ndvi', {}).get('before', {}).get('stats', {}).get('max', 0):.3f}

After:
- Mean NDVI: {analysis_data.get('ndvi', {}).get('after', {}).get('stats', {}).get('mean', 0):.3f}
- Min: {analysis_data.get('ndvi', {}).get('after', {}).get('stats', {}).get('min', 0):.3f}
- Max: {analysis_data.get('ndvi', {}).get('after', {}).get('stats', {}).get('max', 0):.3f}

Provide a brief 3-4 sentence summary of key findings and implications.
"""
            
            user_message = UserMessage(text=context)
            response = await chat.send_message(user_message)
            
            return response if response else "Analysis complete. Unable to generate AI summary."
            
        except Exception as e:
            logger.error(f"Error generating analysis summary: {e}")
            return "Analysis complete. AI summary generation failed."
    
    async def chat_with_context(self, session_id: str, user_message: str, context: Optional[Dict] = None) -> str:
        """Chat with user about analysis results"""
        try:
            if not self.api_key:
                return "Chat service unavailable - API key not configured."
            
            # Create chat instance
            system_msg = "You are GeoLens AI, an expert geospatial analyst. Answer questions about satellite imagery, vegetation analysis, land use changes, and environmental monitoring. Be helpful and concise."
            
            if context:
                system_msg += f"\n\nCurrent Analysis Context: {context.get('location', 'No location data')}"
            
            chat = LlmChat(
                api_key=self.api_key,
                session_id=session_id,
                system_message=system_msg
            ).with_model("gemini", "gemini-2.5-pro")
            
            message = UserMessage(text=user_message)
            response = await chat.send_message(message)
            
            return response if response else "I'm unable to respond right now."
            
        except Exception as e:
            logger.error(f"Error in chat: {e}")
            return "Sorry, I encountered an error processing your message."
