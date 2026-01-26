import time
import os
from dotenv import load_dotenv
from elevenlabs.client import ElevenLabs

# Load API key
load_dotenv()

client = ElevenLabs(api_key=os.getenv("ELEVENLABS_API_KEY"))

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
RECORDINGS_DIR = os.path.join(BASE_DIR, 'static', 'output')
os.makedirs(RECORDINGS_DIR, exist_ok=True)

def generate_audio(text: str) -> str:
    """
    Generates speech from text using ElevenLabs and saves it to /static/output/
    with a timestamp-based filename. Returns the absolute file path.
    """
    # convert() returns a generator of audio chunks → join them
    audio_chunks = client.text_to_speech.convert(
        text=text,
        voice_id="JBFqnCBsd6RMkjVDRZzb",   # Rachel’s voice
        model_id="eleven_multilingual_v2",
        output_format="mp3_44100_128",

    )

    # join all chunks into a single bytes object
    audio_bytes = b"".join(audio_chunks)

    # save file
    timestamp = int(time.time())
    output_filename = f"output_{timestamp}.mp3"
    output_path = os.path.join(RECORDINGS_DIR, output_filename)

    with open(output_path, "wb") as f:
        f.write(audio_bytes)

    print(f"✅ Audio file saved at {output_path}")
    return output_path

def main():
    print("🔊 ElevenLabs TTS Test")
    sample_text = "Hey, this is a test of the new ElevenLabs text to speech API."
    
    output_path = generate_audio(sample_text)
    print(f"\n✅ Test complete! Audio saved at:\n{output_path}")

if __name__ == "__main__":
    main()
