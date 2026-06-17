function filtrerPairs(tab) {
	let pairs = [];

	for (let i = 0; i < tab.length; i++) {
		if (tab[i] % 2 == 0) {
			pairs.push(tab[i]);
		}
	}

	return pairs;
}

console.log(filtrerPairs([1, 2, 3, 4, 5, 6])); // Résultat attendu : [2, 4, 6]
console.log(filtrerPairs([1, 3, 5])); // Résultat attendu : []
console.log(filtrerPairs([-2, -1, 0, 1, 2])); // Résultat attendu : [-2, 0, 2]
