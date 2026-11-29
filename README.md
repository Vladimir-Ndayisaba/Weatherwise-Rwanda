# WeatherWise Rwanda 

## 1. Project Overview

WeatherWise Rwanda is a simple weather dashboard that helps users
check weather conditions in different cities around the world.

Users can search for cities, view current weather conditions,
check a seven-day forecast, convert temperatures, sort forecast
results, and filter weather conditions.

The main purpose of this application is to help people plan their
daily activities using weather information.

## 2. Features

- Search for cities around the world.
- Display current temperature and weather conditions.
- Display humidity and wind speed.
- Show a seven-day weather forecast.
- Switch between Celsius and Fahrenheit.
- Filter rainy, clear, and cloudy days.
- Sort forecast by highest and lowest temperatures.
- Cache weather results for 15 minutes.
- Display useful error messages.
- Responsive design for mobile and desktop.

## 3. Technologies Used

- HTML
- CSS
- JavaScript
- Open-Meteo Weather API
- Git and GitHub
- Nginx
- Linux Ubuntu

## 4. External API

This project uses the Open-Meteo API.

Official website:
https://open-meteo.com/

API documentation:
https://open-meteo.com/en/docs

Geocoding API:
https://open-meteo.com/en/docs/geocoding-api

The Geocoding API converts city names into geographical
coordinates (latitude and longitude).

The Forecast API uses these coordinates to retrieve
current weather information and a seven-day forecast.

Open-Meteo does not require an API key for normal free
non-commercial usage.

Weather data is credited to Open-Meteo under the
Creative Commons Attribution 4.0 International licence.

## 5. Project Structure

weatherwise-rwanda/
- index.html
- style.css
- app.js
- README.md
- .gitignore

## 6. Running the Application Locally

1. Clone the repository:

   git clone https://github.com/Vladimir-Ndayisaba/Weatherwise-Rwanda

2. Enter the project folder:

   cd weatherwise-rwanda

3. Start the local server:

   python3 -m http.server 8000

4. Open the application:

   http://localhost:8000

## 7. Deployment Architecture

The application is deployed across three Ubuntu servers.

Web01:
13.40.8.91

Web02:
18.134.244.18

Load Balancer:
3.8.144.116

Both Web01 and Web02 host identical copies of the website
using Nginx.

Lb01 uses Nginx as a reverse proxy and distributes
incoming requests between the two web servers using
round-robin load balancing.

## 8. Deployment Process

1. Installed Nginx on Web01 and Web02.
2. Copied the application files to both servers.
3. Configured Nginx to serve the website files.
4. Added a custom X-Served-By response header to identify
   which web server handled a request.
5. Installed and configured Nginx on Lb01.
6. Added both web servers to the Nginx upstream configuration.
7. Configured the load balancer to forward incoming requests
   to the two web servers.
8. Tested the website using the load balancer's public IP.

## 9. Load Balancer Testing

The load balancer distributes requests between Web01 and Web02.

The X-Served-By response header identifies the backend
server that handled each request.

The application was tested by sending multiple requests
through the load balancer and checking the response headers.

## 10. Error Handling and Performance

The application handles:
- Invalid city names.
- Failed API requests.
- Incomplete API responses.
- Empty search input.

A localStorage caching mechanism stores successful API
responses for 15 minutes to reduce unnecessary API requests.

## 11. Challenges and Solutions

Challenge 1: Connecting to an external API.

Solution: Used the Open-Meteo API because it provides
weather data without requiring an API key for normal
non-commercial usage.

Challenge 2: Finding geographical coordinates.

Solution: Integrated the Open-Meteo Geocoding API to
convert city names into coordinates.

Challenge 3: Reducing unnecessary API requests.

Solution: Implemented localStorage caching.

Challenge 4: Distributing traffic between web servers.

Solution: Configured an Nginx load balancer using
round-robin distribution.

## 12. API Keys and Login Credentials

API Key: Not required.

Application Login: Not required.

The application is publicly accessible and does not
require user authentication.

## 13. Live Application

Load Balancer URL:
http://3.8.144.116

## 14. GitHub Repository

https://github.com/Vladimir-Ndayisaba/Weatherwise-Rwanda

## 15. Demo Video

https://www.loom.com/share/f92721eb7f6e4bfa8a37f6c4f48f04e2

## 16. Credits

Weather information:
Open-Meteo - https://open-meteo.com/

Weather API documentation:
https://open-meteo.com/en/docs

Weather data licence:
https://creativecommons.org/licenses/by/4.0/