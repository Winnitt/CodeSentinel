import json
import subprocess
import tempfile


def run_bandit(file_path: str):
    """
    Run Bandit against uploaded Python file.
    """

    output_file = tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".json"
    )

    try:
        subprocess.run(
            [
                "bandit",
                "-r",
                file_path,
                "-f",
                "json",
                "-o",
                output_file.name,
            ],
            capture_output=True,
            text=True,
        )

        with open(output_file.name, "r") as f:
            return json.load(f)

    except Exception as e:
        return {
            "error": str(e)
        }