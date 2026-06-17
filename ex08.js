function compterPositifs(tab) {
	let positifs = 0;

	for (let i = 0; i < tab.length; i++) {
		if (tab[i] > 0) {
			positifs += tab[i];
		}
	}

	return positifs;
}

console.log(compterPositifs([1, -2, -5, 0, 3])); // Résultat attendu : 2
console.log(compterPositifs([4, 8, 15, 16])); // Résultat attendu : 4
console.log(compterPositifs([-1, -2, -3])); // Résultat attendu : 0
