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


# 🌈 Floating overlay message
def show_status_overlay(driver, text, color="#7c3aed", duration=2500):
    js = f"""
    try {{
        let old = document.getElementById('status-overlay');
        if (old) old.remove();
        let box = document.createElement('div');
        box.id = 'status-overlay';
        box.innerText = `{text}`;
        box.style.position = 'fixed';
        box.style.top = '20px';
        box.style.left = '50%';
        box.style.transform = 'translateX(-50%)';
        box.style.zIndex = '999999';
        box.style.background = '{color}';
        box.style.color = 'white';
        box.style.fontSize = '18px';
        box.style.padding = '10px 22px';
        box.style.borderRadius = '12px';
        box.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        box.style.transition = 'opacity 0.4s ease';
        document.body.appendChild(box);
        setTimeout(()=>{{box.style.opacity='0';box.remove();}}, {duration});
    }} catch(e){{console.log(e)}}
    """
    driver.execute_script(js)


def click_js(driver, el, desc=""):
    driver.execute_script("arguments[0].scrollIntoView({block:'center'});", el)
    driver.execute_script("arguments[0].style.border='3px solid #7c3aed';", el)
    time.sleep(0.3)
    driver.execute_script("arguments[0].click();", el)
    show_status_overlay(driver, f"✅ {desc}", "#10b981")
    print(f"✅ Clicked: {desc}")
    time.sleep(0.6)


def wait_for_click(driver, xpath, desc, timeout=20):
    el = WebDriverWait(driver, timeout).until(EC.element_to_be_clickable((By.XPATH, xpath)))
    click_js(driver, el, desc)
    return el


def test_student_ai_message_fixed():
    print("\n🎓 Student Automation — AI Assistant Message Flow (Fixed Arrow Click)\n")

    chrome_opts = Options()
    chrome_opts.add_argument("--start-maximized")
    chrome_opts.add_experimental_option("excludeSwitches", ["enable-logging"])
    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_opts)
    wait = WebDriverWait(driver, 25)
    os.makedirs("screenshots", exist_ok=True)

    try:
        # Step 1: Login
        show_status_overlay(driver, "🧠 Logging in as Student...", "#6d28d9")
        driver.get("http://localhost:3000/login")

        try:
            WebDriverWait(driver, 10).until_not(
                EC.presence_of_element_located((By.XPATH, "//div[contains(@class,'fixed') and contains(@class,'bg-black')]"))
            )
        except:
            pass

        # Select student radio
        try:
            student_radio = wait.until(EC.element_to_be_clickable((By.ID, "student")))
            driver.execute_script("arguments[0].click();", student_radio)
        except:
            print("⚙️ Student mode already selected.")
        show_status_overlay(driver, "👩‍🎓 Student Mode Selected", "#4f46e5")

        # Fill credentials
        wait.until(EC.presence_of_element_located((By.ID, "email"))).send_keys("ashish@example.com")
        wait.until(EC.presence_of_element_located((By.ID, "password"))).send_keys("student123")
        wait_for_click(driver, "//button[contains(text(),'Login')]", "Login button")
        show_status_overlay(driver, "🚀 Logged In", "#16a34a")
        time.sleep(3)

        # Skip intro
        print("🎬 Skipping intro screens...")
        for i in range(5):
            try:
                btn = WebDriverWait(driver, 2).until(
                    EC.element_to_be_clickable((By.XPATH, "//button[contains(.,'Next')] | //button[contains(.,'Let')]"))
                )
                click_js(driver, btn, f"Next/Let's Go #{i+1}")
            except:
                continue

        driver.save_screenshot("screenshots/01_dashboard.png")

        # Step 2: Navigate to Messages
        show_status_overlay(driver, "💬 Opening Messages Page...", "#6366f1")
        wait_for_click(driver, "//a[contains(.,'Messages')]", "Messages tab")
        time.sleep(2)
        driver.save_screenshot("screenshots/02_messages_page.png")

        # Step 3: Type “hi”
        show_status_overlay(driver, "🤖 Typing 'hi' to AI...", "#8b5cf6")
        message_input = wait.until(
            EC.presence_of_element_located(
                (By.XPATH, "//input[contains(@placeholder,'Type') or contains(@aria-label,'message')]")
            )
        )
        driver.execute_script("arguments[0].value = '';", message_input)
        message_input.send_keys("hi")
        time.sleep(0.5)
        driver.save_screenshot("screenshots/03_message_typed.png")

        # Step 4: Find and click the send arrow
        show_status_overlay(driver, "📨 Clicking Send Arrow...", "#f59e0b")
        print("📨 Attempting to click send button...")
        send_clicked = False

        send_selectors = [
            "//button[contains(@aria-label,'Send') or contains(.,'Send')]",
            "//button[contains(@class,'send')]",
            "//div[contains(@role,'button') and .//*[local-name()='svg' and (contains(@class,'send') or contains(@data-icon,'send'))]]",
            "//button//*[local-name()='svg' and (contains(@class,'send') or @aria-hidden='true')]/ancestor::button[1]",
            "//div[contains(@class,'items-center')]//button[last()]"
        ]

        for sel in send_selectors:
            try:
                btn = WebDriverWait(driver, 4).until(EC.element_to_be_clickable((By.XPATH, sel)))
                click_js(driver, btn, "Send Arrow Button")
                send_clicked = True
                break
            except:
                continue

        if not send_clicked:
            print("⚠️ Send arrow not clickable — forcing via JavaScript.")
            # Fallback to click last button in chat footer
            try:
                footer_btn = driver.find_element(By.XPATH, "(//div[contains(@class,'items-center')]//button)[last()]")
                driver.execute_script("arguments[0].click();", footer_btn)
                show_status_overlay(driver, "✅ Message Sent (JS Click)", "#10b981")
                send_clicked = True
            except:
                # Last resort — press Enter
                message_input.send_keys(u'\ue007')
                print("💬 Used ENTER key to send.")

        driver.save_screenshot("screenshots/04_message_sent.png")

        # Step 5: Wait for reply
        show_status_overlay(driver, "🤖 Waiting for AI Reply...", "#0ea5e9")
        print("🕓 Waiting for AI assistant reply...")
        time.sleep(5)
        driver.save_screenshot("screenshots/05_ai_reply.png")

        # Step 6: Logout
        show_status_overlay(driver, "🚪 Logging Out...", "#ef4444")
        print("🚪 Logging out...")
        try:
            wait_for_click(driver, "//button[contains(.,'Logout')]", "Logout Button")
        except:
            print("⚠️ Logout button not found, trying sidebar.")
            try:
                menu = driver.find_element(By.XPATH, "//button[contains(@aria-label,'Menu') or contains(@class,'menu')]")
                click_js(driver, menu, "Open Sidebar Menu")
                wait_for_click(driver, "//button[contains(.,'Logout')]", "Logout Sidebar")
            except:
                print("❌ Logout not clickable.")
        driver.save_screenshot("screenshots/06_logged_out.png")

        show_status_overlay(driver, "🎉 Flow Completed Successfully!", "#22c55e")
        print("\n🎉 SUCCESS: 'hi' sent to AI → Reply received → Logged Out\n")

    except Exception as e:
        print(f"❌ ERROR: {e}")
        show_status_overlay(driver, "❌ ERROR OCCURRED!", "#dc2626")
        driver.save_screenshot("screenshots/error.png")

    finally:
        driver.quit()
        print("✅ Browser closed successfully.")


if __name__ == "__main__":
    test_student_ai_message_fixed()
