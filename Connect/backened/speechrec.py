# from transformers import AutoFeatureExtractor, AutoModelForAudioClassification, pipeline

# # Model details
# # model_name = "ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition"

# # # Load and save locally
# # feature_extractor = AutoFeatureExtractor.from_pretrained(model_name)
# # model = AutoModelForAudioClassification.from_pretrained(model_name)

# # # Save locally
# # feature_extractor.save_pretrained("local_model/emotion-classifier")
# # model.save_pretrained("local_model/emotion-classifier")

# # Load locally saved model for inference
# classifier = pipeline(
#     "audio-classification",
#     model="local_model/emotion-classifier",
#     feature_extractor="local_model/emotion-classifier",  # important!
#     framework="pt"

# )

# out = classifier("D:\\impactai\\test2\\static\\recordings\\recording_20250407_190744.wav")
# print(out)
from transformers import AutoFeatureExtractor, AutoModelForAudioClassification, pipeline

# Model details
# model_name = "ehcalabres/wav2vec2-lg-xlsr-en-speech-emotion-recognition"

# # Load and save locally
# feature_extractor = AutoFeatureExtractor.from_pretrained(model_name)
# model = AutoModelForAudioClassification.from_pretrained(model_name)

# # Save locally
# feature_extractor.save_pretrained("local_model/emotion-classifier")
# model.save_pretrained("local_model/emotion-classifier")

# Load locally saved model for inference
classifier = pipeline(
    "audio-classification",
    model="local_model/emotion-classifier",
    feature_extractor="local_model/emotion-classifier",  # important!
    framework="pt"
)

out = classifier("D:\\impactai\\test2\\static\\recordings\\recording_20250407_190744.wav")
print(out)
#stt.pyfrom elevenlabs.client import ElevenLabs

# ⚠️ Security note: never hardcode API keys in code — store them in an .env file instead.
client = ElevenLabs(
    api_key="sk_f46208d4a52fc18e167cf27c7c58f567b04e5e7bb7368b39",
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
    # Example: replace this with the path to your audio file
    file_path = "J://Projects//mentalhealth//MindEase//backened//static//recordings//recording_20250929_024518.wav"
    
    print("Starting transcription test...")
    result = transcribe_audio(file_path)
    if result:
        print("\n✅ Final Transcription Result:")
        print(result)
    else:
        print("\n❌ Transcription failed.")

if _name_ == "_main_":
    main()
#tts.pyimport time
import os
from dotenv import load_dotenv
from elevenlabs.client import ElevenLabs

# Load API key
load_dotenv()

client = ElevenLabs(api_key=os.getenv("ELEVENLABS_API_KEY"))

BASE_DIR = os.path.abspath(os.path.dirname(_file_))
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

if _name_ == "_main_":
    main()