import requests

url = "https://linkedin-data-api.p.rapidapi.com/search-jobs"

querystring = {"keywords":"Softwaredeveloperintern","locationId":"92000000","datePosted":"anyTime","sort":"mostRelevant"}

headers = {
	"x-rapidapi-key": "8dcf97ff1dmsh7436ec3a245448dp125138jsn12344b1ad557",
	"x-rapidapi-host": "linkedin-data-api.p.rapidapi.com"
}

response = requests.get(url, headers=headers, params=querystring)

print(response.json())