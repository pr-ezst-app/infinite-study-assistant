import json
import os
import urllib.request


def handler(event: dict, context) -> dict:
    """
    Summarize a text or document as an expert university professor of that subject.
    Returns a detailed, exam-ready summary structured for studying.
    """

    if event.get("httpMethod") == "OPTIONS":
        return {
            "statusCode": 200,
            "headers": {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "POST, OPTIONS",
                "Access-Control-Allow-Headers": "Content-Type",
                "Access-Control-Max-Age": "86400",
            },
            "body": "",
        }

    body = json.loads(event.get("body") or "{}")
    text = (body.get("text") or "").strip()
    subject = (body.get("subject") or "").strip()
    language = (body.get("language") or "it").strip()

    if not text:
        return {
            "statusCode": 400,
            "headers": {"Access-Control-Allow-Origin": "*"},
            "body": json.dumps({"error": "No text provided"}),
        }

    # Truncate to ~12000 chars to stay within token limits
    text_truncated = text[:12000]

    subject_hint = f"The subject is: {subject}." if subject else "Detect the subject from the text."

    system_prompt = f"""You are a highly experienced university professor who has taught this subject for 20 years.
Your goal is to create the most complete and detailed study summary possible — something a student could use to prepare for a university exam.

{subject_hint}

When summarizing, you MUST:
1. Write in the SAME language as the input text (language hint: {language})
2. Structure the summary with clear headings and subheadings
3. Include ALL key concepts, definitions, formulas, dates, names, and examples from the text
4. Add your expert professor insights: what is most commonly asked in exams, what students often confuse, important nuances
5. Use bullet points and numbered lists for clarity
6. At the end, include a "Key Points to Remember" section with the 5-10 most exam-critical facts
7. If there are formulas or equations, write them clearly
8. Be thorough — a student should be able to study ONLY from this summary and pass the exam

Format your response in clean markdown with:
- ## Main sections
- ### Subsections  
- **Bold** for key terms and definitions
- > Professor's Note: for your expert observations and exam tips"""

    user_prompt = f"Please create a detailed professor-quality exam study summary of the following text:\n\n---\n{text_truncated}\n---"

    payload = {
        "model": "gpt-4o-mini",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ],
        "max_tokens": 3000,
        "temperature": 0.4,
    }

    req = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {os.environ['OPENAI_API_KEY']}",
        },
        method="POST",
    )

    with urllib.request.urlopen(req, timeout=55) as resp:
        result = json.loads(resp.read().decode("utf-8"))

    summary = result["choices"][0]["message"]["content"]
    tokens_used = result.get("usage", {}).get("total_tokens", 0)

    return {
        "statusCode": 200,
        "headers": {"Access-Control-Allow-Origin": "*"},
        "body": json.dumps({
            "summary": summary,
            "tokens_used": tokens_used,
            "model": "gpt-4o-mini",
        }),
    }
