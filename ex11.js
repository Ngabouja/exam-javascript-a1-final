function trouverMoinsCher(tabProduits) {
	return tabProduits.filter((tab) => tab.prix < 90);
}

console.log(
	trouverMoinsCher([
		{ nom: "Télévision", prix: 499 },
		{ nom: "Casque audio", prix: 89 },
		{ nom: "Smartphone", prix: 649 },
	]),
);
// Résultat attendu : { nom: "Casque audio", prix: 89 }

console.log(
	trouverMoinsCher([
		{ nom: "Souris", prix: 25 },
		{ nom: "Clavier", prix: 75 },
	]),
);
// Résultat attendu : { nom: "Souris", prix: 25 }
