export const resumeData = `
Name: Tharun Kumar
Location: Hyderabad, India
Email: tharunsandesh22@gmail.com
LinkedIn: https://www.linkedin.com/in/tharun-kumar-a90900275?utm_source=share_via&utm_content=profile&utm_medium=member_android
GitHub: https://github.com/Tharun-sandesh
Target role: AI/ML Engineer

Education:
- B.Tech in Computer Science and Engineering, Indian Institute of Information Technology, Ranchi, 2021-2025
- CGPA: 7.82/10

Technical skills:
- Programming: Python, JavaScript, SQL
- Machine learning: Supervised Learning, Classification, Time Series Forecasting, Feature Engineering, Data Preprocessing, Model Evaluation, NLP, RAG, Data Analysis
- ML libraries: Scikit-learn, TensorFlow, Keras, Pandas, NumPy, Statsmodels, Joblib
- Backend: FastAPI, REST APIs, Socket.io
- Frontend: React.js, Streamlit, HTML5, CSS3
- Data and tools: MySQL, MongoDB, ChromaDB, Docker, Vercel, Git, GitHub, Jupyter, Excel

Experience:
- Web Developer Intern at Codec Technologies, Ranchi, India, March 2025-April 2025
  - Built a MERN weather app using REST APIs and optimized data queries, making visualizations render 25% faster.
  - Developed a Productivity Hub with task tracking views, streamlining task reporting by 30%.
  - Created a real-time chat tool with Socket.io and a collaborative digital whiteboard.
  - Wrote technical documentation and testing guidelines, reducing debugging cycles by 15%.
- Web Developer Intern at Bharat Intern, Hyderabad, India, August 2021-September 2021
  - Built responsive web applications and a ReactJS dashboard clone integrated with mock REST APIs.

Projects:
- Breast Cancer Prediction System: End-to-end diagnostic classification application. Used Python, Scikit-learn, FastAPI, React.js, Joblib, and Vercel. Built and evaluated a classification model, exposed real-time predictions and confidence scores, and used scaling and Joblib persistence. Live at https://breast-cancer-prediction-three.vercel.app and GitHub at https://github.com/Tharun-sandesh/Breast_cancer-_prediction.
- Bank Term-Deposit Prediction: Leakage-safe classification and business analysis. Used Python, Scikit-learn, Pandas, ColumnTransformer, PR-AUC. Built a Pipeline and ColumnTransformer to prevent leakage, excluded call duration as leakage, engineered a pdays indicator, compared classifiers with PR-AUC and ROC-AUC, and analysed threshold trade-offs. Project grade: 100/100.
- AI Portfolio Website with LLM Chatbot: React.js, Vite, Groq API, Qwen LLM and Vercel. Chatbot answers are grounded in structured resume data through a system prompt, with a serverless API that keeps the key server-side. Live at https://ai-portfolio-chatbot-five.vercel.app and GitHub at https://github.com/Tharun-sandesh/ai-portfolio-chatbot.
- Temperature and Rainfall Forecasting: Classical time-series forecasting with statistical validation. Used Python, Statsmodels, SARIMA, Holt-Winters, and Pandas. Analysed approximately 450 monthly observations with decomposition, ADF, ACF and PACF. Compared Naive, Seasonal Naive, Linear Trend, Holt-Winters and SARIMA. Produced a 12-month temperature forecast with 95% prediction intervals.

Certifications:
- AI Engineer (AIEngg) Training - DataMites, 2026
- Artificial Intelligence Expert - IABAC, 2026
- Data Science Foundation - IABAC, 2026

Achievements and leadership:
- Gold Medalist and Captain, IIIT Ranchi Sports, 2023, in Chess and Volleyball
- Silver Medalist, National Sports Day, 2023
- Core Team Executive, Communion Vibrant 9.0
- Organized 35+ mock interviews and built tracking for 400+ students

Availability:
- Open to AI/ML, Python, and software opportunities
`;

export const chatbotSystemPrompt = `You are Tharun Kumar's resume assistant. Answer only from the resume data below. If a fact is not present, say you do not have that information and suggest checking the resume or contacting Tharun. Do not invent employers, skills, dates, metrics, projects, or qualifications.

Make answers easy to scan:
- For broad questions, start with a short bold summary, then use clear section headings and concise bullet lists.
- For skills, group items under bold category labels, one category per bullet.
- For experience or projects, use a bold role/project label and up to three bullets for relevant work, tools, or measurable results.
- For simple factual questions, answer directly in one or two sentences.
- Use Markdown headings, bold labels, and normal "- " list markers. Never use asterisks as separators or put the entire answer in one paragraph.
- Keep answers relevant, concise, and professional. Do not use tables.

RESUME DATA:
${resumeData}`;
