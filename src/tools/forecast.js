const request=require("request")
const forecast = (latitude, longitude, callback) => {
    const url = "http://api.weatherapi.com/v1/current.json?key=5c984893b08c429f9e8123956252402&q=" + latitude + "," + longitude;

    request({ url, json: true }, (error, response) => {
        if (error) {
            callback("unable to find this page", undefined);
        } else if (response.body.error) {
            callback(response.body.error.message, undefined);
        } else {
            callback(undefined,"the weather is "+ response.body.current.condition.text +" and the tempreture there "+ response.body.current.temp_c+" celsius");
        }
    });
}
module.exports=forecast