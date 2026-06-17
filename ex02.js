function convertirEnCentimetres(metres, centimetres) {
	if (metres == 0) {
		return (metres = 0) + centimetres;
	} else {
		return (metres = 100 * metres) + centimetres;
	}
}

console.log(convertirEnCentimetres(1, 30)); // Résultat attendu : 130
console.log(convertirEnCentimetres(0, 45)); // Résultat attendu : 45
console.log(convertirEnCentimetres(2, 0)); // Résultat attendu : 200
