function trouverMaximum(tab) {
	let max = tab[0];
	for (let i = 0; i < tab.length; i++) {
		if (tab[i] > max) {
			max = tab[i];
		}
	}
	return max;
}

console.log(trouverMaximum([3, 1, 7, 2, 9])); // Résultat attendu : 9
console.log(trouverMaximum([10, -5, 3, 0])); // Résultat attendu : 10
console.log(trouverMaximum([42])); // Résultat attendu : 42
