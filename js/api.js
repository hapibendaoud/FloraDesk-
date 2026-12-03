const dataJSON = "../data.json";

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
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=5&language=en&format=json&countryCode=MA`);
        if(!response.ok){
            throw new error("faild to get data", response.status);
        }
        const cityWeather = response.json();
        return cityWeather;
    } catch (error) {
        
    }
}