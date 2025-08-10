# Simple risk scoring skeleton
from flask import Flask, request, jsonify
app = Flask(__name__)

@app.route('/api/evaluate_change', methods=['POST'])
def evaluate_change():
    payload = request.json
    # Steps: RAG -> features -> ML model -> Gemini explain
    score = 0.72
    explanation = "Historical changes on dependent CI caused outages 2/5 times; vendor bulletin warns of instability."
    return jsonify({'risk_score': score, 'explanation': explanation, 'recommended_window': '2025-09-13T02:00:00Z'})

if __name__ == '__main__':
    app.run(port=8090)
