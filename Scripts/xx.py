from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
from selenium.webdriver.common.keys import Keys
import time

def open_and_check_url(url):
    # Specify the path to the chromedriver if it's not in your PATH
    chromedriver_path = "/usr/local/bin/chromedriver"
    service = Service(chromedriver_path)

    # Set up Chrome options
    chrome_options = Options()
    chrome_options.add_argument("--remote-debugging-port=9222")  # Port to connect to the running Chrome instance
    chrome_options.add_argument("user-data-dir=/Users/samjohnson/Library/Application Support/Google/Chrome/Default")  # Change this to your Chrome user data path

    # Initialize Chrome browser with remote debugging
    driver = webdriver.Chrome(service=service, options=chrome_options)
    
    try:
        # Open the URL in the existing Chrome instance
        driver.get(url)
        print(f"Opened {url} in Google Chrome.")
        
        # Wait for some time to ensure the page loads
        time.sleep(1)

        # Select UW-River Falls
        dropdown_id = "campus-select" 
        dropdown = Select(driver.find_element(By.ID, dropdown_id))
        
        option_text = "UW-River Falls" 
        dropdown.select_by_visible_text(option_text)

        # Click go
        button_id = "submit-go" 
        button = driver.find_element(By.ID, button_id)
        button.click()

        time.sleep(1)

        # Enter username
        textbox1_id = "input27"
        textbox1 = driver.find_element(By.ID, textbox1_id)
        
        text_to_input = "w3137761"  # Real canvas username
        textbox1.send_keys(text_to_input)

        # Enter password
        textbox2_id = "input35"  
        textbox2 = driver.find_element(By.ID, textbox2_id)
        
        text_to_input = "Carmen02UWRF!CS"  # Real canvas password
        textbox2.send_keys(text_to_input)

        # Sign in button
        sign_in_button_class = "button-primary"
        sign_in_button = driver.find_element(By.CLASS_NAME, sign_in_button_class)
        sign_in_button.click()
        
        # Keep the browser open until user manually closes it
        input("Press Enter to close the browser...")

    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    url = "https://uws.instructure.com/"
    open_and_check_url(url)
