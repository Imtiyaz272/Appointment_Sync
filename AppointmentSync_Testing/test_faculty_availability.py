# -*- coding: utf-8 -*-
import sys
sys.stdout.reconfigure(encoding='utf-8')
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
import time, os


# 🌈 Floating overlay UI for step visualization
def show_status_overlay(driver, text, color="#7c3aed", duration=2500):
    js = f"""
    try {{
        let old = document.getElementById('test-status-overlay');
        if (old) old.remove();
        let box = document.createElement('div');
        box.id = 'test-status-overlay';
        box.innerText = `{text}`;
        box.style.position = 'fixed';
        box.style.top = '20px';
        box.style.left = '50%';
        box.style.transform = 'translateX(-50%)';
        box.style.zIndex = '999999';
        box.style.background = '{color}';
        box.style.color = 'white';
        box.style.fontSize = '18px';
        box.style.padding = '10px 20px';
        box.style.borderRadius = '12px';
        box.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        box.style.transition = 'opacity 0.4s ease';
        document.body.appendChild(box);
        setTimeout(()=>{{ box.style.opacity='0'; box.remove(); }}, {duration});
    }} catch(e){{console.warn(e)}}
    """
    try:
        driver.execute_script(js)
    except:
        pass


# 🖱️ Click with JS (keeps logic same)
def click_js(driver, element, desc=""):
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    driver.execute_script("arguments[0].style.border='3px solid #7c3aed';", element)
    time.sleep(0.3)
    driver.execute_script("arguments[0].click();", element)
    print(f"✅ Clicked: {desc}")
    show_status_overlay(driver, f"✅ {desc}", "#10b981", 1600)
    time.sleep(1)


# Wait + Click helper
def wait_for_click(driver, xpath, desc, timeout=20):
    el = WebDriverWait(driver, timeout).until(EC.element_to_be_clickable((By.XPATH, xpath)))
    click_js(driver, el, desc)
    return el


# ------------------------- MAIN FUNCTION -------------------------
def test_faculty_availability_final():
    print("\n🏫 Faculty Automation: Login → Availability → Select Tuesday → Save → Logout\n")

    chrome_opts = Options()
    chrome_opts.add_argument("--start-maximized")
    chrome_opts.add_experimental_option("excludeSwitches", ["enable-logging"])
    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_opts)
    wait = WebDriverWait(driver, 25)

    os.makedirs("screenshots", exist_ok=True)
    driver.get("http://localhost:3000/login")

    try:
        # Step 1: Switch to Faculty mode
        print("🧠 Step 1: Switching to Faculty mode...")
        show_status_overlay(driver, "🧠 Switching to Faculty Mode...", "#6d28d9")
        WebDriverWait(driver, 10).until_not(
            EC.presence_of_element_located((By.XPATH, "//div[contains(@class,'fixed') and contains(@class,'bg-black')]"))
        )
        faculty_radio = wait.until(EC.element_to_be_clickable((By.ID, "faculty")))
        driver.execute_script("arguments[0].click();", faculty_radio)
        print("👨‍🏫 Faculty mode selected.")
        show_status_overlay(driver, "👨‍🏫 Faculty Mode Selected", "#4f46e5")
        driver.save_screenshot("screenshots/faculty_00_mode.png")

        # Step 2: Login
        show_status_overlay(driver, "🔐 Logging in as rahul.patil@example.com", "#8b5cf6")
        wait.until(EC.presence_of_element_located((By.ID, "email"))).send_keys("rahul.patil@example.com")
        wait.until(EC.presence_of_element_located((By.ID, "password"))).send_keys("faculty123")
        wait_for_click(driver, "//button[contains(text(),'Login')]", "Login Button")
        driver.save_screenshot("screenshots/faculty_01_login.png")
        show_status_overlay(driver, "🚀 Logged In Successfully", "#16a34a")
        time.sleep(3)

        # Step 3: Skip intro (Next / Let's Go)
        print("🎬 Step 3: Skipping intro screens...")
        show_status_overlay(driver, "🎬 Skipping Intro Screens...", "#9333ea")
        for i in range(5):
            try:
                btn = WebDriverWait(driver, 2).until(
                    EC.element_to_be_clickable((By.XPATH, "//button[contains(.,'Next')] | //button[contains(.,'Let')]"))
                )
                click_js(driver, btn, f"Next/Let's Go #{i+1}")
            except:
                continue
        driver.save_screenshot("screenshots/faculty_02_dashboard.png")

        # Step 4: Go to Availability page
        print("📅 Step 4: Opening Availability page...")
        show_status_overlay(driver, "📅 Opening Availability Page...", "#6366f1")
        wait_for_click(driver, "//a[contains(.,'Availability') or contains(.,'Schedule')]", "Availability Page")
        driver.save_screenshot("screenshots/faculty_03_availability_page.png")
        time.sleep(2)

        # Step 5: Select Tuesday as available day
        print("🗓️ Step 5: Selecting Tuesday as available day...")
        show_status_overlay(driver, "🗓️ Selecting Tuesday...", "#0ea5e9")
        tuesday_btn = wait.until(EC.element_to_be_clickable(
            (By.XPATH, "//button[contains(.,'Tuesday') or contains(.,'Tues')]")))
        click_js(driver, tuesday_btn, "Select Tuesday")
        driver.save_screenshot("screenshots/faculty_04_tuesday_selected.png")
        time.sleep(1)

        # Step 6: Save Availability
        print("💾 Step 6: Saving availability changes...")
        show_status_overlay(driver, "💾 Saving Availability...", "#f59e0b")
        save_btn = wait.until(EC.element_to_be_clickable(
            (By.XPATH, "//button[contains(.,'Save Availability') or contains(.,'Save Changes')]")))
        click_js(driver, save_btn, "Save Availability")
        driver.save_screenshot("screenshots/faculty_05_saved.png")
        show_status_overlay(driver, "✅ Availability Saved!", "#22c55e")
        time.sleep(2)

        # Step 7: Logout
        print("🚪 Step 7: Logging out...")
        show_status_overlay(driver, "🚪 Logging Out...", "#ef4444")
        wait_for_click(driver, "//button[contains(.,'Logout')]", "Logout Button")
        driver.save_screenshot("screenshots/faculty_06_logged_out.png")

        print("\n🎉 Faculty Flow Complete: Rahul Patil → Tuesday Selected → Saved → Logout\n")
        show_status_overlay(driver, "🎉 Faculty Flow Completed!", "#22c55e", 3000)

    except Exception as e:
        print(f"❌ ERROR: {e}")
        show_status_overlay(driver, "❌ ERROR OCCURRED!", "#dc2626")
        driver.save_screenshot("screenshots/faculty_error.png")

    finally:
        driver.quit()
        print("✅ Browser closed successfully.")


if __name__ == "__main__":
    test_faculty_availability_final()
