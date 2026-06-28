import threading
import requests
import time


URL = "http://192.168.49.2:30001/predict" 

def attack():
    print("Thread started: Sending infinite requests...")
    while True:
        try:
           
            requests.get(URL)
        except:
            pass


for i in range(20):
    t = threading.Thread(target=attack)
    t.daemon = True
    t.start()

while True:
    time.sleep(1)