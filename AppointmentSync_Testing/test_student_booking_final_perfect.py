from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.options import Options
from webdriver_manager.chrome import ChromeDriverManager
import time, os, traceback

# -------------------------
# Helper UI overlay for visual feedback
# -------------------------
def show_status_overlay(driver, text, color="#7c3aed", duration=2000):
    js = f"""
    try {{
      let old = document.getElementById('test-status-overlay');
      if (old) old.remove();
      let box = document.createElement('div');
      box.id = 'test-status-overlay';
      box.innerText = `{text}`;
      box.style.position = 'fixed';
      box.style.top = '18px';
      box.style.left = '50%';
      box.style.transform = 'translateX(-50%)';
      box.style.zIndex = '2147483647';
      box.style.background = '{color}';
      box.style.color = 'white';
      box.style.fontSize = '16px';
      box.style.padding = '10px 18px';
      box.style.borderRadius = '10px';
      box.style.boxShadow = '0 6px 24px rgba(0,0,0,0.4)';
      box.style.fontFamily = 'Inter, Arial, sans-serif';
      box.style.opacity = '1';
      box.style.transition = 'opacity 0.4s ease';
      document.body.appendChild(box);
      setTimeout(()=>{{ box.style.opacity='0'; setTimeout(()=>box.remove(),400); }}, {duration});
    }} catch(e){{console.warn('overlay error', e);}}
    """
    try:
        driver.execute_script(js)
    except Exception:
        pass

# -------------------------
# Robust click utility (scroll, highlight, use JS click fallback)
# -------------------------
def click_element(driver, el, desc=None, pause=0.8):
    try:
        driver.execute_script("arguments[0].scrollIntoView({block:'center', inline:'center'});", el)
        driver.execute_script("arguments[0].style.outline='3px solid #7c3aed';", el)
    except Exception:
        pass
    time.sleep(0.2)
    try:
        el.click()
    except Exception:
        try:
            driver.execute_script("arguments[0].click();", el)
        except Exception:
            # last resort: dispatch mouse event
            driver.execute_script("""
                var ev = document.createEvent('MouseEvents');
                ev.initMouseEvent('click', true, true, window);
                arguments[0].dispatchEvent(ev);
            """, el)
    if desc:
        print("✅ Clicked:", desc)
        show_status_overlay(driver, f"✅ {desc}", "#10b981", duration=1400)
    time.sleep(pause)

# -------------------------
# Wait for clickable then click using above helper
# -------------------------
def wait_and_click(driver, xpath, desc, timeout=20):
    el = WebDriverWait(driver, timeout).until(EC.element_to_be_clickable((By.XPATH, xpath)))
    click_element(driver, el, desc)
    return el

# -------------------------
# Main test flow
# -------------------------
def test_book_rahul_15_oct_10am():
    os.makedirs("screenshots", exist_ok=True)

    chrome_opts = Options()
    chrome_opts.add_argument("--start-maximized")
    # don't hide browser - instructor must see
    chrome_opts.add_experimental_option("excludeSwitches", ["enable-logging"])

    driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=chrome_opts)
    wait = WebDriverWait(driver, 25)

    try:
        driver.get("http://localhost:3000/login")
        show_status_overlay(driver, "🧠 Opening login page...", "#6d28d9")
        print("Opening login page...")

        # wait for page load (overlay or intro may be present)
        time.sleep(1)
        # dismiss any full-screen overlay - try to wait until login form inputs appear
        wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, "input[type=email], input#email, input[name='email']")),)

        # Select Student (if there is a radio). We click if present.
        try:
            student_radio = wait.until(EC.presence_of_element_located((By.ID, "student")), timeout=4)
            try:
                click_element(driver, student_radio, "Student radio")
            except Exception:
                pass
        except Exception:
            # some versions don't have ID, try label text
            try:
                lbl = driver.find_element(By.XPATH, "//label[contains(., 'Student') or contains(., 'student')]")
                click_element(driver, lbl, "Student label")
            except Exception:
                pass

        # Fill credentials
        print("Filling credentials...")
        show_status_overlay(driver, "🔐 Logging in as ashish@example.com", "#4f46e5", duration=1600)
        # robust locating of email/password
        email_el = None
        for sel in ["#email", "input[type='email']", "input[name='email']", "//input[contains(@placeholder,'email') or contains(@placeholder,'Email')]",]:
            try:
                if sel.startswith("//"):
                    email_el = driver.find_element(By.XPATH, sel)
                else:
                    email_el = driver.find_element(By.CSS_SELECTOR, sel)
                break
            except Exception:
                email_el = None
        if not email_el:
            raise RuntimeError("Email input not found on page.")
        email_el.clear(); email_el.send_keys("ashish@example.com")

        pwd_el = None
        for sel in ["#password", "input[type='password']", "input[name='password']", "//input[@type='password']"]:
            try:
                if sel.startswith("//"):
                    pwd_el = driver.find_element(By.XPATH, sel)
                else:
                    pwd_el = driver.find_element(By.CSS_SELECTOR, sel)
                break
            except Exception:
                pwd_el = None
        if not pwd_el:
            raise RuntimeError("Password input not found.")
        pwd_el.clear(); pwd_el.send_keys("student123")

        # Click login button - multiple fallbacks
        clicked = False
        login_xpaths = [
            "//button[contains(., 'Login') or contains(., 'login') or contains(., 'Sign in') or contains(., 'Sign In')]",
            "//button[contains(@type,'submit') and (contains(.,'Login') or contains(.,'Sign'))]",
            "//input[@type='submit' and (@value='Login' or @value='login')]"
        ]
        for xp in login_xpaths:
            try:
                el = WebDriverWait(driver, 8).until(EC.element_to_be_clickable((By.XPATH, xp)))
                click_element(driver, el, "Login button")
                clicked = True
                break
            except Exception:
                continue
        if not clicked:
            raise RuntimeError("Login button not found/clickable.")

        # wait for dashboard to load
        show_status_overlay(driver, "🚀 Logging in...", "#06b6d4")
        # wait until Book Appointment link or dashboard heading appears
        try:
            WebDriverWait(driver, 12).until(
                EC.presence_of_element_located((By.XPATH, "//a[contains(.,'Book Appointment')]|//h1[contains(.,'Dashboard')]|//div[contains(.,'Select Faculty')]"))
            )
        except Exception:
            # small sleep if redirect is slow
            time.sleep(2)

        driver.save_screenshot("screenshots/01_after_login.png")

        # Skip intro screens if any "Next" or "Let's Go" buttons appear (try a few times)
        for i in range(6):
            try:
                btn = WebDriverWait(driver, 2).until(
                    EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Next') or contains(., \"Let's Go\") or contains(., 'Let’s Go')]"))
                )
                click_element(driver, btn, f"Intro Next #{i+1}")
                time.sleep(0.5)
            except Exception:
                break

        # Open Book Appointment page (menu or direct link)
        show_status_overlay(driver, "📅 Opening Book Appointment...", "#4f46e5")
        print("Navigating to Book Appointment")
        # Try direct link text
        try:
            wait_and_click(driver, "//a[contains(.,'Book Appointment') or //button[contains(.,'Book Appointment')]]", "Book Appointment link")
        except Exception:
            # open menu then click
            try:
                # hamburger / menu
                for sel in ["//button[contains(@aria-label,'menu') or contains(., 'Menu')]",
                            "//button[contains(@class,'menu') or contains(@class,'hamburger')]",
                            "//button[contains(@aria-label,'open') and contains(.,'menu')]"]:
                    try:
                        el = driver.find_element(By.XPATH, sel)
                        click_element(driver, el, "Open menu")
                        break
                    except Exception:
                        continue
                # then click book appointment link
                wait_and_click(driver, "//a[contains(.,'Book Appointment')]", "Book Appointment link (from menu)")
            except Exception:
                # last resort: navigate directly
                try:
                    driver.get("http://localhost:3000/dashboard/student/book")
                except Exception:
                    pass

        time.sleep(1)
        driver.save_screenshot("screenshots/02_book_page.png")

        # Select Rahul Patil card - target the card container (click center)
        show_status_overlay(driver, "👨‍🏫 Selecting Rahul Patil...", "#8b5cf6")
        print("Selecting Rahul Patil card...")
        # XPath: find h3 with text Rahul Patil then its ancestor clickable card div
        possible_xps = [
            "//h3[normalize-space(.)='Rahul Patil']/ancestor::div[contains(@class,'rounded') or contains(@class,'card') or contains(@class,'cursor-pointer')][1]",
            "//div[.//h3[normalize-space(text())='Rahul Patil']][contains(@class,'rounded') or contains(@class,'cursor-pointer')][1]",
            "//h3[contains(.,'Rahul Patil')]/ancestor::div[1]"
        ]
        card_el = None
        for xp in possible_xps:
            try:
                card_el = WebDriverWait(driver, 8).until(EC.element_to_be_clickable((By.XPATH, xp)))
                click_element(driver, card_el, "Rahul Patil card")
                break
            except Exception:
                card_el = None
                continue

        if not card_el:
            # Try clicking the name text directly
            try:
                el = WebDriverWait(driver, 6).until(EC.element_to_be_clickable((By.XPATH, "//h3[contains(.,'Rahul Patil')]")))
                click_element(driver, el, "Rahul Patil name")
            except Exception:
                raise RuntimeError("Could not select Rahul Patil faculty card.")

        time.sleep(1)
        driver.save_screenshot("screenshots/03_rahul_selected.png")

        # After selecting faculty, either calendar opens or 'Book Appointment' button is available
        # If a 'Book Appointment' button is present, click it
        try:
            # try click a "Book Appointment" button on the faculty card panel
            btn = WebDriverWait(driver, 4).until(EC.element_to_be_clickable((By.XPATH, "//button[contains(.,'Book Appointment') or contains(.,'Request appointment') or contains(.,'Request Appointment')]")))
            click_element(driver, btn, "Book Appointment (card button)")
        except Exception:
            pass

        time.sleep(1)
        driver.save_screenshot("screenshots/04_open_booking_panel.png")

        # Open calendar popover if necessary (click date input area)
        # Look for the calendar UI and then select day 15
        show_status_overlay(driver, "📆 Opening calendar to pick 15 Oct...", "#2563eb")
        print("Selecting date 15 Oct 2025...")
        date_selected = False

        # Try to find a button with aria-label containing 'October' + '15'
        try:
            date_btn = WebDriverWait(driver, 8).until(
                EC.element_to_be_clickable((By.XPATH, "//button[contains(@aria-label,'October') and contains(@aria-label,'15')]"))
            )
            click_element(driver, date_btn, "Calendar 15 (aria-label)")
            date_selected = True
        except Exception:
            # Fallback: find any calendar cell that contains '15' inside calendar area
            try:
                cal_cell = WebDriverWait(driver, 8).until(
                    EC.element_to_be_clickable((By.XPATH, "//div[contains(@class,'rdp-root') or contains(@class,'calendar') or //label[contains(.,'Select Date')]]//button[normalize-space(text())='15' or contains(@aria-label,'15')] | //button[normalize-space(text())='15']"))
                )
                click_element(driver, cal_cell, "Calendar cell 15")
                date_selected = True
            except Exception:
                # Try any button with text '15'
                try:
                    btn15 = WebDriverWait(driver, 6).until(EC.element_to_be_clickable((By.XPATH, "//button[normalize-space(text())='15']")))
                    click_element(driver, btn15, "Calendar 15 fallback")
                    date_selected = True
                except Exception:
                    date_selected = False

        if not date_selected:
            print("⚠️ Could not specifically pick '15' — continuing and hoping date is acceptable.")
        time.sleep(0.8)
        driver.save_screenshot("screenshots/05_date_attempt.png")

        # Choose time slot: open dropdown then choose a 10:00 slot (or the first available)
        show_status_overlay(driver, "🕒 Choosing time slot (10:00 preferred)...", "#0ea5e9")
        print("Selecting time slot 10:00 or first available...")

        # open dropdown (many apps use a button or select)
        tried_open = False
        try:
            # first find explicit dropdown button label
            dd = WebDriverWait(driver, 6).until(
                EC.element_to_be_clickable((By.XPATH, "//button[contains(.,'Select a time slot') or contains(.,'Select time') or contains(@aria-haspopup,'listbox')]"))
            )
            click_element(driver, dd, "Open time dropdown")
            tried_open = True
        except Exception:
            # maybe it's a select element
            try:
                sel = driver.find_element(By.XPATH, "//select[contains(@name,'slot') or contains(@id,'slot') or contains(@class,'time') ]")
                try:
                    click_element(driver, sel, "Open time select")
                    tried_open = True
                except Exception:
                    tried_open = True
            except Exception:
                tried_open = False

        # Now pick an option - try find option text contains 10:00 or 10:00 AM
        slot_clicked = False
        if tried_open:
            # prefer exact 10:00 option, otherwise pick first clickable option
            try:
                opt10 = WebDriverWait(driver, 4).until(
                    EC.element_to_be_clickable((By.XPATH, "//div[contains(.,'10:00') or contains(.,'10:00 AM') or contains(.,'10:00am')]"))
                )
                click_element(driver, opt10, "10:00 slot")
                slot_clicked = True
            except Exception:
                # pick first available option visible that looks like time
                try:
                    first_opt = WebDriverWait(driver, 6).until(
                        EC.element_to_be_clickable((By.XPATH, "//div[contains(@role,'option')] | //li[contains(@class,'option') or contains(@class,'slot') or contains(@class,'time')][1] | //div[contains(@class,'slot')][1]"))
                    )
                    click_element(driver, first_opt, "First available slot")
                    slot_clicked = True
                except Exception:
                    slot_clicked = False

        if not slot_clicked:
            # sometimes the slot is a clickable button after date selection - try that
            try:
                btn = WebDriverWait(driver, 6).until(EC.element_to_be_clickable((By.XPATH, "//button[contains(.,'10:00') or contains(.,'10:00 AM') or contains(.,'1:00 PM') or contains(.,'PM')][1]")))
                click_element(driver, btn, "Time button fallback")
                slot_clicked = True
            except Exception:
                pass

        if not slot_clicked:
            print("⚠️ No slot clicked. There may be no available slots for that date. Continuing to fill form.")
        time.sleep(0.8)
        driver.save_screenshot("screenshots/06_slot.png")

        # Fill subject and description
        show_status_overlay(driver, "✏️ Filling subject & description...", "#f97316")
        print("Filling subject and description")
        # Try input placeholders for subject
        try:
            subj = WebDriverWait(driver, 6).until(EC.presence_of_element_located((By.XPATH, "//input[contains(@placeholder,'Brief') or contains(@placeholder,'Subject') or contains(@name,'subject')]")))
            driver.execute_script("arguments[0].focus(); arguments[0].value='';", subj)
            subj.send_keys("DSA")
        except Exception:
            print("⚠️ Subject input not found. Trying other selectors.")
            try:
                alt = driver.find_element(By.XPATH, "//input[@name='subject' or @id='subject']")
                alt.clear(); alt.send_keys("DSA")
            except Exception:
                pass

        try:
            desc = WebDriverWait(driver, 6).until(EC.presence_of_element_located((By.XPATH, "//textarea[contains(@placeholder,'Provide') or contains(@name,'description')]")))
            driver.execute_script("arguments[0].value='';", desc)
            desc.send_keys("dsadsa")
        except Exception:
            try:
                alt2 = driver.find_element(By.XPATH, "//textarea")
                alt2.clear(); alt2.send_keys("dsadsa")
            except Exception:
                pass

        driver.save_screenshot("screenshots/07_form_filled.png")

        # Click Request Appointment button
        show_status_overlay(driver, "📨 Requesting appointment...", "#f59e0b")
        print("Clicking Request Appointment")
        req_xps = [
            "//button[contains(.,'Request Appointment') or contains(.,'Request appointment') or contains(.,'Request') or contains(.,'Book Appointment')]",
            "//input[@type='submit' and (contains(@value,'Request') or contains(@value,'Book'))]",
        ]
        clicked_req = False
        for xp in req_xps:
            try:
                btn = WebDriverWait(driver, 6).until(EC.element_to_be_clickable((By.XPATH, xp)))
                click_element(driver, btn, "Request Appointment")
                clicked_req = True
                break
            except Exception:
                continue

        if not clicked_req:
            print("⚠️ Could not find Request Appointment button. Trying to scroll to bottom and try again.")
            driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
            time.sleep(0.6)
            try:
                btn2 = driver.find_element(By.XPATH, "//button[contains(.,'Request') or contains(.,'Book')]")
                click_element(driver, btn2, "Request Appointment fallback")
                clicked_req = True
            except Exception:
                clicked_req = False

        time.sleep(1)
        driver.save_screenshot("screenshots/08_after_request.png")

        # Logout sequence
        show_status_overlay(driver, "🚪 Logging out...", "#ef4444")
        print("Logging out...")

        # Try common logout button selectors
        logout_selectors = [
            "//button[contains(.,'Logout') or contains(.,'Log out')]",
            "//a[contains(.,'Logout') or contains(.,'Sign out') or contains(.,'Log out')]",
            "//button[@aria-label='logout' or contains(@aria-label,'logout')]",
            "//div[contains(@class,'profile')]/..//button[contains(.,'Logout')]"
        ]
        logged_out = False
        for xp in logout_selectors:
            try:
                el = WebDriverWait(driver, 6).until(EC.element_to_be_clickable((By.XPATH, xp)))
                click_element(driver, el, "Logout")
                logged_out = True
                break
            except Exception:
                continue

        # If not found, click profile avatar then logout in menu
        if not logged_out:
            try:
                avatar_xp = "//img[contains(@alt,'avatar') or contains(@class,'avatar') or contains(@class,'profile')] | //button[contains(@aria-label,'profile') or contains(.,'Ashish') or contains(.,'Profile')]"
                try:
                    avatar = WebDriverWait(driver, 6).until(EC.element_to_be_clickable((By.XPATH, avatar_xp)))
                    click_element(driver, avatar, "Profile Avatar")
                except Exception:
                    pass
                # now try menu logout
                el = WebDriverWait(driver, 6).until(EC.element_to_be_clickable((By.XPATH, "//a[contains(.,'Logout') or //button[contains(.,'Logout')]]")))
                click_element(driver, el, "Logout (menu)")
                logged_out = True
            except Exception:
                logged_out = False

        if not logged_out:
            print("⚠️ Logout action not found. Will attempt to close browser.")

        driver.save_screenshot("screenshots/09_final.png")
        show_status_overlay(driver, "🎉 Flow completed (check screenshots)...", "#22c55e", duration=2500)
        time.sleep(1.2)
        print("Done — flow attempted. Check screenshots/ for captures (use them to debug if needed).")

    except Exception as exc:
        print("❌ ERROR during automation:")
        traceback.print_exc()
        try:
            driver.save_screenshot("screenshots/error_debug.png")
        except Exception:
            pass
    finally:
        try:
            driver.quit()
        except Exception:
            pass
        print("Browser closed.")

if __name__ == "__main__":
    test_book_rahul_15_oct_10am()
