import time

start = time.time()

for x in range(100_000_000):  
    y = x

end = time.time() 

print(end - start)  
