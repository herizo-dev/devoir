// On attend que la page HTML soit complètement chargée
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Sélection des éléments HTML dont on aura besoin
    const scoreVous = document.getElementById("V");
    const scoreOrdinateur = document.getElementById("O");
    const messageResultat = document.getElementById("gagner");
    
    // Sélection des 3 images cliquables de l'utilisateur (dans la classe .parti1)
    const choixUtilisateurImages = document.querySelectorAll(".parti1 img");
    
    // Tableau contenant les choix possibles
    const choixPossibles = ["Pierre", "Feuille", "Ciseaux"];
    
    // Initialisation des scores
    let scoreJoueur = 0;
    let scorePC = 0;

    // 2. Écoute du clic sur les images de l'utilisateur
    choixUtilisateurImages.forEach((image, index) => {
        image.addEventListener("click", () => {
            // index 0 = Pierre (Pi.webp), 1 = Feuille (F.png), 2 = Ciseaux (C.png)
            const choixJoueur = choixPossibles[index];
            
            // Lancer le tour de jeu
            jouerUneManche(choixJoueur);
        });
    });

    // 3. Fonction principale du jeu
    function jouerUneManche(choixJoueur) {
        // Choix aléatoire de l'ordinateur (index entre 0 et 2)
        const indexAleatoire = Math.floor(Math.random() * 3);
        const choixPC = choixPossibles[indexAleatoire];
        
        // Détermination du résultat
        if (choixJoueur === choixPC) {
            // Cas d'égalité
            messageResultat.textContent = `Égalité ! L'ordi a aussi choisi ${choixPC}.`;
        } 
        else if (
            (choixJoueur === "Pierre" && choixPC === "Ciseaux") ||
            (choixJoueur === "Feuille" && choixPC === "Pierre") ||
            (choixJoueur === "Ciseaux" && choixPC === "Feuille")
        ) {
            // Cas où le joueur gagne
            scoreJoueur++;
            scoreVous.textContent = scoreJoueur;
            messageResultat.textContent = `Gagné ! ${choixJoueur} bat ${choixPC}.`;
        } 
        else {
            // Cas où l'ordinateur gagne
            scorePC++;
            scoreOrdinateur.textContent = scorePC;
            messageResultat.textContent = `Perdu ! ${choixPC} bat ${choixJoueur}.`;
        }
    }
});