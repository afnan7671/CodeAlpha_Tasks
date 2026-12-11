"""Transparent, rule-based resume and job-description skill matching.

This is a learning/demo heuristic, not an employer ATS and not an AI model.
Extend SKILLS to support additional roles, domains, and synonyms.
"""
import re

SKILLS = (
    "Python", "Java", "C#", "C++", "JavaScript", "TypeScript", "HTML5", "CSS3",
    "React", "Node.js", "Flask", "Django", "REST API", "SQL", "MySQL",
    "PostgreSQL", "MongoDB", "Firebase", "AWS", "Azure", "Docker",
    "Kubernetes", "Git", "GitHub", "Linux", "TensorFlow", "PyTorch",
    "scikit-learn", "NLP", "Machine Learning", "Deep Learning",
    "Data Analysis", "Pandas", "NumPy", "Excel", "Power BI", "Tableau",
    "Selenium", "pytest", "Agile", "Communication", "Problem Solving",
)


def _pattern_for(skill: str) -> re.Pattern:
    escaped = re.escape(skill).replace(r"\ ", r"\s+")
    return re.compile(r"(?<![\w])" + escaped + r"(?![\w])", re.IGNORECASE)


_SKILL_PATTERNS = {skill: _pattern_for(skill) for skill in SKILLS}


def extract_skills(text: str) -> list[str]:
    """Return recognized skills in the same stable order as SKILLS."""
    if not text:
        return []
    return [skill for skill, pattern in _SKILL_PATTERNS.items() if pattern.search(text)]


def analyze_resume(resume_text: str, job_description: str) -> dict:
    resume_skills = extract_skills(resume_text)
    required_skills = extract_skills(job_description)

    matched = [skill for skill in required_skills if skill in resume_skills]
    missing = [skill for skill in required_skills if skill not in resume_skills]

    # Score only the skills identified in the supplied job description.
    # If none are recognized, avoid presenting a misleading percentage.
    score = round((len(matched) / len(required_skills)) * 100) if required_skills else None

    return {
        "score": score,
        "resume_skills": resume_skills,
        "required_skills": required_skills,
        "matched_skills": matched,
        "missing_skills": missing,
        "word_count": len(resume_text.split()),
        "has_job_skills": bool(required_skills),
    }
