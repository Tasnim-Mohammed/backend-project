
let form = document.getElementById("form1"); 
form.addEventListener('submit' , (e)=>{
    e.preventDefault()
    setTimeout(weatherRun,2000)
   
})

const countryDIV = document.getElementById('country');
const forecastDIV = document.getElementById('forecast');
const longitudeDIV = document.getElementById('longitude');
const latitudeDIV = document.getElementById('latitude');
const errorDIV = document.getElementById('error');
const staticDIV = document.getElementById('static');

let weatherRun = async () => {
    try {
        const address = document.getElementById('countryName').value;
        const response = await fetch('http://localhost:3000/weather?address='+address);
        const data = await response.json();
        if (data.error) {
            staticDIV.style.display="none";
            countryDIV.style.display="none";
            forecastDIV.style.display="none";
            longitudeDIV.style.display="none";
            latitudeDIV.style.display="none";
            countryDIV.innerText = "";
            forecastDIV.innerText = "";
            longitudeDIV.innerText = "";
            latitudeDIV.innerText = "";
            errorDIV.style.display="block";
            errorDIV.innerText = data.error;
        } else {
            staticDIV.style.display="none";
            countryDIV.style.display="block";
            longitudeDIV.style.display="block";
            latitudeDIV.style.display="block";
            forecastDIV.style.display="block";
            countryDIV.innerText ="Country: "+ data.location;
            forecastDIV.innerText = "Forecast: "+data.forecast;
            longitudeDIV.innerText = "Longitude: "+data.longitude;
            latitudeDIV.innerText =" Latitude: "+ data.latitude;
            errorDIV.innerText = "";
        }
    } catch (e) {
        console.log(e);
    }
};
