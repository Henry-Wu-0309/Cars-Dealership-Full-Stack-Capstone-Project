import json
import nltk
from flask import Flask
from nltk.sentiment import SentimentIntensityAnalyzer

# Ensure vader_lexicon is downloaded
try:
    nltk.data.find('sentiment/vader_lexicon.zip')
except (LookupError, IndexError):
    nltk.download('vader_lexicon', quiet=True)

app = Flask("Sentiment Analyzer")
sia = SentimentIntensityAnalyzer()


@app.get('/')
def home():
    return "Welcome to the Sentiment Analyzer. Use /analyze/<text> to get the sentiment."


@app.get('/analyze/<path:input_txt>')
def analyze_sentiment(input_txt):
    scores = sia.polarity_scores(input_txt)
    pos = float(scores['pos'])
    neg = float(scores['neg'])
    neu = float(scores['neu'])
    compound = float(scores['compound'])

    if compound >= 0.05:
        res = "positive"
    elif compound <= -0.05:
        res = "negative"
    else:
        res = "neutral"

    # Fallback to pos/neg/neu comparison if compound is near zero
    if res == "neutral":
        if neg > pos and neg > neu:
            res = "negative"
        elif pos > neg and pos > neu:
            res = "positive"

    return json.dumps({"sentiment": res})


if __name__ == "__main__":
    app.run(debug=True, port=5050)
