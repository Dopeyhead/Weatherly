# Meteora – Personalise Weather

## Project Description

Meteora is a weather dashboard website that allows user to select a list preferred European cities and weather metrics that they want to display. There are two main pages so far.
1) Dashboard: where users can see the two selected weather metrics ('Max Temperature' and 'Max Wind' are default)for their selected cities (all cities are default).
2) City Focus page, that gives more (all weather metrics are visable by default)

The project was developed as part of a university web development assignment and primarily demostrates templating using Eleventy as well as interactive Javascript elements. The weather information is static and has been taken from historical data. 

## Technologies Used

*CSS3* – Layout and style
*Bulma* - Using to style and create tables and grids on webpages
*JavaScript* – Interactive user settings
*Nunjucks* – Templates used to generate websites
*Eleventy (11ty)* – Static site generator
*HTML* - Generated pages were HTML5


## Installation and Setup

To run the project locally, follow these steps:

1. Install Node.js, find it here https://nodejs.org/
2. Copy file from github repository, named 'weatherly': https://github.com/Dopeyhead/Weatherly 
4. Open in code editory and install the required dependencies: with "npm install"
5. Start 11ty's site generator and development server with "npm.cmd start"
6. Open the local address provided in the terminal to view the website


## Project Structure

All relevant folders and files in the main project folder

- *src/_data/* – Contains the weatherData.js which has an array of objects used as static weather data
- *src/_includes/* – Contains layout and components folders which house templates
- *src/_includes/layout/* - Contains base.njk the basic layout of all pages
- *src/_includes/components/* - Contains weather cards used on dashboard, navbar and footer nunjucks files 
- *src/css/* – Contains the custom website stylesheet style.css
- *src/js/* – Contains the main.js which houses all Javascript for the project
- *src/images/* – Contains the city images used on the dashboard
- *src/index.njk* – Main weather dashboard template
- *src/city-focus.njk* – Template used to generate individual city pages
- *src/settings.njk* – User settings page
- *.eleventy.js* – Config file for Eleventy


## Contribution Guidelnes

The project could use contributions from other developers to finish parts or add more funcitonalty

### Needs Finishing:
- About page: Never finished but could have more information about the website for the user
- Mobile functionality: while it works on small screens ok the bulma tables could have more modifiers added to make the design work better on mobile devices

### Future Development:
- Adding more cities and weather information.
- Using APIs to pull data from current weather information
- Favourite city selected for city focus and adding 'favourite city' to navbar that links to this city focus page

## Sources and Documentation

- Bulma CSS framework: https://bulma.io/
- Eleventy documentation: https://www.11ty.dev/docs/
- Nunjucks documentation: https://mozilla.github.io/nunjucks/
- Images all sourced from: https://unsplash.com/