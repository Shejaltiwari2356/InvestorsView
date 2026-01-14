import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load your API key from the .env file
load_dotenv()

def list_available_models():
    """
    Connects to Google AI Studio and prints all models available 
    for the provided API Key.
    """
    api_key = os.getenv("GOOGLE_API_KEY")
    
    if not api_key:
        print("❌ Error: GOOGLE_API_KEY not found in .env file.")
        return

    # Configure the SDK
    genai.configure(api_key=api_key)

    print(f"🔍 Fetching available models for your API Key...\n")
    
    try:
        # Loop through all models the API key can access
        for m in genai.list_models():
            # Filter for models that support 'generateContent'
            if 'generateContent' in m.supported_generation_methods:
                print(f"✅ Model Name: {m.name}")
                print(f"   Description: {m.description}")
                print("-" * 30)
                
    except Exception as e:
        print(f"⚠️ An error occurred: {e}")

if __name__ == "__main__":
    list_available_models()