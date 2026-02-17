"""
LLM Service for Gemini 2.5 Pro integration
Handles chat responses and government schemes generation
"""
import os
from typing import Dict, Any, Optional
from emergentintegrations.llm.chat import LlmChat, UserMessage


class LLMService:
    """Service for handling LLM-powered chat and content generation"""
    
    def __init__(self):
        self.api_key = None
    
    def _ensure_api_key(self):
        """Lazy load API key from environment"""
        if not self.api_key:
            self.api_key = os.getenv("GEMINI_API_KEY")
            if not self.api_key:
                raise ValueError("GEMINI_API_KEY not found in environment variables")
    
    def create_chat_instance(self, session_id: str, system_message: str) -> LlmChat:
        """Create a new LLM chat instance"""
        self._ensure_api_key()
        chat = LlmChat(
            api_key=self.api_key,
            session_id=session_id,
            system_message=system_message
        )
        # Use Gemini 2.0 Flash (latest stable)
        chat.with_model("gemini", "gemini-2.0-flash")
        return chat
    
    async def generate_analysis_insight(
        self,
        session_id: str,
        user_query: str,
        analysis_context: Optional[Dict[str, Any]] = None
    ) -> str:
        """
        Generate contextual insights based on analysis data
        
        Args:
            session_id: Unique session identifier
            user_query: User's question
            analysis_context: Analysis data (location, NDVI, changes, etc.)
        
        Returns:
            AI-generated response as string
        """
        try:
            # Create system message with analysis context
            system_msg = self._build_system_message(analysis_context)
            
            # Create chat instance
            chat = self.create_chat_instance(session_id, system_msg)
            
            # Create user message
            user_message = UserMessage(text=user_query)
            
            # Get response
            response = await chat.send_message(user_message)
            
            return response
            
        except Exception as e:
            print(f"LLM Error: {str(e)}")
            # Fallback to basic response
            return "I apologize, but I'm having trouble connecting to the AI service right now. However, I can tell you that the analysis shows significant land use changes in your selected area. Please check the maps and charts for detailed insights."
    
    async def generate_government_schemes(
        self,
        location_data: Dict[str, Any],
        analysis_data: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Generate government schemes information based on location and changes detected
        
        Args:
            location_data: Location information (name, coordinates, country, state)
            analysis_data: Analysis results (change_percentage, NDVI trends, etc.)
        
        Returns:
            Structured data about relevant government schemes
        """
        try:
            # Build detailed prompt for government schemes
            prompt = self._build_schemes_prompt(location_data, analysis_data)
            
            # Create a unique session for this request
            session_id = f"schemes_{location_data.get('lat')}_{location_data.get('lon')}"
            
            system_msg = """You are an expert on government policies, environmental schemes, and agricultural programs across different countries and regions. 
            Provide accurate, relevant, and up-to-date information about government schemes based on the location and detected environmental changes."""
            
            chat = self.create_chat_instance(session_id, system_msg)
            user_message = UserMessage(text=prompt)
            response = await chat.send_message(user_message)
            
            return {
                "success": True,
                "content": response,
                "location": location_data.get("display_name", "Unknown"),
                "generated_at": "now"
            }
            
        except Exception as e:
            print(f"Government Schemes Generation Error: {str(e)}")
            return {
                "success": False,
                "content": "Unable to fetch government schemes at this time. Please try again later.",
                "error": str(e)
            }
    
    def _build_system_message(self, context: Optional[Dict[str, Any]]) -> str:
        """Build system message with analysis context"""
        base_msg = """You are GeoLens AI, an expert Earth analyst powered by satellite imagery and NDVI vegetation analysis. 
        You help users understand land use changes, vegetation health, urban development, and environmental patterns.
        
        Be concise, informative, and provide actionable insights. Use the analysis data provided to give specific answers."""
        
        if context:
            context_str = f"""
            
Current Analysis Context:
- Location: {context.get('location', 'N/A')}
- Analysis Dates: {context.get('dates', 'N/A')}
- Land Cover Change: {context.get('change_percentage', 'N/A')}%
- NDVI Before: {context.get('ndvi_before', 'N/A')}
- NDVI After: {context.get('ndvi_after', 'N/A')}
- Vegetation Trend: {'Improving' if context.get('ndvi_after', 0) > context.get('ndvi_before', 0) else 'Declining'}
"""
            return base_msg + context_str
        
        return base_msg
    
    def _build_schemes_prompt(
        self,
        location_data: Dict[str, Any],
        analysis_data: Dict[str, Any]
    ) -> str:
        """Build detailed prompt for government schemes generation"""
        
        location_name = location_data.get("display_name", "Unknown location")
        change_pct = analysis_data.get("change_percentage", 0)
        ndvi_before = analysis_data.get("ndvi_before", 0)
        ndvi_after = analysis_data.get("ndvi_after", 0)
        veg_trend = "improved" if ndvi_after > ndvi_before else "declined"
        
        prompt = f"""Based on the following Earth observation analysis, provide relevant government schemes, policies, and programs:

Location: {location_name}
Detected Changes:
- Land Cover Change: {change_pct:.2f}%
- Vegetation has {veg_trend} (NDVI: {ndvi_before:.3f} → {ndvi_after:.3f})

Please provide:

1. **Central Government Schemes**: National-level environmental, agricultural, or urban development schemes
2. **State/Regional Schemes**: State or regional programs relevant to this location
3. **Local Initiatives**: District or city-level environmental programs
4. **Eligibility & Benefits**: Who can apply and what benefits are available
5. **Relevance**: Why these schemes matter given the detected changes

Format your response clearly with scheme names, summaries, and actionable information. Focus on schemes related to:
- Land use and urban planning
- Vegetation restoration and afforestation
- Agriculture and rural development
- Environmental conservation
- Disaster management (if relevant to changes detected)
"""
        
        return prompt


# Singleton instance
llm_service = LLMService()
