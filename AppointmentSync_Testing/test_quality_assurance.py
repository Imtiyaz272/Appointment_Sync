import os
import subprocess
import time

# Folder to save SQM reports
os.makedirs("sqm_reports", exist_ok=True)
report_path = os.path.join("sqm_reports", "quality_assurance.txt")

# Define your actual test script filenames
scripts = [
    "test_student_ai_message.py",
    "test_faculty_availability.py"
]

def log_message(msg):
    """Write both to console and report"""
    print(msg)
    with open(report_path, "a", encoding="utf-8") as f:
        f.write(msg + "\n")

def run_script(script_name):
    """Run each test script using subprocess"""
    try:
        start_time = time.strftime("%H:%M:%S")
        log_message(f"\n🧩 Running script: {script_name} (Start: {start_time})")

        result = subprocess.run(["python", script_name], capture_output=True, text=True)

        if result.returncode == 0:
            log_message(f"✅ PASS: {script_name}")
        else:
            log_message(f"❌ FAIL: {script_name}")
            log_message(f"Output:\n{result.stdout}")
            log_message(f"Error:\n{result.stderr}")

        end_time = time.strftime("%H:%M:%S")
        log_message(f"🕒 Finished: {script_name} (End: {end_time})\n")

    except Exception as e:
        log_message(f"⚠️ Error running {script_name}: {str(e)}")


if __name__ == "__main__":
    print("\n🧠 SQM Stage 2 — Quality Assurance Validation\n")
    open(report_path, "w").close()  # Clear old report

    for script in scripts:
        if os.path.exists(script):
            run_script(script)
        else:
            log_message(f"❌ Missing script: {script}")

    print("\n✅ Quality Assurance Validation Complete — see sqm_reports/quality_assurance.txt\n")
