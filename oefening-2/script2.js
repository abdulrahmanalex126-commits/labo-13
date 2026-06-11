const firstNames = ["Emma", "Liam", "Sophie", "Noah", "Fatima"];
const lastNames = ["Pietersen", "de Vries", "Bakker", "Legrand", "Errazzouki"];

if (firstNames.length !== lastNames.length) {
  console.error("Fout:De lengte van de arrays is niet gelijk.");
} else {
  const fullNames = [];

  for (let index = 0; index < firstNames.length; index++) {
    const fullName = firstNames[index] + " " + lastNames[index];

    fullNames.push(fullName);
  }

  console.log(fullNames);
}
