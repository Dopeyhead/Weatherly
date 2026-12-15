
// Array of cities as objects
// Their weather metrics are stored in a nested array each object representing a day of the week
const cities = [
    {
        city: "Dublin",
        image: "/images/dublin.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "11°C",
                "Min Temperature": "6°C",
                "Max Wind": "20 km/h",
                "Humidity": "84%",
                "Chance of Rain": "65%",
                "Precipitation": "3-6 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "12°C",
                "Min Temperature": "8°C",
                "Max Wind": "25 km/h",
                "Humidity": "79%",
                "Chance of Rain": "55%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "10°C",
                "Min Temperature": "5°C",
                "Max Wind": "18 km/h",
                "Humidity": "87%",
                "Chance of Rain": "75%",
                "Precipitation": "4-7 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "11°C",
                "Min Temperature": "7°C",
                "Max Wind": "22 km/h",
                "Humidity": "90%",
                "Chance of Rain": "80%",
                "Precipitation": "5-8 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "12°C",
                "Min Temperature": "6°C",
                "Max Wind": "24 km/h",
                "Humidity": "76%",
                "Chance of Rain": "45%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "10°C",
                "Min Temperature": "5°C",
                "Max Wind": "16 km/h",
                "Humidity": "82%",
                "Chance of Rain": "60%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "11°C",
                "Min Temperature": "6°C",
                "Max Wind": "19 km/h",
                "Humidity": "88%",
                "Chance of Rain": "70%",
                "Precipitation": "3-5 mm"
            }
        ]
    },
    {
        city: "London",
        image: "/images/london.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "12°C",
                "Min Temperature": "6°C",
                "Max Wind": "17 km/h",
                "Humidity": "78%",
                "Chance of Rain": "40%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "13°C",
                "Min Temperature": "7°C",
                "Max Wind": "20 km/h",
                "Humidity": "75%",
                "Chance of Rain": "35%",
                "Precipitation": "0-2 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "11°C",
                "Min Temperature": "5°C",
                "Max Wind": "15 km/h",
                "Humidity": "82%",
                "Chance of Rain": "55%",
                "Precipitation": "2-3 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "12°C",
                "Min Temperature": "7°C",
                "Max Wind": "18 km/h",
                "Humidity": "86%",
                "Chance of Rain": "65%",
                "Precipitation": "3-5 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "13°C",
                "Min Temperature": "8°C",
                "Max Wind": "21 km/h",
                "Humidity": "73%",
                "Chance of Rain": "30%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "11°C",
                "Min Temperature": "5°C",
                "Max Wind": "14 km/h",
                "Humidity": "80%",
                "Chance of Rain": "45%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "12°C",
                "Min Temperature": "6°C",
                "Max Wind": "16 km/h",
                "Humidity": "84%",
                "Chance of Rain": "60%",
                "Precipitation": "2-4 mm"
            }
        ]
    },
    {
        city: "Paris",
        image: "/images/paris.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "12°C",
                "Min Temperature": "6°C",
                "Max Wind": "13 km/h",
                "Humidity": "76%",
                "Chance of Rain": "35%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "13°C",
                "Min Temperature": "7°C",
                "Max Wind": "15 km/h",
                "Humidity": "72%",
                "Chance of Rain": "25%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "11°C",
                "Min Temperature": "5°C",
                "Max Wind": "12 km/h",
                "Humidity": "80%",
                "Chance of Rain": "45%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "12°C",
                "Min Temperature": "6°C",
                "Max Wind": "14 km/h",
                "Humidity": "84%",
                "Chance of Rain": "55%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "13°C",
                "Min Temperature": "8°C",
                "Max Wind": "16 km/h",
                "Humidity": "70%",
                "Chance of Rain": "20%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "11°C",
                "Min Temperature": "6°C",
                "Max Wind": "11 km/h",
                "Humidity": "78%",
                "Chance of Rain": "40%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "12°C",
                "Min Temperature": "7°C",
                "Max Wind": "13 km/h",
                "Humidity": "82%",
                "Chance of Rain": "50%",
                "Precipitation": "2-3 mm"
            }
        ]
    },
    {
        city: "Rome",
        image: "/images/rome.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "17°C",
                "Min Temperature": "10°C",
                "Max Wind": "11 km/h",
                "Humidity": "72%",
                "Chance of Rain": "30%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "18°C",
                "Min Temperature": "11°C",
                "Max Wind": "13 km/h",
                "Humidity": "68%",
                "Chance of Rain": "20%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "16°C",
                "Min Temperature": "9°C",
                "Max Wind": "10 km/h",
                "Humidity": "75%",
                "Chance of Rain": "45%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "17°C",
                "Min Temperature": "10°C",
                "Max Wind": "12 km/h",
                "Humidity": "80%",
                "Chance of Rain": "55%",
                "Precipitation": "3-6 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "18°C",
                "Min Temperature": "12°C",
                "Max Wind": "14 km/h",
                "Humidity": "65%",
                "Chance of Rain": "15%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "16°C",
                "Min Temperature": "9°C",
                "Max Wind": "9 km/h",
                "Humidity": "73%",
                "Chance of Rain": "35%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "17°C",
                "Min Temperature": "10°C",
                "Max Wind": "11 km/h",
                "Humidity": "78%",
                "Chance of Rain": "50%",
                "Precipitation": "2-5 mm"
            }
        ]
    },
    {
        city: "Berlin",
        image: "/images/berlin.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "9°C",
                "Min Temperature": "3°C",
                "Max Wind": "15 km/h",
                "Humidity": "78%",
                "Chance of Rain": "40%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "10°C",
                "Min Temperature": "4°C",
                "Max Wind": "18 km/h",
                "Humidity": "74%",
                "Chance of Rain": "35%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "8°C",
                "Min Temperature": "2°C",
                "Max Wind": "13 km/h",
                "Humidity": "83%",
                "Chance of Rain": "50%",
                "Precipitation": "2-3 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "9°C",
                "Min Temperature": "3°C",
                "Max Wind": "16 km/h",
                "Humidity": "85%",
                "Chance of Rain": "55%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "10°C",
                "Min Temperature": "5°C",
                "Max Wind": "19 km/h",
                "Humidity": "72%",
                "Chance of Rain": "25%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "8°C",
                "Min Temperature": "2°C",
                "Max Wind": "12 km/h",
                "Humidity": "80%",
                "Chance of Rain": "45%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "9°C",
                "Min Temperature": "3°C",
                "Max Wind": "14 km/h",
                "Humidity": "82%",
                "Chance of Rain": "40%",
                "Precipitation": "1-2 mm"
            }
        ]
    },
    {
        city: "Madrid",
        image: "/images/madrid.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "14°C",
                "Min Temperature": "6°C",
                "Max Wind": "10 km/h",
                "Humidity": "60%",
                "Chance of Rain": "20%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "15°C",
                "Min Temperature": "7°C",
                "Max Wind": "12 km/h",
                "Humidity": "55%",
                "Chance of Rain": "15%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "13°C",
                "Min Temperature": "5°C",
                "Max Wind": "9 km/h",
                "Humidity": "65%",
                "Chance of Rain": "25%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "14°C",
                "Min Temperature": "6°C",
                "Max Wind": "11 km/h",
                "Humidity": "62%",
                "Chance of Rain": "20%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "15°C",
                "Min Temperature": "7°C",
                "Max Wind": "13 km/h",
                "Humidity": "50%",
                "Chance of Rain": "10%",
                "Precipitation": "0 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "13°C",
                "Min Temperature": "5°C",
                "Max Wind": "8 km/h",
                "Humidity": "68%",
                "Chance of Rain": "30%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "14°C",
                "Min Temperature": "6°C",
                "Max Wind": "10 km/h",
                "Humidity": "64%",
                "Chance of Rain": "25%",
                "Precipitation": "0-1 mm"
            }
        ]
    },
    {
        city: "Amsterdam",
        image: "/images/amsterdam.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "10°C",
                "Min Temperature": "5°C",
                "Max Wind": "20 km/h",
                "Humidity": "83%",
                "Chance of Rain": "60%",
                "Precipitation": "3-5 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "11°C",
                "Min Temperature": "6°C",
                "Max Wind": "24 km/h",
                "Humidity": "80%",
                "Chance of Rain": "55%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "9°C",
                "Min Temperature": "4°C",
                "Max Wind": "17 km/h",
                "Humidity": "86%",
                "Chance of Rain": "70%",
                "Precipitation": "4-6 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "10°C",
                "Min Temperature": "5°C",
                "Max Wind": "21 km/h",
                "Humidity": "88%",
                "Chance of Rain": "65%",
                "Precipitation": "3-5 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "11°C",
                "Min Temperature": "7°C",
                "Max Wind": "23 km/h",
                "Humidity": "77%",
                "Chance of Rain": "40%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "9°C",
                "Min Temperature": "4°C",
                "Max Wind": "16 km/h",
                "Humidity": "82%",
                "Chance of Rain": "55%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "10°C",
                "Min Temperature": "5°C",
                "Max Wind": "19 km/h",
                "Humidity": "85%",
                "Chance of Rain": "65%",
                "Precipitation": "3-5 mm"
            }
        ]
    },
    {
        city: "Athens",
        image: "/images/athens.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "18°C",
                "Min Temperature": "12°C",
                "Max Wind": "12 km/h",
                "Humidity": "67%",
                "Chance of Rain": "25%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "19°C",
                "Min Temperature": "13°C",
                "Max Wind": "14 km/h",
                "Humidity": "63%",
                "Chance of Rain": "20%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "17°C",
                "Min Temperature": "11°C",
                "Max Wind": "11 km/h",
                "Humidity": "70%",
                "Chance of Rain": "35%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "18°C",
                "Min Temperature": "12°C",
                "Max Wind": "13 km/h",
                "Humidity": "74%",
                "Chance of Rain": "40%",
                "Precipitation": "2-4 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "19°C",
                "Min Temperature": "14°C",
                "Max Wind": "15 km/h",
                "Humidity": "60%",
                "Chance of Rain": "15%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "17°C",
                "Min Temperature": "11°C",
                "Max Wind": "10 km/h",
                "Humidity": "68%",
                "Chance of Rain": "30%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "18°C",
                "Min Temperature": "12°C",
                "Max Wind": "12 km/h",
                "Humidity": "72%",
                "Chance of Rain": "35%",
                "Precipitation": "1-3 mm"
            }
        ]
    },
    {
        city: "Stockholm",
        image: "/images/stockholm.avif",
        metrics: [
            {
                "Day": "Friday",
                "Max Temperature": "5°C",
                "Min Temperature": "1°C",
                "Max Wind": "16 km/h",
                "Humidity": "82%",
                "Chance of Rain": "40%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Saturday",
                "Max Temperature": "6°C",
                "Min Temperature": "2°C",
                "Max Wind": "19 km/h",
                "Humidity": "78%",
                "Chance of Rain": "35%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Sunday",
                "Max Temperature": "4°C",
                "Min Temperature": "0°C",
                "Max Wind": "14 km/h",
                "Humidity": "85%",
                "Chance of Rain": "50%",
                "Precipitation": "1-3 mm"
            },
            {
                "Day": "Monday",
                "Max Temperature": "5°C",
                "Min Temperature": "1°C",
                "Max Wind": "17 km/h",
                "Humidity": "88%",
                "Chance of Rain": "55%",
                "Precipitation": "2-3 mm"
            },
            {
                "Day": "Tuesday",
                "Max Temperature": "6°C",
                "Min Temperature": "2°C",
                "Max Wind": "20 km/h",
                "Humidity": "76%",
                "Chance of Rain": "30%",
                "Precipitation": "0-1 mm"
            },
            {
                "Day": "Wednesday",
                "Max Temperature": "4°C",
                "Min Temperature": "-1°C",
                "Max Wind": "13 km/h",
                "Humidity": "83%",
                "Chance of Rain": "45%",
                "Precipitation": "1-2 mm"
            },
            {
                "Day": "Thursday",
                "Max Temperature": "5°C",
                "Min Temperature": "1°C",
                "Max Wind": "15 km/h",
                "Humidity": "80%",
                "Chance of Rain": "40%",
                "Precipitation": "1-2 mm"
            }
        ]
    }
];

// Export the cities array for use other files
module.exports = {
  cities
};