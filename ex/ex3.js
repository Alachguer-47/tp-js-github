let notes = [12, 8, 15, 10, 7];

let somme = 0;
let meilleureNote = notes[0];
let nombreAdmis = 0;

for (let note of notes) {
    // 1. Pour la moyenne
    somme += note;

    // 2. Pour la meilleure note
    if (note > meilleureNote) {
        meilleureNote = note;
    }

    // 3. Pour le nombre de notes >= 10
    if (note >= 10) {
        nombreAdmis++;
    }
}

let moyenne = somme / notes.length;

// Affichage du résumé
console.log("--- Résumé des notes ---");
console.log(`Moyenne : ${moyenne}`);
console.log(`Meilleure note : ${meilleureNote}`);
console.log(`Nombre d'étudiants admis : ${nombreAdmis}`);