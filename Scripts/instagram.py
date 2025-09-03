from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import Select
import time

def open_and_check_url(url):
    # Specify the path to the chromedriver if it's not in your PATH
    chromedriver_path = "/usr/local/bin/chromedriver"
    service = Service(chromedriver_path)

    # Set up Chrome options
    chrome_options = Options()
    chrome_options.add_argument("--start-minimized")  # Optionally start maximized

    # Initialize Chrome browser
    driver = webdriver.Chrome(service=service, options=chrome_options)
    
    try:
        # Open the URL
        driver.get(url)
        print(f"Opened {url} in Google Chrome.")
        
        # Wait for some time to ensure the page loads
        time.sleep(1)

         #enter username
        textbox1 = driver.find_element(By.CSS_SELECTOR, 'input[aria-label="Phone number, username, or email"]')
        
        text_to_input = "vikes_wolves_3"  ###real canvas username###
        textbox1.send_keys(text_to_input)

        #enter password
        textbox2 = driver.find_element(By.CSS_SELECTOR, 'input[aria-label="Password"]')
        
        text_to_input = "ScriptPassword123"  ###real canvas password###
        textbox2.send_keys(text_to_input)

        #login button click
        login_button = driver.find_element(By.CSS_SELECTOR, 'button._acan._acap._acas._aj1-._ap30')

        login_button.click()

        time.sleep(4)

        #no notis button click
        button = driver.find_element(By.CSS_SELECTOR, 'button._a9--._ap36._a9_1')

        button.click()

        # Keep the browser open until user manually closes it
        input("Press Enter to close the browser...")

    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    url = "https://www.instagram.com/accounts/login/?next=%2F&source=desktop_nav"
    open_and_check_url(url)
