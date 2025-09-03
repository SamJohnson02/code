from PIL import ImageGrab
from PIL import ImageOps
import pyautogui
import time
from numpy import *

replaybtn = (720,325)
dino = (500,356)

def restartGame():
    pyautogui.click(replaybtn)
    print("I just clicked play")

def imageGrab():
    box = (500,350,600,356)
    image = ImageGrab.grab(box)
    grayImage = ImageOps.grayscale(image)
    a = array(grayImage.getcolors())
    #print(a.sum(),"image 1")
    return a.sum()

def imageGrab2():
    box2 = (600,350,700,356)
    image2 = ImageGrab.grab(box2)
    grayImage2 = ImageOps.grayscale(image2)
    a2 = array(grayImage2.getcolors())
    #print(a2.sum(),"image 2")
    return a2.sum()

def imageGrab3():
    box3 = (700,350,800,356)
    image3 = ImageGrab.grab(box3)
    grayImage3 = ImageOps.grayscale(image3)
    a3 = array(grayImage3.getcolors())
    #print(a3.sum(),"image 3")
    return a3.sum()

def pressSpace():
    pyautogui.keyDown('space')
    time.sleep(0.1)
    pyautogui.keyUp('space')
   

time.sleep(3)
restartGame()

while True:
    imageGrab()
    imageGrab2()
    imageGrab3()
    if (imageGrab() != 847):
        pressSpace()