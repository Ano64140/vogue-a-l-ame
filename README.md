# Vogue à l’âme

Un déjeuner en terrasse, une bouteille de rosé et des glaçons à subtiliser au serveur. Un jeu de timing sur téléphone ou ordinateur, avec une tête photographique sur un corps en papier découpé.

## Jouer

Touchez **À table !**, puis touchez la **main** lorsque le message **À portée !** apparaît. Un glaçon rapporte une cigarette fictive. Une seule prise est possible par passage du serveur. Le service dure **45 secondes**, suivi d’une **pause clope de 15 secondes**, puis le résultat et le bouton pour rejouer apparaissent.

Le serveur accélère progressivement. Le record reste sur l’appareil. Le son est désactivé au départ ; le bouton ♪ l’active. Le bouton Ⅱ suspend la partie. Changer d’onglet suspend aussi le chronomètre. Au clavier : Espace ou Entrée sur la main, Échap pour mettre en pause.

## Publier sur GitHub Pages

1. Créez un dépôt GitHub et importez tous les fichiers du projet, en conservant les dossiers `assets` et `tests`.
2. Dans **Settings → Pages**, choisissez **Deploy from a branch**.
3. Sélectionnez la branche **main**, dossier **/ (root)**, puis **Save**.
4. GitHub indiquera l’adresse du jeu sur cette même page après la publication.

Aucune installation, compilation, clé ou base de données n’est nécessaire. Tous les chemins sont relatifs, compatibles avec une adresse de type `https://votre-compte.github.io/vogue-a-l-ame/`.

## Essayer sur l’ordinateur

Avec Node.js installé, lancez `npm start`, puis ouvrez `http://127.0.0.1:4173`. Tests des règles : `npm test`.

## Fichiers

- `index.html` : interface et décor du restaurant dessiné en SVG.
- `style.css` : présentation et adaptation au téléphone.
- `engine.mjs` : règles, chronomètre et passages du serveur.
- `game.mjs` : commandes, animations, sons et sauvegarde locale du record.
- `assets/head.png` : tête détourée, issue de la photo fournie.

La photo source complète n’est pas incluse. Le jeu reste entièrement local dans le navigateur, sans analyse de fréquentation ni échange avec un serveur.
