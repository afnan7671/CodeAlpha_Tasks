from io import BytesIO
from pathlib import Path

from docx import Document
from flask import Flask, render_template, request
from pypdf import PdfReader
from werkzeug.exceptions import RequestEntityTooLarge
from werkzeug.utils import secure_filename

from analyzer import analyze_resume

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024  # 5 MB
ALLOWED_EXTENSIONS = {".pdf", ".docx", ".txt"}


def allowed_file(filename: str) -> bool:
    return Path(filename).suffix.lower() in ALLOWED_EXTENSIONS


def extract_text(upload) -> str:
    """Read PDF, DOCX, or TXT content in memory; no uploaded file is saved."""
    extension = Path(upload.filename or "").suffix.lower()
    data = upload.read()
    if not data:
        raise ValueError("The uploaded file is empty.")

    if extension == ".pdf":
        reader = PdfReader(BytesIO(data))
        text = "\n".join(page.extract_text() or "" for page in reader.pages)
    elif extension == ".docx":
        document = Document(BytesIO(data))
        text = "\n".join(paragraph.text for paragraph in document.paragraphs)
    elif extension == ".txt":
        text = data.decode("utf-8-sig")
    else:
        raise ValueError("Unsupported file type.")

    if not text.strip():
        raise ValueError(
            "No readable text was found. For scanned PDFs, run OCR first "
            "or upload a text-based PDF/DOCX/TXT file."
        )
    return text


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/analyze")
def analyze():
    upload = request.files.get("resume")
    job_description = request.form.get("job_description", "").strip()

    if upload is None or not upload.filename:
        return render_template("index.html", error="Please choose a resume file."), 400
    if not allowed_file(upload.filename):
        return render_template(
            "index.html",
            error="Please upload a PDF, DOCX, or TXT file.",
        ), 400
    if len(job_description) < 20:
        return render_template(
            "index.html",
            error="Please paste a job description (at least 20 characters).",
        ), 400

    try:
        resume_text = extract_text(upload)
        result = analyze_resume(resume_text, job_description)
    except (ValueError, UnicodeDecodeError) as exc:
        return render_template("index.html", error=str(exc)), 400
    except Exception:
        app.logger.exception("Resume parsing failed")
        return render_template(
            "index.html",
            error="The file could not be parsed. Please try another document.",
        ), 400

    return render_template(
        "results.html",
        result=result,
        filename=secure_filename(upload.filename),
    )


@app.errorhandler(RequestEntityTooLarge)
def file_too_large(_error):
    return render_template(
        "index.html",
        error="The file is larger than 5 MB. Please upload a smaller file.",
    ), 413


if __name__ == "__main__":
    app.run(debug=False)
