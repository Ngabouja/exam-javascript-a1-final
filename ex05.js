function apprecierTemperature(temperature) {
	if (temperature >= 30) {
		return "Caniculaire";
	}
	if (temperature >= 20) {
		return "Chaud";
	}
	if (temperature >= 10) {
		return "Doux";
	}

	// if (Température >= 0) {
	// 	return "Frais";
	// }
	// if (Température < 0) {
	// 	return "Glacial";
	// }
}

console.log(apprecierTemperature(30)); // Résultat attendu : "Caniculaire"
console.log(apprecierTemperature(25)); // Résultat attendu : "Chaud"
console.log(apprecierTemperature(15)); // Résultat attendu : "Doux"
console.log(apprecierTemperature(0)); // Résultat attendu : "Frais"
console.log(apprecierTemperature(-7)); // Résultat attendu : "Glacial"
