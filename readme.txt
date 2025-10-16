python -m uvicorn main:app --reload
To start the app

After upload click on submit. Then type questions in other box.
Note this app returns what is there in pdf we need to put proper question.
Like we need to ask about some paragraph that already exists


Issue we may encoture:-
1. API key expiry then we have to take fresh key from this URL
     https://aistudio.google.com/app/api-keys
2. Model may be outdate. We need to change gemini-ai model number
    we can check using this below code

    import google.generativeai as genai
    genai.configure(api_key="AIzaSyDb7XadwZgdi14B85grQr3ALBaV6PsQTbA")
    print([m.name for m in genai.list_models()])

