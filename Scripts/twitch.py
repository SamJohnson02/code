from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

# Initialize the WebDriver (e.g., for Chrome)
driver = webdriver.Chrome()

# Open the web page
driver.get('https://www.twitch.tv/unknownplsq')  # Replace with the URL of your page

# Define the text of the element you want to click
text_to_click = 'Log In'  # Replace with the text of your button

time.sleep(4)

# Use XPath to find the element by its text
element = WebDriverWait(driver, 10).until(
    EC.element_to_be_clickable((By.XPATH, f"//button[text()='{text_to_click}']"))
)

# Click the element
element.click()