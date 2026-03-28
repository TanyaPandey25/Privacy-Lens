from flask import Flask, request, jsonify
from flask_cors import CORS

app=Flask(__name__)
CORS(app)

r_k=["data", "track", "collect", "share", "cookies", "third-party", "sell", "personal information"]
d_p=["only", "hurry", "limited time", "act now", "last chance", "don't miss out", "exclusive", "offer expires", "while supplies last"]

@app.route("/analyze", methods=["POST"])
def analyze():
    # converting input text to lower case for case-insensitive matching
    text = request.json.get("text", "").lower()
    risks = []

    # Combining both lists of keywords for easier checking                  
    all_keywords = r_k + d_p
    
    for word in all_keywords:
        
        if word.lower() in text:
            risks.append(word.lower()) 

    # Removing duplicates
    risks = list(set(risks))
    
    # Score calculation
    if len(risks) > 6:
        score = "HIGH"
    elif len(risks) > 2:
        score = "MEDIUM"
    else:
        score = "LOW"
    
    summary = f"Found {len(risks)} potential privacy risks or dark patterns."
    tips = ["Check cookies settings", "Read the privacy policy carefully", "Don't rush into 'limited time' offers"]
    
    return jsonify({
        "summary": summary,
        "risks": risks,
        "score": score,
        "tips": tips
    })
  
    # def analyze():
    text = request.json.get("text", "").lower()
    risks = []
    for risk in r_k:
        if risk in text:
            risks.append(risk)
    for dark in d_p:
        if dark in text:
            risks.append(dark)
    risks = list(set(risks))
    
    if len(risks) >6:
        score="HIGH"
    elif len(risks) > 2:
        score = "MEDIUM"
    else:
        score="LOW"
    
    summary = "This website may collect and use your data ."
    
    tips=["Check cookies" , "Check privacy permissions"]
    
    return jsonify({
    "summary": summary,
    "risks": risks,
    "score": score,
    "tips": tips
    })

    
if __name__=="__main__":
    app.run(debug=True,port=5000)