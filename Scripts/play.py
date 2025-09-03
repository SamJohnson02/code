from playwright.sync_api import sync_playwright
import time

def run(playwright):
    # Specify the path to your local Chrome executable
    browser = playwright.chromium.launch(
        executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',  # Update this path based on your system
        headless=False  # Set to True if you want to run in headless mode
    )
    context = browser.new_context()
    page = context.new_page()

    # Navigate to the URL and perform actions
    page.goto('apple.com')

    time.sleep(5)

    # Close the browser
    browser.close()

with sync_playwright() as playwright:
    run(playwright)
