import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()
# Put your Groq API key in the .env file
client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def generate_clos_from_text(text):
    prompt = f"""
You are an expert curriculum designer and educational AI system.Give only 5 top necessary CLOs

Your task is STRICT and IMPORTANT:

STEP 1: CLEANING
- Ignore all irrelevant content such as:
  * headings, formatting artifacts
  * repeated text
  * instructions, metadata, file noise
  * non-educational or unrelated content
- Extract ONLY meaningful academic course concepts and topics.

STEP 2: ANALYSIS
From the cleaned course content, identify:
- Core topics
- Key knowledge areas
- Practical skills
- Conceptual understanding expected from students

STEP 3: CLO GENERATION (CRITICAL)
Generate exactly 5 Course Learning Outcomes (CLOs) perfectly aligned with Bloom’s Taxonomy.
Each CLO MUST:
- Start with a clear, measurable action verb from Bloom's Taxonomy (e.g., Define, Explain, Apply, Analyze, Evaluate, Design).
- Specify the learning target or condition.
- Be highly academic and student-centered.
- Avoid vague verbs like "understand", "know", or "learn".

STEP 4: SKILLS EXTRACTION
List exactly 5 to 10 relevant technical and soft skills that students will gain from the course.

OUTPUT FORMAT (STRICT):

CLOs:
1. [Bloom Level] - ...
2. [Bloom Level] - ...
3. [Bloom Level] - ...
4. [Bloom Level] - ...
5. [Bloom Level] - ...

Skills:
- [Skill 1]
- [Skill 2]
- [Skill 3]
- [Skill 4]
- [Skill 5]

INPUT COURSE CONTENT:
{text}

IMPORTANT RULES:
- Do NOT include irrelevant or repeated text
- Do NOT add extra explanations
- Do NOT invent unrelated topics
- Keep output clean, structured, and academic
"""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    return response.choices[0].message.content