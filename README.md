# 🎂 Birthday Bernard — Célébration DigiWeb SARL

Une page web interactive et festive créée par l'équipe **DigiWeb SARL** pour célébrer l'anniversaire de **Bernard**, développeur exceptionnel et pilier de l'équipe.

## ✨ Fonctionnalités

### 🎯 Sections principales

- **Hero Section** : Présentation élégante avec photo de Bernard et badges distintifs
- **Le Parcours** : 3 cartes mettant en avant son expertise, son leadership et son impact
- **Livre d'Or** : 20 messages personnalisés de l'équipe avec révélation progressive (countdown 5s)
- **Galerie Photo** : 6 moments inoubliables avec modal affichage des images en plein écran
- **Cadeau Surprise** : Révélation d'un certificat "Code Master" téléchargeable
- **Musique Festive** : Bouton pour contrôler la musique d'ambiance

### 🎨 Effets interactifs

- ✨ Système de confettis (bienvenue + interactions utilisateur)
- 📱 Navigation responsive avec drawer mobile
- 🎬 Animations de révélation au scroll
- ⌨️ Support clavier complet (ESC pour fermer modals)
- 🎵 Lecteur de musique intégré

## 🛠️ Technologies utilisées

- **HTML5** — Structure sémantique et accessible
- **CSS3** — Design moderne avec variables CSS, gradients, animations fluides
- **JavaScript Vanilla** — Interactivité sans dépendances
- **Font Awesome 6.5** — Icônes professionnelles
- **Canvas API** — Animations confettis
- **Web Audio API** — Gestion de la musique

## 📁 Structure du projet

```
Birthday_Bernard/
├── index.html                 # Page principale
├── README.md                  # Documentation
├── src/
│   ├── assets/               # Ressources multimédia
│   │   ├── logo.png         # Logo DigiWeb
│   │   ├── logoblanc.png    # Logo blanc pour footer
│   │   ├── hero.webp        # Photo de Bernard
│   │   ├── hero-bg.webp     # Image Projet Alpha
│   │   ├── hero-bg2.webp    # Fond hero
│   │   ├── 1.webp-6.webp    # Photos galerie
│   │   └── 3.mp3            # Musique d'ambiance
│   ├── css/
│   │   └── style.css        # Styles globaux
│   └── js/
│       └── scripts.js       # Logique interactive
```

## 🚀 Utilisation

### Installation
```bash
# Cloner le repository
$ git clone https://github.com/Angelo-FAGNON/birthday_bernard.git

# Ouvrir dans un navigateur
$ open index.html
```

### Ou directement en ligne
Accédez à la page web via un serveur HTTP (ex: `http://localhost:3000`)

## 📋 Contenu du site

### Messages de l'équipe
20 messages personnalisés de collègues de différents rôles:
- Développeurs Web
- Administrateurs Réseau
- Comptable
- Management

### Galerie de photos
6 moments mémorables :
1. 🖥️ Lancement Projet Alpha (2023)
2. ☕ Coffee & Code Night (2023)
3. 🏆 Hackathon Victory (2024)
4. 👥 Team Building (2023)
5. 📱 App Launch 500K (2023)
6. 🎓 DigiWeb Academy (2024)

### Certificat Code Master
Bernard reçoit officiellement le titre de **Code Master** avec téléchargement du badge en image PNG.

## 🎨 Personnalisation

### Couleurs
Les variables CSS sont définies dans `style.css` :
```css
--c-blue:       #0340b3
--c-gold:       #f5c218
--c-navy:       #0d1f3c
--c-white:      #ffffff
```

### Messages
Éditer le tableau `MSGS` dans `scripts.js` pour ajouter/modifier les messages.

### Images
Remplacer les fichiers `.webp` dans `src/assets/` par vos propres photos.

### Musique
Changer le fichier audio dans la balise `<audio>` de `index.html`.

## ♿ Accessibilité

- ✅ Structure HTML sémantique
- ✅ Attributs ARIA pour lecteurs d'écran
- ✅ Navigation complète au clavier
- ✅ Contraste des couleurs conforme WCAG
- ✅ Support du mode sombre (hérité du système)

## 📱 Responsive Design

- 📺 Desktop (1120px+)
- 💻 Tablet (600px - 1100px)
- 📱 Mobile (<600px)

Tous les éléments s'adaptent fluidement avec `clamp()` et media queries.

## 🔧 Développement

### Ajouter une nouvelle section
1. Créer la section HTML avec id unique
2. Ajouter les styles dans `style.css`
3. Ajouter la logique JavaScript dans `scripts.js` si nécessaire

### Déployer
```bash
$ git add .
$ git commit -m "feat: message"
$ git push origin main
```

## 📄 Licence

© 2026 **DigiWeb SARL** — Tous droits réservés

Créé avec ❤️ pour Bernard, développeur exceptionnel.

## 👥 Équipe

- **Angelo** — Développeur Web
- **Toute l'équipe DigiWeb SARL** — Messages et soutien

---

**Joyeux Anniversaire Bernard ! 🎉✨**
