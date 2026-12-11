# Smart Resume Analyzer

A small Python + Flask web application that compares a resume with a pasted job description and reports recognized, matched, and missing skills.

## Features

- Upload a text-based PDF, DOCX, or TXT resume (maximum 5 MB).
- Paste a job description.
- Extract text from the uploaded document in memory.
- Detect skills from an editable built-in skill catalogue.
- Calculate a transparent skill-match percentage.
- Show matched skills, missing job-description skills, and skills found in the resume.
- Responsive interface built with HTML5, CSS3, and a little JavaScript.
- Unit tests for the analysis logic.

## Important limitation

This project uses **rule-based keyword matching**, not a trained machine-learning model or generative AI system. The percentage is only the proportion of recognized job-description skills also found in the resume. It is not a real ATS score, hiring prediction, or assessment of the candidate's experience. Scanned PDFs need OCR before upload. Update `SKILLS` in `analyzer.py` to support more technologies and job roles.

## Run locally

Requires Python 3.10 or newer.

```bash
cd python-resume-analyzer
python -m venv .venv
```

Activate the environment:

**Windows PowerShell**
```powershell
.venv\Scripts\Activate.ps1
```

**macOS / Linux**
```bash
source .venv/bin/activate
```

Install dependencies and start the app:

```bash
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000 in your browser.

## Run tests

```bash
python -m unittest discover -s tests -v
```

## Privacy and deployment

The application does not intentionally retain uploaded files after the request. Flask/Werkzeug may use temporary request storage internally; review your hosting environment's upload and temporary-file policies before handling sensitive resumes. For production deployment, add CSRF protection, authentication if needed, a production WSGI server, HTTPS, rate limiting, malware scanning, and appropriate privacy/retention controls. Do not deploy Flask's development server or debug mode publicly.
