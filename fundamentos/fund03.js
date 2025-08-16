//3) Escreva um programa que faça a conversão de temperaturas entre Celsius e Fahrenheit.

const temperaturaCelsius = 25;
const temperaturaFahrenheit = 77;

const celsiusParaFahrenheit = (celsius) => (celsius * 9/5) + 32;
const fahrenheitParaCelsius = (fahrenheit) => (fahrenheit - 32) * 5/9;

console.log(`${temperaturaCelsius}°C é igual a ${celsiusParaFahrenheit(temperaturaCelsius)}°F`);
console.log(`${temperaturaFahrenheit}°F é igual a ${fahrenheitParaCelsius(temperaturaFahrenheit)}°C`);