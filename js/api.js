const dataJSON = "../data.json";
// const weather_API = "https://geocoding-api.open-meteo.com/v1/search?name=agadir&count=1&language=fr";

export async function getDataFromPlanJS() {
    try {
        const response = await fetch(dataJSON);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        localStorage.setItem("plants", JSON.stringify(data));
        return data;
    } catch (error) {
        console.error("Failed to fetch plant data:", error);
        throw error;
    }
}
// getDataFromPlanJS()
export async function getWeather(cityName) {
    try {
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json&countryCode=MA`
        );
        
        if (!geoResponse.ok) {
            throw new Error(`Faild to get city informations: ${geoResponse.status}`);
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Te city not found");
        }

        const { latitude, longitude, name } = geoData.results[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code&timezone=auto`;       
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error(`Faild to get the weather: ${weatherResponse.status}`);
        }

        const weatherData = await weatherResponse.json();

        return {
            city: name,
            ...weatherData
        };

    } catch (error) {
        console.error("Error waihle getting data:", error.message);
        throw error;
    }
}
// const data = await getWeather("agadir");
// console.log(data);