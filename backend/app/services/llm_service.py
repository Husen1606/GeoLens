"""
LLM Service for Gemini 2.5 Flash integration
Handles chat responses and government schemes generation using official Google GenAI SDK
"""
import os
from typing import Dict, Any, Optional
from datetime import datetime
from google import genai

class LLMService:
    """Service for handling LLM-powered chat and content generation"""
    
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        if not self.api_key:
            raise ValueError("GEMINI_API_KEY not found in environment variables")
        # Initialize the Gemini client
        self.client = genai.Client(api_key=self.api_key)
    
    def generate_analysis_insight(
        self,
        user_query: str,
        analysis_context: Optional[Dict[str, Any]] = None
    ) -> str:
        """
        Generate contextual insights based on analysis data
        
        Args:
            user_query: User's question
            analysis_context: Analysis data (location, NDVI, changes, etc.)
        
        Returns:
            AI-generated response as string
        """
        try:
            system_msg = self._build_system_message(analysis_context)
            prompt = f"{system_msg}\n\nUser Question: {user_query}"
            
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt
            )
            
            return response.text
        
        except Exception as e:
            print(f"LLM Error: {str(e)}")
            return (
                "I apologize, but I'm having trouble connecting to the AI service right now. "
                "However, I can tell you that the analysis shows significant land use changes "
                "in your selected area. Please check the maps and charts for detailed insights."
            )
    
    def generate_government_schemes(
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
            prompt = self._build_schemes_prompt(location_data, analysis_data)
            system_msg = (
                "You are an expert on government policies, environmental schemes, "
                "and agricultural programs across different countries and regions. "
                "Provide accurate, relevant, and up-to-date information about government schemes "
                "based on the location and detected environmental changes."
            )
            full_prompt = f"{system_msg}\n\n{prompt}"
            
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=full_prompt
            )
            
            return {
                "success": True,
                "content": response.text,
                "location": location_data.get("display_name", "Unknown"),
                "generated_at": datetime.utcnow().isoformat() + "Z"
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
        base_msg = (
            "You are GeoLens AI, an expert Earth analyst powered by satellite imagery "
            "and NDVI vegetation analysis. You help users understand land use changes, "
            "vegetation health, urban development, and environmental patterns.\n\n"
            "Be concise, informative, and provide actionable insights. "
            "Use the analysis data provided to give specific answers."
        )
        if context:
            ndvi_before = context.get("ndvi_before") or 0.0
            ndvi_after = context.get("ndvi_after") or 0.0
            context_str = f"""
Current Analysis Context:
- Location: {context.get('location', 'N/A')}
- Analysis Dates: {context.get('dates', 'N/A')}
- Land Cover Change: {context.get('change_percentage', 0.0):.2f}%
- NDVI Before: {ndvi_before:.3f}
- NDVI After: {ndvi_after:.3f}
- Vegetation Trend: {"Improving" if ndvi_after > ndvi_before else "Declining"}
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
        change_pct = analysis_data.get("change_percentage") or 0.0
        ndvi_before = analysis_data.get("ndvi_before") or 0.0
        ndvi_after = analysis_data.get("ndvi_after") or 0.0
        veg_trend = "improved" if ndvi_after > ndvi_before else "declined"
        
        prompt = f"""Based on the following Earth observation analysis, provide relevant government schemes, policies, and programs:

Location: {location_name}
Detected Changes:
- Land Cover Change: {change_pct:.2f}%
- Vegetation has {veg_trend} (NDVI: {ndvi_before:.3f} → {ndvi_after:.3f})

Please provide:

1. Central Government Schemes: National-level environmental, agricultural, or urban development schemes
2. State/Regional Schemes: State or regional programs relevant to this location
3. Local Initiatives: District or city-level environmental programs
4. Eligibility & Benefits: Who can apply and what benefits are available
5. Relevance: Why these schemes matter given the detected changes

Focus on schemes related to:
- Land use and urban planning
- Vegetation restoration and afforestation
- Agriculture and rural development
- Environmental conservation
- Disaster management (if relevant to changes detected)
"""
        return prompt


# Singleton instance
llm_service = LLMService()
