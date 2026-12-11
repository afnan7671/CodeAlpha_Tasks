import unittest

from analyzer import analyze_resume, extract_skills


class AnalyzerTests(unittest.TestCase):
    def test_extract_skills(self):
        text = "Built APIs with Python, Flask, SQL, and React."
        self.assertEqual(
            extract_skills(text),
            ["Python", "Flask", "SQL", "React"],
        )

    def test_matching_score_and_missing_skills(self):
        result = analyze_resume(
            "Python developer with Flask and SQL experience.",
            "We need Python, Flask, Docker, and SQL skills.",
        )
        self.assertEqual(result["score"], 75)
        self.assertEqual(result["matched_skills"], ["Python", "Flask", "SQL"])
        self.assertEqual(result["missing_skills"], ["Docker"])

    def test_no_recognized_job_skills(self):
        result = analyze_resume("General profile text", "A friendly and motivated person.")
        self.assertIsNone(result["score"])
        self.assertFalse(result["has_job_skills"])

    def test_empty_resume(self):
        result = analyze_resume("", "Python and Java")
        self.assertEqual(result["resume_skills"], [])
        self.assertEqual(result["score"], 0)


if __name__ == "__main__":
    unittest.main()
