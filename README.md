# Site AmCham Algeria

Site statique (HTML/CSS/JS, sans dépendance) réalisé d'après les maquettes PDF du dossier
`AmCham - site web - design pages internes`.

## Pages

| Fichier | Maquette |
|---|---|
| `index.html` | Acceuil.pdf |
| `about.html` | About Us.pdf |
| `members.html` | Our active members.pdf |
| `how-to-join.html` | How to join.pdf + How to join_Déroulé.pdf (sous-menu Steps / Benefits / Tiers) |
| `benefits.html` | Benefits.pdf |
| `tiers.html` | Tier.pdf |
| `news.html` | News.pdf |
| `contact.html` | Contact us.pdf |
| `inscription.html` | Inscription.pdf (bouton « Become member ») |
| `404.html` | Error page.pdf |
| `services.html` | Document « AmCham Web Content » — Services (membres / non-membres) |
| `doing-business.html` | Document « AmCham Web Content » — Doing Business (8 rubriques + formulaire d'opportunités) |

## Lancer en local

```powershell
python -m http.server 8080 --directory site
```

Puis ouvrir http://localhost:8080. Les fichiers peuvent aussi être ouverts directement dans le navigateur.

## Structure

- `assets/css/style.css` — styles (couleurs de la charte dans `:root`, responsive inclus)
- `assets/js/main.js` — menu mobile, sliders, animations, modal vidéo, formulaires
- `assets/img/` — photos et logos extraits des maquettes ; `logos/` = logos des membres

## À compléter

- Les formulaires (contact, inscription) affichent un message de confirmation mais **n'envoient rien** :
  à brancher sur un backend ou un service d'e-mail.
- Les textes « Lorem ipsum » des maquettes sont conservés tels quels.
- La vidéo « Watch Video » est un emplacement vide à remplacer.
- Liens « Legal » et « FAQs » du pied de page à définir.
