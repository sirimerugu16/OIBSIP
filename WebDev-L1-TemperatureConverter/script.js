function convertTemperature() {

    const temperature = parseFloat(document.getElementById("temperature").value);
    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;
    const result = document.getElementById("result");

    if (document.getElementById("temperature").value.trim() === "" || isNaN(temperature)) {
        result.innerHTML = "Please enter a valid temperature!";
        return;
    }

    if (fromUnit === "Kelvin" && temperature < 0) {
        result.innerHTML = "Kelvin cannot be below 0!";
        return;
    }

    if (fromUnit === "Celsius" && temperature < -273.15) {
        result.innerHTML = "Temperature cannot be below absolute zero!";
        return;
    }

    if (fromUnit === "Fahrenheit" && temperature < -459.67) {
        result.innerHTML = "Temperature cannot be below absolute zero!";
        return;
    }

    let celsius;

    // Convert input to Celsius
    if (fromUnit === "Celsius") {
        celsius = temperature;
    } else if (fromUnit === "Fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    let converted;

    // Convert Celsius to selected unit
    if (toUnit === "Celsius") {
        converted = celsius;
    } else if (toUnit === "Fahrenheit") {
        converted = (celsius * 9 / 5) + 32;
    } else {
        converted = celsius + 273.15;
    }

    result.innerHTML = `${temperature} ${fromUnit} = ${converted.toFixed(2)} ${toUnit}`;
}

function clearFields() {
    document.getElementById("temperature").value = "";
    document.getElementById("fromUnit").value = "Celsius";
    document.getElementById("toUnit").value = "Fahrenheit";
    document.getElementById("result").innerHTML = "Result will appear here";
}