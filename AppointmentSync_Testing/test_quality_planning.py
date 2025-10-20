from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from webdriver_manager.chrome import ChromeDriverManager
import time, os

def test_quality_planning():
    print("\n🧩 SQM Stage 1 — Quality Planning Validation\n")

    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
    driver.maximize_window()
    wait = WebDriverWait(driver, 15)

    urls = [
        "http://localhost:3000/login",
        "http://localhost:3000/dashboard/student/book",
        "http://localhost:3000/dashboard/student/messages",
        "http://localhost:3000/dashboard/student/settings"
    ]

    os.makedirs("sqm_reports", exist_ok=True)
    report_file = open("sqm_reports/quality_planning.txt", "w", encoding="utf-8")

    for url in urls:
        try:
            driver.get(url)
            WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.TAG_NAME, "body")))
            print(f"✅ Page loaded successfully: {url}")
            report_file.write(f"[PASS] {url}\n")
        except Exception as e:
            print(f"❌ Failed to load: {url}")
            report_file.write(f"[FAIL] {url} → {str(e)}\n")

    driver.quit()
    report_file.close()
    print("\n✅ Quality Planning Check Completed — see sqm_reports/quality_planning.txt\n")

if __name__ == "__main__":
    test_quality_planning()
