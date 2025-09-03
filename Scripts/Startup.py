import subprocess

#chrome and tabs
def open_url_in_chrome(url):
    try:
        subprocess.run(['open', '-a', 'Google Chrome', url])
        print(f"Opened {url} in Google Chrome.")
    except Exception as e:
        print(f"An error occurred while opening {url}: {e}")

#safari and tabs
def open_url_in_safari(url):
    try:
        subprocess.run(['open', '-a', 'Safari', url])
        print(f"Opened {url} in Safari.")
    except Exception as e:
        print(f"An error occurred while opening {url}: {e}")

#Spotify and VS Code
def open_app(app_name):
    try:
        subprocess.run(['open', '-a', app_name])
        print(f"{app_name} app opened successfully.")
    except Exception as e:
        print(f"An error occurred while opening {app_name}: {e}")

#main
if __name__ == "__main__":
    urls_to_open_chrome = [
        "https://outlook.office.com/mail/",
        "https://uws.instructure.com/",
        "http://google.com"
    ]

    urls_to_open_safari = [
        "https://chatgpt.com",
        "https://youtube.com",
        "https://google.com"
    ]

    for url in urls_to_open_chrome:
        open_url_in_chrome(url)

    for url in urls_to_open_safari:
        open_url_in_safari(url)

    apps_to_open = ["Visual Studio Code 2"]
    for app in apps_to_open:
        open_app(app)

#this is finished.

    

