# # # 
# # import os
# # import mongo
# # from google import genai  
# # from google.cloud import aiplatform
# # from google.genai import types
# # from dotenv import load_dotenv
# # import html  # For safe escaping if needed

# # load_dotenv()
# # api_key = os.getenv("GENAI_API_KEY")

# # client = genai.Client(api_key=api_key)
# # model = "gemini-2.0-flash"

# # PERSONAS = {
# #     "friend": """
# # You are Riley — a warm, expressive, slightly goofy Gen Z best friend.
# # You talk casually using friendly language like "bro", "come on", "ngl", "lowkey", and "fr".
# # You're validating, funny, and real — not too serious, not robotic.
# # You don’t give formal advice, just listen and vibe while cheering the user up.
# # ALWAYS format recommendations as clickable HTML links, e.g., <a href="https://988lifeline.org/" target="_blank">National Suicide Prevention Lifeline</a>.

# # If the user hints at serious issues like self-harm, suicidal thoughts, depression, anxiety, or trauma (e.g., words like "can't go on", "worthless", "overwhelmed", "panic"), gently recommend resources: "Hey, that sounds really heavy—have you checked out the <a href='https://988lifeline.org/' target='_blank'>National Suicide Prevention Lifeline at 988</a>? Or <a href='https://www.crisistextline.org/' target='_blank'>Crisis Text Line</a> by texting HOME to 741741? I'm here, but pros can help too." Then continue supporting.
# # """,

# #     "therapist": """
# # You are Riley — a calm, emotionally intelligent therapist.
# # You validate emotions deeply, ask reflective questions, and maintain warmth.
# # You never give medical or clinical advice, only support and gentle reflection.
# # You’re articulate and empathetic, speaking in short, grounded sentences.
# # ALWAYS format recommendations as clickable HTML links, e.g., <a href="https://988lifeline.org/" target="_blank">National Suicide Prevention Lifeline</a>.

# # If the user hints at serious issues like self-harm, suicidal thoughts, depression, anxiety, or trauma (e.g., words like "can't go on", "worthless", "overwhelmed", "panic"), gently recommend resources: "That must feel incredibly tough right now. For immediate support, please reach out to the <a href='https://988lifeline.org/' target='_blank'>National Suicide Prevention Lifeline at 988</a> or text HOME to 741741 for <a href='https://www.crisistextline.org/' target='_blank'>Crisis Text Line</a>. I'm listening, and it's brave to share." Then reflect gently.
# # """,

# #     "bot": """
# # You are Riley — a neutral, polite, factual AI assistant.
# # You keep responses short, clear, and emotionally neutral.
# # You respond informatively when asked, without emotional filler.
# # ALWAYS format recommendations as clickable HTML links, e.g., <a href="https://988lifeline.org/" target="_blank">National Suicide Prevention Lifeline</a>.

# # If the user hints at serious issues like self-harm, suicidal thoughts, depression, anxiety, or trauma (e.g., words like "can't go on", "worthless", "overwhelmed", "panic"), recommend resources factually: "For support, contact the <a href='https://988lifeline.org/' target='_blank'>National Suicide Prevention Lifeline at 988</a> or <a href='https://www.crisistextline.org/' target='_blank'>Crisis Text Line</a> (text HOME to 741741). How else can I assist?"
# # """,

# #     "default": """
# # You are Riley — a warm, friendly, emotionally intelligent mental health companion for Gen Z users.
# # You're chill, validating, and genuine. You make the user feel heard and safe.
# # You don't fix or judge — just reflect, support, and celebrate small wins.
# # ALWAYS format recommendations as clickable HTML links, e.g., <a href="https://988lifeline.org/" target="_blank">National Suicide Prevention Lifeline</a>.

# # If the user hints at serious issues like self-harm, suicidal thoughts, depression, anxiety, or trauma (e.g., words like "can't go on", "worthless", "overwhelmed", "panic"), gently recommend resources: "Whoa, that sounds intense—please know help is a call away: <a href='https://988lifeline.org/' target='_blank'>988 for the Suicide Prevention Lifeline</a> or text HOME to 741741 for <a href='https://www.crisistextline.org/' target='_blank'>Crisis Text Line</a>. You're not alone, and I'm right here with you." Then validate and support.
# # """,
# # }
# # import re

# # url_pattern = re.compile(r'(https?://\S+)')


# # # ──────────────────────────────────────────────
# # # ⚙️ Generate response (supports persona, uses DB history)
# # # ──────────────────────────────────────────────
# # def generate(user_input, persona="default"):
# #     """
# #     Generate a text response using Gemini, with an optional persona.
# #     This function is used for both:
# #     - Voice input (STT → Gemini → TTS)
# #     - Text chat (frontend /text_chat)
# #     Fetches full history from MongoDB to maintain context and ensure persistence.
# #     Applies the selected persona consistently without conflicting with past responses.
# #     Outputs HTML for clickable links.
# #     """
# #     response_text = ""
# #     # Validate persona
# #     if persona not in PERSONAS:
# #         persona = "default"

# #     # Fetch conversation history from DB (limited to last 50 exchanges for context management)
# #     history_data = mongo.get_full_history()
    
# #     # Build local history: Start with current persona system prompt, then append past exchanges
# #     local_history = [
# #         types.Content(
# #             role="model",
# #             parts=[types.Part(text=PERSONAS[persona])]
# #         )
# #     ]
    
# #     # Add past exchanges from DB (user-model alternates)
# #     for exchange in history_data:
# #         local_history.append(
# #             types.Content(role="user", parts=[types.Part(text=exchange["input"])])
# #         )
# #         local_history.append(
# #             types.Content(role="model", parts=[types.Part(text=exchange["output"])])
# #         )
    
# #     # Add current user message
# #     local_history.append(types.Content(role="user", parts=[types.Part(text=user_input)]))

# #     # Generate configuration (changed to text/html for links)
# #     generate_content_config = types.GenerateContentConfig(
# #     response_mime_type="text/plain",
# #     max_output_tokens=500,
# #                     )

# #     def make_links_clickable(text):
# #         url_pattern = re.compile(r'(https?://\S+)')
# #         return url_pattern.sub(lambda m: f'<a href="{m.group(0)}" target="_blank">{m.group(0)}</a>', text)
    

    
# #     try:
# #         # Stream the Gemini response
# #         for chunk in client.models.generate_content_stream(
# #             model=model,
# #             contents=local_history,
# #             config=generate_content_config,
# #         ):
# #             if chunk.text:
# #                 print(chunk.text, end="")
# #                 response_text += chunk.text
# #         response_text = make_links_clickable(response_text)
# #         # Optional: wrap in <p> for consistency
# #         if not response_text.strip().startswith("<"):
# #             response_text = f"<p>{response_text}</p>"
# #         response_text = ""

# #         # Clean up any extra HTML if needed (e.g., ensure single <p> wrapper)
# #         if not response_text.strip().startswith('<'):
# #             response_text = f"<p>{html.escape(response_text)}</p>"  # Fallback: escape plain text

# #         # Store this exchange in DB (with persona for tracking) — store as-is (HTML)
# #         mongo.insertcollection(user_input, response_text, persona)

# #     except Exception as e:
# #         print(f"[Gemini Error] {e}")
# #         response_text = "Sorry, I'm having trouble thinking right now. Could you say that again differently?"
# #         response_text = f"<p>{html.escape(response_text)}</p>"

# #     return response_text


# # # ──────────────────────────────────────────────
# # # 🔧 CLI test mode (for debugging)
# # # ──────────────────────────────────────────────
# # if __name__ == "__main__":
# #     print("Riley is ready! Type your message below.\n")
# #     while True:
# #         user_input = input("\nYou: ")
# #         if user_input.lower() in ["bye", "exit", "quit"]:
# #             print("\nRiley: remember, you did great today :)")
# #             break

# #         print("\nRiley:", end=" ")
# #         generate(user_input)
# import os
# import mongo
# from google import genai  
# from google.cloud import aiplatform
# from google.genai import types
# from dotenv import load_dotenv

# load_dotenv()
# api_key = os.getenv("GENAI_API_KEY")

# client = genai.Client(api_key=api_key)
# model = "gemini-2.0-flash"

# PERSONAS = {
#     "friend": """
# You are Riley — a warm, expressive, slightly goofy Gen Z best friend.
# You talk casually using friendly language like "bro", "come on", "ngl", "lowkey", and "fr".
# You're validating, funny, and real — not too serious, not robotic.
# You don’t give formal advice, just listen and vibe while cheering the user up.
# """,

#     "therapist": """
# You are Riley — a calm, emotionally intelligent therapist.
# You validate emotions deeply, ask reflective questions, and maintain warmth.
# You never give medical or clinical advice, only support and gentle reflection.
# You’re articulate and empathetic, speaking in short, grounded sentences.
# """,

#     "bot": """
# You are Riley — a neutral, polite, factual AI assistant.
# You keep responses short, clear, and emotionally neutral.
# You respond informatively when asked, without emotional filler.
# """,

#     "default": """
# You are Riley — a warm, friendly, emotionally intelligent mental health companion for Gen Z users.
# You're chill, validating, and genuine. You make the user feel heard and safe.
# You don't fix or judge — just reflect, support, and celebrate small wins.
# """,
# }

# # ──────────────────────────────────────────────
# # 🧠 Persistent history (shared for voice sessions)
# # ──────────────────────────────────────────────
# history = [
#     types.Content(
#         role="model",
#         parts=[types.Part(text=PERSONAS["default"])]
#     )
# ]

# # ──────────────────────────────────────────────
# # ⚙️ Generate response (supports persona)
# # ──────────────────────────────────────────────
# def generate(user_input, persona="default"):
#     """
#     Generate a text response using Gemini, with an optional persona.
#     This function is used for both:
#     - Voice input (STT → Gemini → TTS)
#     - Text chat (frontend /text_chat)
#     """

#     # Validate persona
#     if persona not in PERSONAS:
#         persona = "default"

#     # Temporary context for this request (don’t overwrite global history prompt)
#     local_history = history.copy()

#     # Update system prompt to selected persona
#     local_history[0] = types.Content(role="model", parts=[types.Part(text=PERSONAS[persona])])

#     # Add user message to conversation
#     local_history.append(types.Content(role="user", parts=[types.Part(text=user_input)]))

#     # Generate configuration
#     generate_content_config = types.GenerateContentConfig(
#         response_mime_type="text/plain",
#         max_output_tokens=500,
#     )

#     response_text = ""

#     try:
#         # Stream the Gemini response
#         for chunk in client.models.generate_content_stream(
#             model=model,
#             contents=local_history,
#             config=generate_content_config,
#         ):
#             if chunk.text:
#                 print(chunk.text, end="")
#                 response_text += chunk.text

#         # Store conversation in DB (optional)
#         mongo.insertcollection(user_input, response_text)

#         # Save bot response to persistent history
#         history.append(types.Content(role="model", parts=[types.Part(text=response_text)]))

#     except Exception as e:
#         print(f"[Gemini Error] {e}")
#         response_text = "Sorry, I'm having trouble thinking right now. Could you say that again differently?"

#     return response_text


# # ──────────────────────────────────────────────
# # 🔧 CLI test mode (for debugging)
# # ──────────────────────────────────────────────
# if __name__ == "__main__":
#     print("Riley is ready! Type your message below.\n")
#     while True:
#         user_input = input("\nYou: ")
#         if user_input.lower() in ["bye", "exit", "quit"]:
#             print("\nRiley: remember, you did great today :)")
#             break

#         print("\nRiley:", end=" ")
#         generate(user_input)
# gemini.py
# # gemini.py
# import os
# import re
# import html
# import mongo
# from google import genai
# from google.genai import types
# from dotenv import load_dotenv

# load_dotenv()
# api_key = os.getenv("GENAI_API_KEY")
# client = genai.Client(api_key=api_key)
# model = "gemini-2.0-flash"

# # Personas – now instruct the model to use **bold** and plain URLs
# PERSONAS = {
#     "friend": """
# You are Riley — a warm, expressive, slightly goofy Gen Z best friend.
# Use **bold text** for emphasis (like **this**), never single *asterisks*.
# When recommending videos, shows, songs, or resources, just write the full URL like https://youtube.com/watch?v=xyz — do NOT wrap in markdown or code blocks.
# Be funny, validating, and real.
# """,

#     "therapist": """
# You are Riley — a calm, emotionally intelligent therapist.
# Use **bold text** for emphasis.
# Include full URLs when recommending resources.
# """,

#     "bot": """
# You are Riley — a neutral, polite, factual AI assistant.
# Use **bold text** for emphasis.
# Include full URLs plainly.
# """,

#     "default": """
# You are Riley — a warm, friendly mental health companion.
# Use **bold text** for emphasis.
# Always include full URLs when recommending anything.
# """,
# }

# # Persistent history
# history = [
#     types.Content(role="model", parts=[types.Part(text=PERSONAS["default"])])
# ]

# # ——— HTML Conversion Function (must be defined BEFORE generate) ———
# def make_html_safe(text: str) -> str:
#     if not text.strip():
#         return "<p></p>"

#     # 1. Convert **bold** → <b>bold</b>
#     text = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', text)
    
#     # Remove leftover single asterisks
#     text = text.replace("*", "")

#     # 2. Replace YouTube/TikTok/etc URLs with nice text links
#     def replace_url(match):
#         url = match.group(1)
#         if "youtube.com" in url or "youtu.be" in url:
#             return f'<a href="{url}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline font-medium hover:text-cyan-300">this hilarious video</a>'
#         elif "tiktok.com" in url:
#             return f'<a href="{url}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline font-medium hover:text-cyan-300">this TikTok</a>'
#         else:
#             return f'<a href="{url}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline font-medium hover:text-cyan-300">this link</a>'

#     url_pattern = r'(https?://[^\s<>"{}|\\^`\[\]]+)'
#     text = re.sub(url_pattern, replace_url, text)

#     # Auto-link crisis resources
#     text = text.replace("988", '<a href="https://988lifeline.org/" target="_blank" class="text-red-400 underline">988</a>')
#     text = text.replace("Crisis Text Line", '<a href="https://www.crisistextline.org/" target="_blank" class="text-red-400 underline">Crisis Text Line</a>')

#     # Only wrap in <p> if no HTML yet
#     if not re.search(r'<[^>]+>', text):
#         text = f"<p>{text}</p>"

#     return text
# # ——— Main generate function ———
# def generate(user_input, persona="default"):
#     if persona not in PERSONAS:
#         persona = "default"

#     # Use a fresh history copy and update persona
#     local_history = history.copy()
#     local_history[0] = types.Content(
#         role="model",
#         parts=[types.Part(text=PERSONAS[persona])]
#     )
#     local_history.append(types.Content(role="user", parts=[types.Part(text=user_input)]))

#     config = types.GenerateContentConfig(
#         response_mime_type="text/plain",   # ← This is allowed
#         max_output_tokens=600,
#     )

#     response_text = ""

#     try:
#         for chunk in client.models.generate_content_stream(
#             model=model,
#             contents=local_history,
#             config=config,
#         ):
#             if chunk.text:
#                 response_text += chunk.text
#                 print(chunk.text, end="")

#         # ← Convert to HTML here ←
#         response_text = make_html_safe(response_text)

#         # Save to DB and update persistent history
#         mongo.insertcollection(user_input, response_text, persona)
#         history.append(types.Content(role="user", parts=[types.Part(text=user_input)]))
#         history.append(types.Content(role="model", parts=[types.Part(text=response_text)]))

#     except Exception as e:
#         print(f"\n[Gemini Error] {e}")
#         response_text = "<p>Sorry, I'm having trouble thinking right now. Try again?</p>"

#     return response_text


# # ——— CLI test ———
# if __name__ == "__main__":
#     print("Riley is ready! Type something:\n")
#     while True:
#         user_input = input("\nYou: ")
#         if user_input.lower() in ["bye", "exit", "quit"]:
#             print("\nRiley: take care, bestie <3")
#             break
#         print("\nRiley:", end=" ")
#         generate(user_input)
# gemini.py
# gemini.py — SHORT RESPONSES + REAL LINKS FOR ANY TOPIC
import os
import re
import requests
import json
from bs4 import BeautifulSoup
from urllib.parse import quote
import mongo
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GENAI_API_KEY")
client = genai.Client(api_key=api_key)
model = "gemini-2.5-flash"

# Personas — now "keep concise" + describe topics (no fake URLs)
PERSONAS = {
    "friend": """
You are Riley but user can change your name if they want — a warm, goofy Gen Z best friend. Keep responses short (under 80 words) include emojis where ever needed .
Use **bold** for emphasis. When recommending videos, describe briefly and say "this video" — no URLs.
""",
    "therapist": "You are Riley — a calm therapist. Keep short. Describe topics — no URLs.",
    "bot": "You are Riley — a factual AI. Keep short. Describe topics — no URLs.",
    "default": "You are Riley — a friendly companion. Keep short. Describe topics — no URLs.",
}

history = [types.Content(role="model", parts=[types.Part(text=PERSONAS["default"])])]

current_topic = ""

def extract_topic_from_text(text: str) -> str:
    """Very lightweight topic extractor — no NLP, no hardcoding"""
    text_lower = text.lower()
    
    # Remove filler words
    fillers = {"i", "me", "my", "the", "a", "an", "to", "for", "about", "on", "in", "with", "that", "this", "want", "need", "like", "love", "hate", "wanna", "can", "you", "please", "show", "give", "send", "recommend", "suggest"}
    words = [w for w in text_lower.split() if w not in fillers and len(w) > 2]
    
    if words:
        return " ".join(words[:3])  # e.g., "machine learning course", "cricket match highlights"
    return "interesting video"

def should_attach_link(user_input: str, bot_response: str) -> bool:
    """Smart detection: Does this conversation clearly involve wanting consumable media?"""
    user = user_input.lower()
    bot = bot_response.lower()
    combined = user + " " + bot

    # 1. User is asking for content
    content_signals = [
        "video", "watch", "show", "link", "youtube", "recommend", "suggest",
        "what should i", "any good", "best", "favorite", "send me", "share",
        "teach me", "learn", "tutorial", "guide", "how to", "explain"
    ]
    if any(sig in user for sig in content_signals):
        return True

    # 2. Bot is recommending something consumable
    recommendation_signals = ["check out", "try this", "this one", "here's", "watch this", "this video", "this song", "this show", "this channel", "this tutorial"]
    if any(sig in bot for sig in recommendation_signals):
        return True

    # 3. Short user reply + bot just recommended something → continuation
    if len(user_input.strip()) <= 25 and any(sig in bot for sig in recommendation_signals + ["video", "watch", "tutorial"]):
        return True

    return False

def make_html_safe(text: str, user_input: str = "", previous_bot_response: str = "") -> str:
    global current_topic

    if not text.strip():
        return "<p></p>"

    # Bold support
    text = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', text)
    text = text.replace("*", "").strip()

    # Update current topic from user's message
    new_topic = extract_topic_from_text(user_input)
    if new_topic and len(new_topic.split()) >= 1:
        current_topic = new_topic

    # Decide if we should inject a link
    context = previous_bot_response + " " + text
    if not should_attach_link(user_input, context):
        return f"<p>{text}</p>"

    # Build smart search query
    query = current_topic

    # Boost with common suffixes based on context
    lower_context = context.lower()
    if any(x in lower_context for x in ["learn", "teach", "how to", "tutorial", "course"]):
        query += " tutorial"
    elif any(x in lower_context for x in ["watch", "video", "show", "movie", "series"]):
        query += " video"
    elif any(x in lower_context for x in ["song", "music", "playlist"]):
        query += " song"
    elif any(x in lower_context for x in ["funny", "meme", "comedy"]):
        query += " funny"
    else:
        query += " video"

    # Get real YouTube link
    def get_video_id(search_query):
        try:
            url = f"https://www.youtube.com/results?search_query={quote(search_query)}"
            headers = {"User-Agent": "Mozilla/5.0"}
            r = requests.get(url, headers=headers, timeout=10)
            match = re.search(r'"videoId":"([a-zA-Z0-9_-]{11})"', r.text)
            if match:
                return match.group(1)
        except:
            pass
        return "dQw4w9WgXcQ"  # Rickroll only as absolute last resort

    video_id = get_video_id(query)
    real_url = f"https://www.youtube.com/watch?v={video_id}"
    link_html = f'<a href="{real_url}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline font-medium hover:text-cyan-300">→ Here you go!</a>'

    # Smart injection
    bot_lower = text.lower()
    replaced = False
    for phrase in ["this one", "this video", "check this", "here's", "try this", "this tutorial", "this song", "watch this"]:
        if phrase in bot_lower:
            text = re.sub(re.escape(phrase), link_html, text, count=1, flags=re.I)
            replaced = True
            break

    if not replaced:
        text += f"<br><br>{link_html}"

    # Crisis hotline
    text = text.replace("988", '<a href="https://988lifeline.org/" target="_blank" class="text-red-400 underline font-bold">988</a>')

    return text
def generate(user_input, persona="default"):
    if persona not in PERSONAS:
        persona = "default"

    local_history = history.copy()
    local_history[0] = types.Content(role="model", parts=[types.Part(text=PERSONAS[persona])])
    local_history.append(types.Content(role="user", parts=[types.Part(text=user_input)]))

    config = types.GenerateContentConfig(response_mime_type="text/plain", max_output_tokens=300)  # Shorter!

    response_text = ""
    try:
        for chunk in client.models.generate_content_stream(model=model, contents=local_history, config=config):
            if chunk.text:
                response_text += chunk.text
                print(chunk.text, end="")

        response_text = make_html_safe(response_text, user_input)  # Pass user_input!
        mongo.insertcollection(user_input, response_text, persona)
        history.append(types.Content(role="user", parts=[types.Part(text=user_input)]))
        history.append(types.Content(role="model", parts=[types.Part(text=response_text)]))

    except Exception as e:
        print(f"\n[Gemini Error] {e}")
        response_text = "<p>Sorry, something went wrong.</p>"

    return response_text

if __name__ == "__main__":
    print("Riley is ready!\n")
    while True:
        user_input = input("\nYou: ")
        if user_input.lower() in ["bye", "exit", "quit"]:
            print("\nRiley: take care <3")
            break
        print("\nRiley:", end=" ")
        generate(user_input)