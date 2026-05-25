import './styles.css';



// example:
// 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/london?key=11111111111111111'
const VISUAL_CROSSING_ENDPOINT = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

const APIKEY = 'FTXB3JQ2S2W6FAZDTXT937ZPD';

// text box for weather output

const newDiv = document.createElement('div');
newDiv.style.border = '1px solid blue';
newDiv.style.borderRadius = "5px";
newDiv.style.padding =  "20px";
newDiv.style.backgroundColor = "lightblue";

document.getElementById('content').appendChild(newDiv);



// get form, note: no need of camelCase for weatherForm (weather-form) inside double quotes
const weatherForm = document.getElementById("weather-form");

// submit button
const button = document.querySelector('.buttonClass');
button.addEventListener('click', (e) => {
    e.preventDefault();  // Stop form from submitting
    console.log('Button clicked!');

    const formData = new FormData(weatherForm);
    console.log('Form entries: ');
    for (let [key, value] of formData.entries()) {
        console.log(`key: ${key}, value: ${value}`);
    }

    const city = formData.get('cityName');
    getWeather(city);
});


async function getWeather(location) {
    console.log('Getting weather for ' + location);

    try {
        const startTime = Date.now();
        const response = await fetch(`${VISUAL_CROSSING_ENDPOINT}/${location}?unitGroup=metric&key=${APIKEY}&contentType=json`);
        const data = await response.json();
        const endTime = Date.now();
        console.log(data);
        const temp = data.currentConditions.temp;
        const timeDiff = endTime - startTime;
        newDiv.textContent = `Current Weather at ${location} is ${temp}. The response started at ${startTime} and returned at ${endTime} and took ${timeDiff} ms`;
    } catch (error) {
        console.error(error);
    }
}
