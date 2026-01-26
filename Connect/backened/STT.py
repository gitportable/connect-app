from elevenlabs.client import ElevenLabs
client = ElevenLabs(
    api_key="sk_ef23c42d00a1244037a60945c85e179183630eb3d29c5541",
)

def transcribe_audio(file_path: str) -> str | None:
    """Transcribe an audio file using ElevenLabs Speech-to-Text."""
    try:
        with open(file_path, "rb") as audio_file:
            response = client.speech_to_text.convert(
                model_id="scribe_v1",
                file=audio_file,
                language_code="en"
            )
        print("Transcription:", response.text)
        return response.text
    except Exception as e:
        print(f"Error during transcription: {e}")
        return None

def main():
    file_path = "J://Projects//mentalhealth//MindEase//backened//static//recordings//recording_20250929_024518.wav"
    
    print("Starting transcription test...")
    result = transcribe_audio(file_path)
    if result:
        print("\n✅ Final Transcription Result:")
        print(result)
    else:
        print("\n❌ Transcription failed.")

if __name__ == "__main__":
    main()
