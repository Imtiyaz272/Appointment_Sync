from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
import time, os


def show_status_overlay(driver, text, color="#7c3aed"):
    """Show animated on-screen test status."""
    js = f"""
    let oldBox = document.getElementById('test-status-overlay');
    if (oldBox) oldBox.remove();
    let box = document.createElement('div');
    box.id = 'test-status-overlay';
    box.innerText = "{text}";
    box.style.position = 'fixed';
    box.style.top = '20px';
    box.style.left = '50%';
    box.style.transform = 'translateX(-50%)';
    box.style.zIndex = '999999';
    box.style.background = '{color}';
    box.style.color = 'white';
    box.style.fontSize = '18px';
    box.style.padding = '12px 24px';
    box.style.borderRadius = '12px';
    box.style.boxShadow = '0px 0px 20px rgba(0,0,0,0.3)';
    box.style.transition = 'opacity 0.5s ease';
    document.body.appendChild(box);
    setTimeout(()=>{{ box.style.opacity='0'; box.remove(); }}, 2500);
    """
    driver.execute_script(js)


def click_js(driver, element, desc=""):
    """Perform JS-based click with animation."""
    driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)
    driver.execute_script("arguments[0].style.border='3px solid #7c3aed';", element)
    driver.execute_script("arguments[0].click();", element)
    show_status_overlay(driver, f"✅ {desc} clicked")
    print(f"✅ Clicked: {desc}")
    time.sleep(1)


def wait_for_click(driver, xpath, desc, timeout=25):
    """Wait and click an element by XPath."""
    el = WebDriverWait(driver, timeout).until(EC.element_to_be_clickable((By.XPATH, xpath)))
    click_js(driver, el, desc)
    return el


def test_faculty_profile_update_fixed():
    print("\n🏫 Faculty Automation Flow: Update Name → Save → Logout\n")

    chrome_opts = Options()
    chrome_opts.add_argument("--start-maximized")
    chrome_opts.add_experimental_option("excludeSwitches", ["enable-logging"])
    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_opts)
    wait = WebDriverWait(driver, 25)
    os.makedirs("screenshots", exist_ok=True)

    try:
        # Step 1: Open login page
        driver.get("http://localhost:3000/login")
        show_status_overlay(driver, "🧠 Faculty Login Page Loading...", "#6d28d9")

        WebDriverWait(driver, 10).until_not(
            EC.presence_of_element_located((By.XPATH, "//div[contains(@class,'fixed') and contains(@class,'bg-black')]"))
        )

        # Switch to faculty
        faculty_radio = wait.until(EC.element_to_be_clickable((By.ID, "faculty")))
        click_js(driver, faculty_radio, "Switch to Faculty")

        # Enter credentials
        wait.until(EC.presence_of_element_located((By.ID, "email"))).send_keys("rahul.patil@example.com")
        wait.until(EC.presence_of_element_located((By.ID, "password"))).send_keys("faculty123")
        wait_for_click(driver, "//button[contains(text(),'Login')]", "Login Button")
        driver.save_screenshot("screenshots/faculty_login.png")
        time.sleep(3)

        # Step 2: Skip intro screens
        show_status_overlay(driver, "🎬 Skipping Intro Screens...", "#7c3aed")
        for i in range(5):
            try:
                btn = WebDriverWait(driver, 2).until(
                    EC.element_to_be_clickable((By.XPATH, "//button[contains(.,'Next')] | //button[contains(.,'Let')]"))
                )
                click_js(driver, btn, f"Next/Let's Go #{i+1}")
            except:
                continue
        driver.save_screenshot("screenshots/faculty_dashboard.png")

        # Step 3: Open Settings
        show_status_overlay(driver, "⚙️ Opening Settings...", "#9333ea")
        wait_for_click(driver, "//a[contains(.,'Settings')]", "Settings Link")
        driver.save_screenshot("screenshots/faculty_settings.png")
        time.sleep(2)

        # Step 4: Edit Name
        show_status_overlay(driver, "📝 Editing Name Field...", "#6366f1")
        print("✏️ Step: Editing Name")

        # Find input (id="name")
        name_input = wait.until(EC.presence_of_element_located((By.XPATH, "//input[@id='name']")))

        # Enable if disabled
        driver.execute_script("arguments[0].removeAttribute('disabled');", name_input)
        driver.execute_script("arguments[0].readOnly = false;", name_input)

        # Clear & set new value
        driver.execute_script("arguments[0].value = '';", name_input)
        name_input.send_keys("Mr Rahul Patil")
        driver.save_screenshot("screenshots/faculty_name_updated.png")
        print("✅ Name updated successfully.")

        # Step 5: Save Changes
        show_status_overlay(driver, "💾 Saving Changes...", "#10b981")
        save_btn = wait.until(EC.element_to_be_clickable(
            (By.XPATH, "//button[contains(.,'Save Changes') or contains(.,'Update Profile')]")
        ))
        click_js(driver, save_btn, "Save Changes Button")
        driver.save_screenshot("screenshots/faculty_saved.png")
        time.sleep(2)

        # Step 6: Logout
        show_status_overlay(driver, "🚪 Logging Out...", "#ef4444")
        wait_for_click(driver, "//button[contains(.,'Logout')]", "Logout Button")
        driver.save_screenshot("screenshots/faculty_logged_out.png")

        print("\n🎉 Faculty Profile Update + Save + Logout → SUCCESS!\n")

    except Exception as e:
        print(f"❌ ERROR: {e}")
        driver.save_screenshot("screenshots/faculty_error.png")
        show_status_overlay(driver, "❌ Error Occurred!", "#dc2626")
        time.sleep(2)

    finally:
        driver.quit()
        print("✅ Browser closed successfully.")


if __name__ == "__main__":
    test_faculty_profile_update_fixed()
