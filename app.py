from flask import Flask, request, jsonify, send_from_directory
import re

app = Flask(__name__, static_folder='.', static_url_path='')

answers = [
    {
        'patterns': [
            r'life story|life story in a few sentences|about your life',
        ],
        'reply': "I'm M. Likith Harsha, a final-year Electrical Engineering student at IIT ISM Dhanbad. Along with my core studies, I've developed strong skills in data analytics, SQL, Python, and Power BI through internships and projects. I enjoy solving real-world problems using data and continuously learning new technologies."
    },
    {
        'patterns': [r'superpower|#1 superpower|greatest strength'],
        'reply': "My greatest strength is analytical thinking. I can break down complex problems, identify patterns, and develop practical, data-driven solutions."
    },
    {
        'patterns': [r"top 3 areas|areas you(?:'d| would) like to grow|grow in"],
        'reply': "I want to grow in AI and data engineering, strengthen my business understanding, and further improve my leadership and communication skills."
    },
    {
        'patterns': [r'misconception|coworkers.*misconception|people sometimes think|misunderstand'],
        'reply': "People sometimes think I'm quiet or reserved, but I prefer listening first and contributing thoughtful solutions once I fully understand the situation."
    },
    {
        'patterns': [r'push your boundaries|push your limits|boundaries and limits|challenge myself'],
        'reply': "I continuously challenge myself by learning new technologies, solving difficult problems, and taking on projects outside my academic specialization."
    },
    {
        'patterns': [r'hello|hi|hey'],
        'reply': "Hello! I’m VoiceBot Buddy, ready to listen and answer your question. Ask me anything from the example questions above."
    }
]

compiled_answers = [
    {
        'patterns': [re.compile(pattern, re.IGNORECASE) for pattern in item['patterns']],
        'reply': item['reply']
    }
    for item in answers
]

@app.route('/api/answer', methods=['POST'])
def answer():
    data = request.get_json(silent=True) or {}
    question = data.get('question', '')
    reply = find_reply(question)
    return jsonify({'reply': reply})


def find_reply(question: str) -> str:
    normalized = question.strip()
    for item in compiled_answers:
        for pattern in item['patterns']:
            if pattern.search(normalized):
                return item['reply']
    return (
        "I’m here to help with the example questions shown above. "
        "Could you ask about my life story, my superpower, where I want to grow, "
        "what coworkers misunderstand, or how I push my boundaries?"
    )

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path: str):
    if not path or path == 'index.html':
        path = 'index.html'
    return send_from_directory('.', path)

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=False)
