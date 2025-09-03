import requests

BASE = "http://127.0.0.1:5000/"

data = [
    {"name": "Avengers", "views": 100, "likes": 100},
    {"name": "Batman", "views": 200, "likes": 200},
    {"name": "Superman", "views": 300, "likes": 300},
    {"name": "Spiderman", "views": 400, "likes": 400}
]

for i in range(len(data)):
  putResponse= requests.put(BASE + "video/" + (str(i)) , data[i])
  print('PUT: ', putResponse.json())
  print(str(i));

deleteResponse = requests.delete(BASE + "video/00000000")
print('DELETE: ', deleteResponse)




# input()

# getResponse = requests.get(BASE + "video/12")
# print('GET: ', getResponse.json())