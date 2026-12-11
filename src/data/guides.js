/**
 * Guides d'achat.
 * body : mini-markdown (## titre, ### sous-titre, - liste, | tableau |, **gras**, [lien](/url)).
 * products : fiches citées, affichées en fin de guide. related : guides liés. faqs : questions visibles + FAQPage.
 * Ne pas inventer d'essais, d'avis ou de chiffres : s'en tenir aux fiches produits et aux repères usuels.
 */

const PUBLISHED = "2026-09-10"
const UPDATED = "2026-12-11"

export const GUIDES = [
  {
    slug: "quel-matos-de-boxe-acheter-pour-debuter",
    title: "Quel matos de boxe acheter pour débuter ?",
    description:
      "Le premier équipement de boxe : gants, bandes, protège-dents. Ce qu’il faut le jour du premier cours, ce qui peut attendre, et le budget à prévoir.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-de-boxe-ergo90-miami-vibe-noir",
      "bandes-de-boxe-elastiques-oko",
      "protege-dents-gel",
      "casque-barre-polycarbonate-noir",
    ],
    related: [
      "comment-choisir-ses-gants-de-boxe",
      "quelle-taille-de-gants-de-boxe-choisir",
      "materiel-de-boxe-anglaise-les-indispensables",
      "protections-de-boxe-casque-protege-dents-protege-tibias",
    ],
    faqs: [
      {
        q: "Faut-il acheter ses gants avant le premier cours de boxe ?",
        a: "Pas forcément. Beaucoup de clubs prêtent des gants pour les séances d’essai. Demande-le à l’inscription : tu achèteras ensuite une paire adaptée à ce que tu fais vraiment en cours.",
      },
      {
        q: "Quel budget prévoir pour débuter la boxe ?",
        a: "Dans le catalogue Metal Boxe, le trio de base (gants Ergo90, bandes Oko et protège-dents gel) représente environ 60 € en prix indicatifs. Le casque et le sac viennent plus tard, si besoin.",
      },
      {
        q: "Sous-gants ou bandes pour débuter ?",
        a: "Les bandes tiennent mieux le poignet et les métacarpes. Les sous-gants s’enfilent plus vite. Pour apprendre, les bandes restent le meilleur réflexe.",
      },
    ],
    body: `Pour le premier cours, tu n’as pas besoin d’un sac de 40 kg dans le salon. Tu as besoin de ce que le coach exige, et de ce qui évite de te blesser. Ce guide trie le matériel en trois niveaux : indispensable, utile rapidement, et facultatif.

## Avant d’acheter : demande au club

Chaque salle a ses habitudes. Certaines prêtent des gants pendant les premières semaines, d’autres imposent un casque dès le premier sparring, d’autres interdisent les gants de moins de 14 oz en opposition. Deux questions à poser à l’inscription :

- qu’est-ce qui est prêté par le club, et pendant combien de temps ?
- quel poids de gants et quelles protections sont demandés pour le sparring ?

Avec ces réponses, tu évites d’acheter en double.

## Le minimum pour commencer

### Une paire de gants polyvalente

Pour débuter, prends un gant d’entraînement à velcro qui couvre le sac, la technique et les pads. En 12 ou 14 oz, il reste utilisable pour un sparring léger chez la plupart des adultes. Les [gants Ergo90 Miami Vibe](/p/gants-de-boxe-ergo90-miami-vibe-noir) existent de 10 à 16 oz et sont pensés pour ce rôle de premier gant de club.

Ne prends pas un 10 oz « parce qu’il est plus léger » : il protège moins ton partenaire. Pour choisir la taille, consulte le guide [quelle taille de gants de boxe choisir](/guides-achat/quelle-taille-de-gants-de-boxe-choisir).

### Des bandes

Elles maintiennent le poignet et protègent les métacarpes à l’intérieur du gant. Dix minutes pour apprendre le bandage, et tu évites des semaines d’arrêt. Les [bandes élastiques Oko](/p/bandes-de-boxe-elastiques-oko) font 3,5 m, ce qui convient à une main adulte moyenne.

### Un protège-dents

Même pour un sparring léger. La plupart des salles refusent qu’on sparre sans. Un modèle thermoformable comme le [protège-dents gel](/p/protege-dents-gel), en version junior ou senior, se moule à ta mâchoire : suis la notice pour le chauffer, et range-le dans une boîte aérée.

## Ce qui vient ensuite

- **Un casque**, quand tu commences le sparring à la tête. Voir les [protections de boxe](/protections-boxe).
- **Une deuxième paire de gants**, plus lourde (16 oz), si tu sparres souvent : tu gardes la première pour le sac.
- **Une corde à sauter**, pour le cardio et le jeu de jambes.
- **Un sac de frappe**, seulement si tu veux t’entraîner chez toi. Lis d’abord [comment choisir un sac de frappe](/guides-achat/comment-choisir-un-sac-de-frappe).

## Les erreurs classiques du débutant

- Acheter un pack complet avant d’avoir suivi un seul cours.
- Prendre des gants trop légers pour sparrer.
- Laisser les gants mouillés dans le sac de sport : ils sentent mauvais en une semaine. Le guide [comment entretenir ses gants de boxe](/guides-achat/comment-entretenir-ses-gants-de-boxe) explique comment les faire durer.
- Oublier le protège-dents à la maison le jour du premier sparring.

## Récapitulatif

| Matériel | Quand | Prix indicatif au catalogue |
|---|---|---|
| Gants 12 ou 14 oz | Dès le début | 42,50 € (Ergo90) |
| Bandes | Dès le début | 7,65 € (Oko) |
| Protège-dents | Dès le premier sparring | 9,35 € (gel) |
| Casque | Sparring à la tête | 51 € (casque à barre) |

Retrouve toute la sélection [équipement débutant](/equipement-debutant).`,
  },
  {
    slug: "comment-choisir-ses-gants-de-boxe",
    title: "Comment choisir ses gants de boxe ?",
    description:
      "Sac, pads ou sparring, cuir ou synthétique, velcro ou lacets : les critères pour choisir ses gants de boxe, dans l’ordre où ils comptent.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-de-boxe-ergo90-miami-vibe-noir",
      "gants-de-boxe-cuir-sparring",
      "gants-de-boxe-cuir-apollon",
      "gants-de-boxe-cuir-pro-sirius-noir",
    ],
    related: [
      "quelle-taille-de-gants-de-boxe-choisir",
      "gants-de-boxe-10-oz-12-oz-14-oz-16-oz",
      "comment-entretenir-ses-gants-de-boxe",
      "gants-mma-ou-gants-de-boxe",
    ],
    faqs: [
      {
        q: "Peut-on utiliser les mêmes gants pour le sac et le sparring ?",
        a: "Au début, oui, avec un 14 ou 16 oz polyvalent. Quand tu t’entraînes souvent, deux paires durent plus longtemps : un gant plus léger pour le sac, un gant rembourré réservé au sparring.",
      },
      {
        q: "Gants en cuir ou en synthétique ?",
        a: "Le cuir supporte mieux un usage intensif et se patine. Le synthétique coûte moins cher et convient très bien pour débuter, à condition de bien le faire sécher.",
      },
      {
        q: "Les gants à lacets sont-ils meilleurs ?",
        a: "Ils maintiennent mieux le poignet, mais il faut quelqu’un pour les nouer. Ils sont surtout utilisés en compétition. Pour l’entraînement en club, le velcro est plus pratique.",
      },
    ],
    body: `Un gant de boxe n’est pas un accessoire de look. C’est ce qui se trouve entre tes métacarpes et le sac, ou le visage de ton partenaire. Voici les critères dans l’ordre où ils comptent.

## 1. L’usage : sac, pads, sparring ou compétition

C’est le premier critère, parce qu’il détermine le poids et le rembourrage.

- **Sac et technique** : un gant plus compact (10 ou 12 oz) donne de bonnes sensations. Les [gants cuir Apollon](/p/gants-de-boxe-cuir-apollon), de 8 à 14 oz, sont faits pour le sac, la technique et les pads.
- **Sparring** : la plupart des adultes utilisent du 14 ou du 16 oz pour protéger le partenaire. Les [gants cuir sparring](/p/gants-de-boxe-cuir-sparring) vont de 12 à 24 oz.
- **Compétition** : le règlement fixe le poids et souvent le type de fermeture. Les [gants cuir pro Sirius](/p/gants-de-boxe-cuir-pro-sirius-noir) à lacets sont prévus pour ce cadre. Vérifie toujours le règlement de ta fédération.
- **Un peu de tout** : un gant polyvalent velcro en 12 ou 14 oz, comme les [Ergo90](/p/gants-de-boxe-ergo90-miami-vibe-noir).

## 2. Le poids en onces

Les onces (oz) indiquent le poids du gant, pas la taille de ta main. Plus le gant est lourd, plus il contient de mousse. Le détail par poids est dans le guide [10 oz, 12 oz, 14 oz, 16 oz](/guides-achat/gants-de-boxe-10-oz-12-oz-14-oz-16-oz) et les repères selon ton gabarit dans [quelle taille de gants choisir](/guides-achat/quelle-taille-de-gants-de-boxe-choisir).

## 3. La fermeture : velcro ou lacets

| | Velcro | Lacets |
|---|---|---|
| Mise en place | Seul, en quelques secondes | Il faut quelqu’un pour nouer |
| Maintien du poignet | Bon | Très ferme |
| Usage typique | Entraînement en club | Compétition, sparring encadré |

## 4. La matière

Le **cuir** encaisse mieux un usage quotidien et se patine avec le temps, s’il est séché et entretenu. Le **synthétique** convient très bien pour débuter ou pour un usage de quelques séances par semaine. Dans les deux cas, ce qui tue un gant, c’est l’humidité.

## 5. L’ajustement

Essaie avec tes bandes, si possible au club. Le gant est bien ajusté quand :

- le poignet ne flotte pas une fois le velcro serré ;
- tu fermes le poing sans grand vide au bout des doigts ;
- le pouce est bien logé, sans être écrasé.

Un gant trop grand bouge à l’impact. Un gant trop étroit comprime la main et devient pénible dès le deuxième round.

## 6. Le budget

Dans le catalogue Metal Boxe, les gants de boxe vont d’environ 42 € (Ergo90) à 136 € (Legacy Horse Hair) en prix indicatifs. Pour débuter, inutile de viser le haut de gamme : un bon gant polyvalent suffit largement la première année.

Metal Boxe est une marque française que beaucoup de clubs connaissent. Ce n’est pas un argument magique, mais les tailles sont claires et la gamme couvre tous les usages.

Voir tous les [gants de boxe](/gants-de-boxe).`,
  },
  {
    slug: "quelle-taille-de-gants-de-boxe-choisir",
    title: "Quelle taille de gants de boxe choisir ?",
    description:
      "10, 12, 14 ou 16 oz : quelle taille de gants de boxe choisir selon ton poids, ton usage (sac ou sparring) et ton âge. Tableau de repères.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-de-boxe-ergo90-miami-vibe-noir",
      "gants-de-boxe-cuir-sparring",
      "gants-de-boxe-cuir-apollon",
      "gants-mma-fitness-one-enfant",
    ],
    related: [
      "gants-de-boxe-10-oz-12-oz-14-oz-16-oz",
      "comment-choisir-ses-gants-de-boxe",
      "materiel-de-boxe-pour-enfant",
      "quel-matos-de-boxe-acheter-pour-debuter",
    ],
    faqs: [
      {
        q: "Quelle taille de gants pour une femme qui débute ?",
        a: "Le critère est le poids et l’usage, pas le genre. Pour une pratiquante de moins de 60 kg, du 10 ou 12 oz pour le sac et du 12 ou 14 oz pour le sparring sont des repères courants. Le club peut imposer un minimum.",
      },
      {
        q: "Un gant trop lourd est-il un problème ?",
        a: "Pour le sparring, un gant un peu plus lourd protège davantage. Mais s’il est trop lourd pour ton gabarit, tu fatigues vite et tu baisses la garde. Reste dans les repères de ton poids.",
      },
      {
        q: "Les onces correspondent-elles à la taille de la main ?",
        a: "Non. Les onces mesurent le poids du gant. Certains modèles existent aussi en version large (XL) pour les grandes mains, comme le Legacy Horse Hair en 10 oz XL.",
      },
    ],
    body: `Les onces mesurent le poids du gant, pas la pointure de ta main : 1 oz vaut environ 28 g. Un 16 oz est plus lourd et contient plus de mousse qu’un 10 oz. Pour choisir, combine trois critères : ton poids, ton usage, et les règles de ton club.

## Les repères selon ton poids (sparring)

Ce sont des repères courants en club, pas une règle officielle. Ton coach ou le règlement de ta salle priment.

| Ton poids | Sparring | Sac et pads |
|---|---|---|
| Moins de 60 kg | 12 ou 14 oz | 10 ou 12 oz |
| 60 à 80 kg | 14 ou 16 oz | 12 ou 14 oz |
| Plus de 80 kg | 16 oz, parfois 18 oz | 14 ou 16 oz |

Les [gants cuir sparring](/p/gants-de-boxe-cuir-sparring) montent jusqu’à 24 oz, pour les gros gabarits ou le travail d’endurance des épaules.

## Adapter selon l’usage

### Pour le sac

Tu peux descendre d’une taille pour mieux sentir la frappe. Ne descends pas à 8 oz tous les soirs si tes poignets protestent : moins de mousse, c’est aussi plus de choc pour les articulations.

### Pour le sparring

Ne descends jamais sous le repère de ton poids. Le gant protège surtout ton partenaire. Beaucoup de clubs fixent un minimum, souvent 14 ou 16 oz pour les adultes.

### Pour un gant unique

Si tu ne veux qu’une paire, prends le poids de sparring de ton gabarit. Un 14 oz polyvalent comme les [Ergo90](/p/gants-de-boxe-ergo90-miami-vibe-noir) couvre sac, pads et sparring léger.

## Et pour les enfants ?

Pas de gants d’adulte. Un gant trop lourd fait baisser la garde et fatigue les épaules. Prends un modèle enfant et suis les consignes de l’école de boxe, qui encadre le sparring. Le guide [matériel de boxe pour enfant](/guides-achat/materiel-de-boxe-pour-enfant) détaille le sujet.

## Vérifier l’ajustement

Le poids ne suffit pas : la forme du gant compte. Avec tes bandes, le gant doit tenir le poignet sans flotter, et tes doigts doivent fermer le poing sans grand vide au bout. Si le gant flotte, il est trop grand ou sa forme ne te convient pas.

Les gants MMA, eux, se choisissent en tailles (S, M, L…) plutôt qu’en onces : voir [gants MMA ou gants de boxe](/guides-achat/gants-mma-ou-gants-de-boxe).

Guide lié : [gants 10, 12, 14, 16 oz : quelles différences](/guides-achat/gants-de-boxe-10-oz-12-oz-14-oz-16-oz).`,
  },
  {
    slug: "gants-de-boxe-10-oz-12-oz-14-oz-16-oz",
    title: "Gants de boxe 10 oz, 12 oz, 14 oz, 16 oz : quelles différences ?",
    description:
      "Différences entre gants de boxe 8, 10, 12, 14, 16 oz et plus : rembourrage, usage (sac, pads, sparring, compétition) et modèles correspondants.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-de-boxe-cuir-apollon",
      "gants-de-boxe-ergo90-miami-vibe-noir",
      "gants-de-boxe-cuir-sparring",
      "gants-de-boxe-legacy-horse-hair-noir",
    ],
    related: [
      "quelle-taille-de-gants-de-boxe-choisir",
      "comment-choisir-ses-gants-de-boxe",
      "quel-materiel-pour-s-entrainer-au-sac-de-frappe",
      "materiel-de-boxe-anglaise-les-indispensables",
    ],
    faqs: [
      {
        q: "Quelle est la différence entre un gant de 14 oz et un gant de 16 oz ?",
        a: "Le 16 oz pèse environ 57 g de plus et contient plus de mousse. Il protège davantage le partenaire en sparring. Le 14 oz est plus maniable et convient aux gabarits plus légers.",
      },
      {
        q: "Peut-on sparrer en 12 oz ?",
        a: "Pour un adulte léger et si le club l’accepte, oui. Pour la plupart des adultes, 14 ou 16 oz sont recommandés. Le règlement de ta salle a le dernier mot.",
      },
      {
        q: "À quoi servent les gants de 18 à 24 oz ?",
        a: "Ils protègent encore davantage le partenaire pour les gros gabarits, et alourdissent les bras pour travailler l’endurance des épaules.",
      },
    ],
    body: `Plus le chiffre est élevé, plus le gant est lourd et rembourré. Mais chaque poids a son usage. Voici ce qui change, poids par poids.

## Tableau récapitulatif

| Poids | Poids réel approx. | Usage principal | Exemples au catalogue |
|---|---|---|---|
| 8 oz | 227 g | Compétition (selon règlement), technique | Apollon, Sirius, Legacy |
| 10 oz | 283 g | Sac, vitesse, compétition | Apollon, Ergo90, Legacy |
| 12 oz | 340 g | Polyvalent léger, pads | Apollon, Ergo90, cuir sparring |
| 14 oz | 397 g | Compromis club, sparring gabarits légers | Ergo90, cuir sparring, Thai Series |
| 16 oz | 454 g | Sparring adulte standard | Ergo90, cuir sparring |
| 18 à 24 oz | 510 à 680 g | Gros gabarits, endurance | Cuir sparring |

## Poids par poids

### 8 et 10 oz : vitesse et sensations

Peu de mousse, beaucoup de sensations. On les utilise pour le sac, la vitesse et, selon le règlement, la compétition. Les [gants cuir Apollon](/p/gants-de-boxe-cuir-apollon) et les [Legacy Horse Hair](/p/gants-de-boxe-legacy-horse-hair-noir) existent en 8 et 10 oz. Ne sparre pas avec ces poids « parce que ça va plus vite » : ton partenaire n’est pas un sac.

### 12 oz : le polyvalent léger

Bon gant de pads et de sac. Suffisant pour le sparring d’un adulte léger si le club l’autorise, un peu juste pour un adulte costaud.

### 14 oz : le compromis du club

Tu tapes, tu sparres un peu, tes épaules ne souffrent pas trop. C’est souvent le meilleur choix pour une paire unique entre 60 et 75 kg. Les [Ergo90](/p/gants-de-boxe-ergo90-miami-vibe-noir) existent en 14 oz.

### 16 oz : la référence du sparring

Plus de mousse, plus de protection pour le partenaire. C’est le poids que beaucoup de clubs demandent pour le sparring adulte.

### 18 oz et plus

Pour les gros gabarits ou pour travailler l’endurance des épaules. Les [gants cuir sparring](/p/gants-de-boxe-cuir-sparring) vont jusqu’à 24 oz.

## Comment choisir entre deux poids ?

- Tu hésites pour le sparring : prends le plus lourd.
- Tu hésites pour le sac : prends le plus léger, sauf si tes poignets sont sensibles.
- Tu ne veux qu’une paire : prends le poids de sparring de ton gabarit.

Les repères complets selon ton poids sont dans [quelle taille de gants de boxe choisir](/guides-achat/quelle-taille-de-gants-de-boxe-choisir).

Catalogue : [gants de boxe Metal Boxe](/gants-de-boxe).`,
  },
  {
    slug: "gants-mma-ou-gants-de-boxe",
    title: "Gants MMA ou gants de boxe : que choisir ?",
    description:
      "Différences entre gants MMA et gants de boxe : forme, rembourrage, tailles. Quel gant pour le sac, le sparring, le sol, et faut-il deux paires ?",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-mma-the-shell-noir",
      "gants-mma-hybrid",
      "gants-mma-combat-legacy",
      "gants-de-boxe-ergo90-miami-vibe-noir",
    ],
    related: [
      "quel-equipement-pour-commencer-le-mma",
      "comment-choisir-ses-gants-de-boxe",
      "matos-mma-les-essentiels-pour-debuter",
      "quelle-taille-de-gants-de-boxe-choisir",
    ],
    faqs: [
      {
        q: "Peut-on faire du MMA avec des gants de boxe ?",
        a: "Pour le travail debout au sac ou aux pads, oui. Mais dès qu’il y a des saisies ou du sol, les gants de boxe empêchent de serrer : il faut des gants MMA.",
      },
      {
        q: "Peut-on taper au sac avec des gants MMA ?",
        a: "Oui, c’est même courant en MMA. Ils protègent moins la main qu’un gant de boxe : garde des bandes et frappe moins fort au début.",
      },
      {
        q: "Comment choisir la taille d’un gant MMA ?",
        a: "Les gants MMA se choisissent en tailles (S à XXL selon les modèles) en fonction de la main. Le gant doit être ajusté sans comprimer, avec les doigts libres de se fermer.",
      },
    ],
    body: `Les deux se ressemblent de loin, mais ils ne servent pas à la même chose. Le gant de boxe protège pour frapper. Le gant MMA laisse les doigts libres pour saisir.

## Les différences en un tableau

| | Gant de boxe | Gant MMA |
|---|---|---|
| Forme | Main fermée, pouce attaché | Doigts libres |
| Rembourrage | Important (8 à 24 oz) | Plus fin, selon le modèle |
| Taille | En onces | En tailles (S à XXL) |
| Saisies et sol | Impossible | Oui |
| Protection du partenaire | Élevée | Plus faible |

## Les types de gants MMA

Tous les gants MMA ne se valent pas pour le sparring :

- **Gants de sparring**, plus moussés, comme les [The Shell](/p/gants-mma-the-shell-noir) en mousse injectée ou les [Legacy sparring](/p/gants-mma-sparring-legacy). La sensation se rapproche d’un gant de boxe, tout en laissant la main travailler au sol.
- **Gants hybrides**, comme les [gants Hybrid](/p/gants-mma-hybrid) : polyvalents, pour les drills, le sac MMA et le sparring léger. Un bon premier gant.
- **Gants de combat**, plus fins, comme les [Combat Legacy](/p/gants-mma-combat-legacy) ou les [The Claw](/p/gants-mma-the-claw-noir) : pour le travail spécifique. Le sparring quotidien reste plus sûr avec un modèle plus moussé.

## Quel gant pour quelle pratique ?

- **Boxe anglaise** : gants de boxe uniquement.
- **Boxe thaï, kick-boxing** : gants de boxe, souvent avec un poignet plus long. Voir les [gants Thai Series](/p/gants-de-boxe-cuir-thai-series).
- **MMA** : gants MMA pour le sol et les saisies. Beaucoup de pratiquants gardent aussi une paire de gants de boxe pour le sparring debout.
- **Grappling pur** : pas de gants.

## Faut-il deux paires ?

Si tu fais de la boxe et du MMA, oui. Avec un gant de boxe au sol, tu ne peux plus rien serrer. Avec un gant MMA fin en sparring boxe, tu exposes ta main et le visage de ton partenaire.

Si tu ne fais que du MMA, commence par un gant hybride ou de sparring, puis ajoute une paire de gants de boxe 16 oz si ta salle fait beaucoup de sparring debout.

Voir les [gants MMA](/gants-mma) et les [gants de boxe](/gants-de-boxe).`,
  },
  {
    slug: "quel-equipement-pour-commencer-le-mma",
    title: "Quel équipement pour commencer le MMA ?",
    description:
      "L’équipement pour débuter le MMA : gants, protège-dents, coquille, short, protège-tibias, genouillères. Ce qu’il faut au premier cours et ce qui peut attendre.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-mma-hybrid",
      "protege-dents-gel",
      "protege-tibia-pied-blade-miami-vibe",
      "genouillere-mma-neoprene",
    ],
    related: [
      "matos-mma-les-essentiels-pour-debuter",
      "gants-mma-ou-gants-de-boxe",
      "protections-de-boxe-casque-protege-dents-protege-tibias",
      "quel-equipement-pour-les-sports-de-combat",
    ],
    faqs: [
      {
        q: "Que faut-il apporter au premier cours de MMA ?",
        a: "Une tenue de sport souple (short sans poches ni fermeture), une bouteille d’eau, un protège-dents et, pour les hommes, une coquille. Demande au club si des gants sont prêtés.",
      },
      {
        q: "Faut-il des protège-tibias pour débuter le MMA ?",
        a: "Dès que les coups de pied arrivent en exercice à deux, oui. Des modèles d’entrée de gamme comme les Blade suffisent pour les premiers mois.",
      },
      {
        q: "Les genouillères sont-elles obligatoires ?",
        a: "Rarement. Elles sont utiles si tu fais beaucoup de travail au sol ou de shoots, ou si tes genoux sont sensibles. Elles ne remplacent pas un avis médical.",
      },
    ],
    body: `Le MMA mélange la frappe et le sol. Ton équipement doit suivre les deux. Bonne nouvelle : pour commencer, la liste est courte.

## Le premier cours

Avant d’acheter quoi que ce soit, renseigne-toi auprès du club. Pour la séance d’essai, il faut en général :

- une tenue souple : short sans poches ni fermeture métallique, t-shirt ajusté ;
- une bouteille d’eau et une serviette ;
- un protège-dents, si des exercices à deux sont prévus ;
- une coquille pour les hommes.

Beaucoup de salles prêtent des gants pour les premières séances.

## Ce qu’il faut acheter rapidement

### Des gants MMA polyvalents

Prends un gant hybride ou de sparring, pas un gant de combat fin. Les [gants Hybrid](/p/gants-mma-hybrid), en S/M ou L/XL, servent pour les drills, le sac et le sparring léger. Pour comprendre les différents types, lis [gants MMA ou gants de boxe](/guides-achat/gants-mma-ou-gants-de-boxe).

### Un protège-dents

Indispensable dès qu’il y a de l’opposition. Le [protège-dents gel](/p/protege-dents-gel) se moule à la mâchoire.

### Des bandes

Sous les gants MMA aussi, elles maintiennent le poignet. Voir les [bandes Oko](/p/bandes-de-boxe-elastiques-oko).

### Un short de combat

Fendu sur les côtés, pour lever la jambe et passer au sol sans gêne.

## Ce qui vient avec la pratique

- **Protège-tibias-pieds**, dès que les coups de pied arrivent à deux. Les [Blade Miami Vibe](/p/protege-tibia-pied-blade-miami-vibe) sont un bon modèle d’entrée. Quand tu sparres plus fort, passe à une mousse plus dense comme les [Legacy](/p/protege-tibias-pieds-mma-legacy).
- **Genouillères et coudières**, si tu fais beaucoup de sol, de shoots, ou si tes articulations sont sensibles : voir la [genouillère](/p/genouillere-mma-neoprene) et la [coudière](/p/coudiere-mma-neoprene) en néoprène.
- **Un casque**, selon les règles de ta salle pour le sparring.
- **Un rashguard**, pour limiter les frottements et les infections de peau au tapis.
- **Une paire de gants de boxe 16 oz**, si ta salle fait du sparring debout.

## L’erreur à éviter

Venir au premier cours avec des gants de boxe de 16 oz comme seuls gants : tu ne pourras pas travailler les saisies ni le sol.

Sélection complète : [matériel MMA](/materiel-mma) et [équipement débutant](/equipement-debutant).`,
  },
  {
    slug: "quel-materiel-pour-s-entrainer-au-sac-de-frappe",
    title: "Quel matériel pour s’entraîner au sac de frappe ?",
    description:
      "Sac, gants, bandes, fixation, espace : le matériel pour s’entraîner au sac de frappe à la maison ou en club, et les erreurs qui abîment les mains.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "sac-de-frappe-indiana",
      "sac-de-frappe-plein-club-line",
      "gants-de-boxe-cuir-apollon",
      "bandes-de-boxe-elastiques-oko",
    ],
    related: [
      "comment-choisir-un-sac-de-frappe",
      "gants-de-boxe-10-oz-12-oz-14-oz-16-oz",
      "comment-entretenir-ses-gants-de-boxe",
      "quel-matos-de-boxe-acheter-pour-debuter",
    ],
    faqs: [
      {
        q: "Peut-on frapper un sac sans gants ?",
        a: "C’est déconseillé. Sans gants ni bandes, les articulations et la peau des mains s’abîment vite. Même pour une séance courte, mets au minimum des bandes et des gants.",
      },
      {
        q: "Quels gants pour le sac de frappe ?",
        a: "Un gant de 10 à 14 oz selon ton gabarit. Garde si possible une paire réservée au sac, pour ne pas user tes gants de sparring.",
      },
      {
        q: "Combien de temps frapper au sac ?",
        a: "Travaille en rounds, par exemple 3 minutes de frappe et 1 minute de récupération, comme en combat. Commence par quelques rounds et augmente progressivement.",
      },
    ],
    body: `Un sac sans gants, tu te détruis les mains. Des gants sans bandes, tu tiens deux semaines. Voici tout ce qu’il faut pour un entraînement au sac sûr et efficace.

## Le sac lui-même

Le choix dépend surtout de l’endroit où tu vas l’installer. Il est détaillé dans le guide [comment choisir un sac de frappe](/guides-achat/comment-choisir-un-sac-de-frappe). En résumé :

- à la maison : un sac suspendu de taille moyenne, comme le [sac Indiana](/p/sac-de-frappe-indiana), disponible de 90 à 170 cm ;
- en salle, ou dans une cave bien ancrée : un sac plein et haut, comme le [sac plein Club Line](/p/sac-de-frappe-plein-club-line) de 180 cm.

## La fixation

C’est le point le plus souvent négligé. Un sac suspendu exerce de fortes contraintes sur son point d’ancrage à chaque coup.

- Vérifie la nature du plafond : béton, poutre ou placo.
- Utilise un crochet et une chaîne adaptés au poids du sac.
- Fais poser l’ancrage par quelqu’un de compétent si tu n’es pas bricoleur. Un sac qui tombe peut casser un plancher, ou un pied.
- Contrôle régulièrement crochet, chaînes et sangles.

## Les gants de sac

Un gant de 10 à 14 oz selon ton gabarit. Les [gants cuir Apollon](/p/gants-de-boxe-cuir-apollon), de 8 à 14 oz, sont faits pour le sac et la technique. Si tu sparres aussi, garde une paire séparée pour le sparring : le sac use les gants plus vite.

## Les bandes

Non négociables. Le sac renvoie de l’énergie dans le poignet à chaque coup. Les [bandes Oko](/p/bandes-de-boxe-elastiques-oko) font 3,5 m : assez pour une main adulte moyenne.

## L’espace autour

Il te faut de la place pour tourner autour du sac, avancer et reculer. Un sac coincé dans un couloir t’apprend de mauvais déplacements. Pense aussi au bruit si tu vis en appartement : un tapis de sol et des horaires raisonnables évitent les conflits de voisinage.

## Les accessoires utiles

- Une corde à sauter pour l’échauffement.
- Un minuteur de rounds (une application suffit).
- Un tapis de sol pour amortir.
- Un [bouclier de frappe](/p/bouclier-de-frappe-droit), si tu t’entraînes avec un partenaire qui le tient.

## Les erreurs qui blessent

- Frapper fort dès la première minute, sans échauffement.
- Frapper poignet cassé : le poing doit rester aligné avec l’avant-bras.
- Toujours frapper au même endroit, avec le même bras.
- Laisser les gants humides après la séance : lis [comment entretenir ses gants](/guides-achat/comment-entretenir-ses-gants-de-boxe).

Voir les [sacs de frappe](/sacs-de-frappe). Un sac est un colis encombrant : les conditions de livraison seront précisées sur la page [livraison](/livraison) à l’ouverture des ventes.`,
  },
  {
    slug: "quel-equipement-pour-les-sports-de-combat",
    title: "Quel équipement pour les sports de combat ?",
    description:
      "Vue d’ensemble de l’équipement par discipline : boxe anglaise, boxe thaï et kick-boxing, MMA, grappling. Tableau comparatif et matériel commun.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "protege-dents-gel",
      "bandes-de-boxe-elastiques-oko",
      "protege-tibia-pied-blade-miami-vibe",
      "gants-de-boxe-cuir-thai-series",
    ],
    related: [
      "quel-equipement-pour-commencer-le-mma",
      "materiel-de-boxe-anglaise-les-indispensables",
      "protections-de-boxe-casque-protege-dents-protege-tibias",
      "gants-mma-ou-gants-de-boxe",
    ],
    faqs: [
      {
        q: "Quel équipement est commun à tous les sports de combat ?",
        a: "Le protège-dents dès qu’il y a de l’opposition, et des bandes dès qu’on porte des gants. Le reste dépend de la discipline.",
      },
      {
        q: "Peut-on utiliser le même équipement en boxe thaï et en MMA ?",
        a: "En partie : protège-dents, bandes, protège-tibias-pieds et short se partagent. Les gants, eux, diffèrent : gants de boxe en thaï, gants MMA pour le sol.",
      },
      {
        q: "Faut-il acheter un pack complet ?",
        a: "Rarement. Les packs contiennent souvent des pièces inutiles pour ta discipline. Mieux vaut acheter pièce par pièce, en suivant ce que demande ton club.",
      },
    ],
    body: `Chaque discipline a son règlement et son matériel. Le plus cher n’est pas le plus utile, et ce qui sert en boxe anglaise ne suffit pas toujours en boxe thaï ou en MMA.

## Le matériel par discipline

| Discipline | Gants | Protections | Tenue |
|---|---|---|---|
| Boxe anglaise | Gants de boxe | Protège-dents, casque pour le sparring | Short, chaussures de boxe facultatives |
| Boxe thaï, kick-boxing | Gants de boxe | Protège-dents, protège-tibias-pieds, parfois coudières | Short de thaï ou de kick |
| MMA | Gants MMA | Protège-dents, coquille, protège-tibias-pieds | Short de combat, rashguard |
| Grappling, JJB, lutte | Aucun | Protège-dents conseillé, genouillères selon pratique | Kimono ou rashguard et short |

## La base commune

### Le protège-dents

Le moins cher, le plus oublié, le plus utile. Dès qu’il y a de l’opposition, il protège les dents et les lèvres. Voir le [protège-dents gel](/p/protege-dents-gel), en version junior ou senior.

### Les bandes

Dès que tu portes des gants, de boxe ou MMA. Voir les [bandes Oko](/p/bandes-de-boxe-elastiques-oko).

## Ce qui change selon la discipline

### Boxe anglaise

Uniquement les poings : gants, bandes, protège-dents, casque pour le sparring. Pas de protège-tibias. Détails dans [matériel de boxe anglaise : les indispensables](/guides-achat/materiel-de-boxe-anglaise-les-indispensables).

### Boxe thaï et kick-boxing

On ajoute les jambes. Les protège-tibias-pieds deviennent indispensables en sparring : les [Blade](/p/protege-tibia-pied-blade-miami-vibe) pour débuter, les [Legacy](/p/protege-tibias-pieds-mma-legacy) quand le sparring devient plus intense. En thaï, beaucoup de pratiquants préfèrent des gants à poignet long, comme les [Thai Series](/p/gants-de-boxe-cuir-thai-series).

### MMA

Frappe et sol : gants MMA, coquille, protège-tibias, et souvent genouillères et rashguard. Voir [quel équipement pour commencer le MMA](/guides-achat/quel-equipement-pour-commencer-le-mma).

### Grappling et arts martiaux au sol

Pas de gants. Un kimono si la salle pratique avec, sinon un rashguard et un short. Les [genouillères](/p/genouillere-mma-neoprene) et [coudières](/p/coudiere-mma-neoprene) en néoprène sont utiles au sol. Voir la page [arts martiaux](/arts-martiaux).

## La bonne méthode

1. Demande la liste du club, avec ce qui est prêté.
2. Achète d’abord le protège-dents, les bandes et les gants adaptés.
3. Ajoute les protections au fil de la pratique, quand le sparring arrive.
4. Évite les packs de 12 pièces : tu n’utiliseras pas la moitié.

Voir aussi notre sélection [sports de combat](/sports-de-combat) et tous les [guides d’achat](/guides-achat).`,
  },
  {
    slug: "materiel-de-boxe-pour-enfant",
    title: "Matériel de boxe pour enfant : que faut-il acheter ?",
    description:
      "Gants, protège-dents junior, short, protections : le matériel de boxe et de MMA pour enfant, ce qu’il faut acheter et ce que le club prête souvent.",
    published: PUBLISHED,
    updated: UPDATED,
    products: ["gants-mma-fitness-one-enfant", "fight-short-enfant-noir", "protege-dents-gel"],
    related: [
      "quelle-taille-de-gants-de-boxe-choisir",
      "quel-matos-de-boxe-acheter-pour-debuter",
      "protections-de-boxe-casque-protege-dents-protege-tibias",
      "quel-equipement-pour-commencer-le-mma",
    ],
    faqs: [
      {
        q: "À partir de quel âge un enfant peut-il faire de la boxe ?",
        a: "Cela dépend des clubs et des fédérations : beaucoup proposent des cours dès 6 ou 7 ans, sous forme ludique et sans opposition dure. Renseigne-toi auprès du club.",
      },
      {
        q: "Faut-il un protège-dents pour un enfant ?",
        a: "Oui, dès qu’il y a des exercices à deux. Prends une taille junior, moulée à sa mâchoire, et remplace-la quand ses dents changent.",
      },
      {
        q: "Peut-on prêter ses gants d’adulte à un enfant ?",
        a: "Non. Trop lourds et trop grands, ils fatiguent les épaules, font baisser la garde et protègent mal la main.",
      },
    ],
    body: `Un enfant n’est pas un adulte miniature. Des gants trop lourds lui font baisser la garde. Un casque trop grand tourne sur sa tête. Le bon matériel est d’abord un matériel à sa taille, et en quantité raisonnable : il va grandir.

## Avant d’acheter

Parle au club. Beaucoup d’écoles de boxe et de MMA pour enfants :

- prêtent le casque, les protections et parfois les gants ;
- imposent une tenue ou une couleur ;
- n’autorisent pas le sparring dur, voire pas de sparring du tout avant un certain âge.

## Ce qu’il faut acheter

### Des gants à sa taille

Pas de gants d’adulte. Pour les cours enfants de MMA ou de pankration, les [gants MMA Fitness One enfant](/p/gants-mma-fitness-one-enfant) sont faits pour les petites mains. En boxe anglaise, prends un gant enfant léger et suis les consignes du coach.

### Un protège-dents junior

Dès qu’il y a des exercices à deux. Le [protège-dents gel](/p/protege-dents-gel) existe en taille junior. Remplace-le quand la dentition change : un protège-dents mal ajusté protège mal.

### Un short de sport

Un short qui laisse bouger les jambes. Le [fight short enfant](/p/fight-short-enfant-noir) existe en 6-8, 8-10 et 10-12 ans, pour le MMA, la boxe et le kick. Lavage à 30 °C.

## Ce qui est souvent prêté

- Le casque.
- Les protège-tibias pour la boxe pieds-poings.
- Parfois les gants pour les premières séances.

N’achète ces pièces que si le club le demande.

## Grandir sans tout racheter

- Prends les tailles un peu justes plutôt qu’« il grandira dedans » pour les protections : une protection trop grande bouge et protège mal.
- Le short peut être pris un peu plus grand, ce n’est pas un équipement de protection.
- Fais sécher gants et protections après chaque cours : les salles sont souvent humides.

## La sécurité avant tout

Le sparring des enfants doit toujours être encadré par le coach. Le bon équipement limite les bobos, mais ne remplace ni l’encadrement ni des règles adaptées à l’âge.

Voir aussi [quelle taille de gants de boxe choisir](/guides-achat/quelle-taille-de-gants-de-boxe-choisir) et la sélection [textile combat](/textile-combat).`,
  },
  {
    slug: "protections-de-boxe-casque-protege-dents-protege-tibias",
    title: "Protections de boxe : casque, protège-dents, protège-tibias",
    description:
      "À quoi servent le casque, le protège-dents et les protège-tibias en boxe et sports de combat, quand les porter et comment choisir la bonne taille.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "protege-dents-gel",
      "casque-barre-polycarbonate-noir",
      "protege-tibia-pied-blade-miami-vibe",
      "protege-tibias-pieds-mma-legacy",
    ],
    related: [
      "quel-equipement-pour-les-sports-de-combat",
      "quel-matos-de-boxe-acheter-pour-debuter",
      "quel-equipement-pour-commencer-le-mma",
      "materiel-de-boxe-pour-enfant",
    ],
    faqs: [
      {
        q: "Le casque de boxe protège-t-il des commotions ?",
        a: "Il limite surtout les coupures, les chocs sur le nez et les arcades. Il ne supprime pas les commotions. La meilleure protection reste un sparring contrôlé.",
      },
      {
        q: "Comment mouler un protège-dents ?",
        a: "Suis la notice du fabricant : en général, on le ramollit dans de l’eau chaude, puis on le place en bouche en appuyant avec la langue et les doigts. S’il est raté, on peut souvent recommencer.",
      },
      {
        q: "Protège-tibias ou protège-tibias-pieds ?",
        a: "Les protège-tibias-pieds couvrent aussi le cou-de-pied : c’est le choix courant en boxe thaï, kick-boxing et MMA. Les deux modèles du catalogue sont des tibias-pieds.",
      },
    ],
    body: `Les protections ne font pas de toi un meilleur combattant. Elles te permettent de t’entraîner plus longtemps, sans t’arrêter pour une dent cassée ou un tibia ouvert. Voici les trois principales, et quand les porter.

## Le protège-dents

### À quoi il sert

Il protège les dents et les lèvres, et répartit le choc sur la mâchoire. C’est le moins cher, le plus oublié, et le plus utile. La plupart des salles interdisent le sparring sans.

### Comment le choisir

Prends un modèle thermoformable, moulé à ta mâchoire. Le [protège-dents gel](/p/protege-dents-gel) existe en junior et en senior. Un protège-dents bien moulé tient sans que tu aies à serrer les dents, et te laisse respirer.

### Comment l’entretenir

Rince-le après chaque séance et range-le dans une boîte aérée. Jamais au fond du sac humide.

## Le casque

### À quoi il sert

Pour le sparring à la tête. Il limite les coupures et protège le nez et les arcades. Il ne supprime pas les chocs : un sparring contrôlé reste la meilleure protection.

### Casque ouvert ou casque à barre ?

Le casque à barre, comme le [casque barre polycarbonate](/p/casque-barre-polycarbonate-noir), protège davantage le visage grâce à sa visière. En contrepartie, il change un peu la vision : entraîne-toi avec avant de l’utiliser en sparring intense. Vérifie aussi que ton club l’autorise.

### Bien l’ajuster

Un casque trop lâche bouge à chaque jab et cache la vue. Serre les sangles pour qu’il tienne sans comprimer.

## Les protège-tibias

### À quoi ils servent

Dès que les pieds entrent en jeu : boxe thaï, kick-boxing, MMA. Ils protègent ton tibia quand tu bloques un coup de pied, et celui de ton partenaire quand c’est toi qui frappes.

### Quel modèle

- Pour débuter : les [Blade Miami Vibe](/p/protege-tibia-pied-blade-miami-vibe), un modèle d’entrée de gamme pour les premiers cours.
- Pour un sparring plus intense : les [Legacy](/p/protege-tibias-pieds-mma-legacy), avec une mousse plus dense.

### Bien choisir la taille

Le tibia doit être couvert du dessous du genou jusqu’au cou-de-pied, sans gêner la flexion de la cheville. Un protège-tibia trop lâche tourne pendant l’échange et crée l’accident. Garde les velcros propres pour qu’ils tiennent.

## Et le reste ?

- **Coquille** : indispensable pour les hommes en boxe pieds-poings et en MMA.
- **Genouillères et coudières** : utiles au sol et en thaï. Voir les [protections MMA](/protections-mma).
- **Bandes** : elles protègent les mains, voir les [accessoires de boxe](/accessoires-boxe).

Pages : [protections boxe](/protections-boxe) et [protections MMA](/protections-mma).`,
  },
  {
    slug: "materiel-de-boxe-anglaise-les-indispensables",
    title: "Matériel de boxe anglaise : les indispensables",
    description:
      "Les indispensables de la boxe anglaise : gants, bandes, protège-dents, casque, corde à sauter, sac. Ce qui sert vraiment et ce qui peut attendre.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-de-boxe-cuir-sparring",
      "bandes-de-boxe-elastiques-oko",
      "protege-dents-gel",
      "casque-barre-polycarbonate-noir",
    ],
    related: [
      "quel-matos-de-boxe-acheter-pour-debuter",
      "comment-choisir-ses-gants-de-boxe",
      "gants-de-boxe-10-oz-12-oz-14-oz-16-oz",
      "comment-choisir-un-sac-de-frappe",
    ],
    faqs: [
      {
        q: "Faut-il des chaussures de boxe ?",
        a: "Pas pour commencer. Des chaussures de sport légères à semelle fine suffisent. Les chaussures de boxe deviennent utiles si tu t’entraînes souvent ou si tu fais de la compétition.",
      },
      {
        q: "Faut-il des protège-tibias en boxe anglaise ?",
        a: "Non. La boxe anglaise ne se pratique qu’avec les poings : les protège-tibias servent en boxe thaï, kick-boxing et MMA.",
      },
      {
        q: "Combien de paires de gants faut-il ?",
        a: "Une paire polyvalente pour débuter. Si tu t’entraînes plusieurs fois par semaine, deux paires : une pour le sac, une pour le sparring.",
      },
    ],
    body: `La boxe anglaise, c’est les poings et les déplacements. Pas de coups de pied, pas de sol : l’équipement est simple, mais chaque pièce compte.

## Les indispensables

### Les gants

Le cœur de l’équipement. Une paire polyvalente pour débuter, puis deux paires quand tu t’entraînes souvent :

- une paire de sac et de pads, plus compacte, comme les [gants cuir Apollon](/p/gants-de-boxe-cuir-apollon) ;
- une paire de sparring, plus rembourrée (14 à 16 oz pour la plupart des adultes), comme les [gants cuir sparring](/p/gants-de-boxe-cuir-sparring).

Voir [comment choisir ses gants de boxe](/guides-achat/comment-choisir-ses-gants-de-boxe).

### Les bandes

Sous chaque paire de gants, à chaque séance. Voir les [bandes Oko](/p/bandes-de-boxe-elastiques-oko).

### Le protège-dents

Obligatoire pour le sparring dans la plupart des salles. Voir le [protège-dents gel](/p/protege-dents-gel).

### Le casque

Pour le sparring à la tête, selon les règles du club. Le [casque à barre](/p/casque-barre-polycarbonate-noir) protège davantage le visage.

## Les compléments utiles

- **Une corde à sauter** : l’outil du jeu de jambes et du cardio en boxe.
- **Des chaussures de boxe** : légères, montantes, à semelle fine. Utiles si tu t’entraînes souvent, pas obligatoires pour commencer.
- **Une coquille** : selon le club et le niveau de sparring.
- **Un sac de frappe à la maison** : un plus, pas une nécessité. En club, il est déjà là. Voir [comment choisir un sac de frappe](/guides-achat/comment-choisir-un-sac-de-frappe).

## Ce qui ne sert pas en boxe anglaise

- Les protège-tibias : il n’y a pas de coups de pied.
- Les gants MMA : la boxe se pratique main fermée.
- Le kimono, évidemment.

## Récapitulatif

| Pièce | Indispensable ? | Quand |
|---|---|---|
| Gants | Oui | Dès le début |
| Bandes | Oui | Dès le début |
| Protège-dents | Oui | Dès le premier sparring |
| Casque | Selon le club | Sparring à la tête |
| Corde à sauter | Conseillé | Dès le début |
| Chaussures de boxe | Non | Pratique régulière |
| Sac de frappe | Non | Entraînement à la maison |

Catalogue : [matériel de boxe](/matos-de-boxe).`,
  },
  {
    slug: "matos-mma-les-essentiels-pour-debuter",
    title: "Matos MMA : les essentiels pour débuter",
    description:
      "Les essentiels MMA pour débuter : gants, short, protège-dents, coquille, protège-tibias, rashguard. Ordre d’achat et budget indicatif.",
    published: PUBLISHED,
    updated: UPDATED,
    products: ["gants-mma-the-shell-noir", "protege-tibia-pied-blade-miami-vibe", "coudiere-mma-neoprene", "protege-dents-gel"],
    related: [
      "quel-equipement-pour-commencer-le-mma",
      "gants-mma-ou-gants-de-boxe",
      "protections-de-boxe-casque-protege-dents-protege-tibias",
      "quel-equipement-pour-les-sports-de-combat",
    ],
    faqs: [
      {
        q: "Quel est le budget pour s’équiper en MMA ?",
        a: "Avec le catalogue Metal Boxe, gants The Shell, protège-dents gel et protège-tibias Blade représentent environ 70 € en prix indicatifs. Ajoute un short et une coquille.",
      },
      {
        q: "Le rashguard est-il nécessaire ?",
        a: "Pas au premier cours, mais vite utile : il limite les frottements et les infections de peau au tapis, et reste propre plus facilement qu’un t-shirt.",
      },
      {
        q: "Quels gants MMA pour le sparring ?",
        a: "Un modèle moussé comme les The Shell ou les Legacy sparring. Les gants de combat plus fins sont faits pour le travail spécifique, pas pour les rounds durs.",
      },
    ],
    body: `En MMA, tu frappes et tu luttes. Ton matériel doit tenir les deux, sans te ruiner avant de savoir si la discipline te plaît. Voici les essentiels, dans l’ordre où les acheter.

## Étape 1 : le premier mois

| Pièce | Pourquoi | Exemple au catalogue |
|---|---|---|
| Protège-dents | Indispensable dès l’opposition | [Protège-dents gel](/p/protege-dents-gel), 9,35 € |
| Gants MMA | Frappe et saisies | [The Shell](/p/gants-mma-the-shell-noir), 34 € |
| Coquille (hommes) | Protection basse | — |
| Short de combat | Liberté pour les jambes et le sol | — |
| Bandes | Maintien du poignet | [Bandes Oko](/p/bandes-de-boxe-elastiques-oko), 7,65 € |

Pour les gants, choisis un modèle de sparring ou hybride. Les The Shell, en mousse injectée, se rapprochent d’un gant de boxe tout en laissant la main travailler au sol. Ils existent du S au XXL.

## Étape 2 : quand le sparring commence

- **Protège-tibias-pieds** : pour les coups de pied et les checks. Les [Blade](/p/protege-tibia-pied-blade-miami-vibe), à 25 € environ, suffisent pour commencer.
- **Casque** : selon les règles de ta salle.
- **Gants de boxe 16 oz** : si ta salle fait beaucoup de sparring debout.

## Étape 3 : quand tu passes du temps au sol

- **Rashguard** : il limite les frottements et les infections de peau. Ce n’est pas du luxe après quelques cours au sol.
- **Genouillères et coudières** : la [genouillère](/p/genouillere-mma-neoprene) et la [coudière](/p/coudiere-mma-neoprene) en néoprène protègent les articulations sur le tapis.

## Le sac de sport du pratiquant MMA

- Bouteille d’eau et serviette.
- Tongs pour le vestiaire : on ne marche pas pieds nus hors du tapis.
- Un sac séparé pour les affaires mouillées.
- Les ongles coupés courts : une règle d’hygiène et de sécurité dans toutes les salles.

## Ce qu’on regrette souvent d’avoir acheté trop tôt

- Des gants de combat fins pour sparrer : trop peu de protection.
- Un pack complet avant le premier cours.
- Des protections de haut de gamme avant de connaître ses besoins.

Pour aller plus loin : [quel équipement pour commencer le MMA](/guides-achat/quel-equipement-pour-commencer-le-mma). Voir tout le [matériel MMA](/materiel-mma).`,
  },
  {
    slug: "comment-entretenir-ses-gants-de-boxe",
    title: "Comment entretenir ses gants de boxe ?",
    description:
      "Séchage, odeurs, cuir, velcro : comment entretenir ses gants de boxe et MMA pour qu’ils durent plus longtemps et ne sentent pas mauvais.",
    published: PUBLISHED,
    updated: UPDATED,
    products: [
      "gants-de-boxe-cuir-sparring",
      "gants-de-boxe-legacy-horse-hair-noir",
      "bandes-de-boxe-elastiques-oko",
      "gants-de-boxe-ergo90-miami-vibe-noir",
    ],
    related: [
      "comment-choisir-ses-gants-de-boxe",
      "quel-materiel-pour-s-entrainer-au-sac-de-frappe",
      "quel-matos-de-boxe-acheter-pour-debuter",
      "gants-de-boxe-10-oz-12-oz-14-oz-16-oz",
    ],
    faqs: [
      {
        q: "Peut-on laver des gants de boxe en machine ?",
        a: "Non. La machine abîme la mousse et le cuir. Nettoie l’extérieur avec un chiffon légèrement humide et fais sécher l’intérieur à l’air.",
      },
      {
        q: "Comment enlever l’odeur des gants de boxe ?",
        a: "L’odeur vient des bactéries qui se développent dans l’humidité. Le séchage régulier après chaque séance est plus efficace que n’importe quel spray.",
      },
      {
        q: "Peut-on sécher des gants sur un radiateur ?",
        a: "Non. La chaleur forte durcit et craquelle le cuir et dégrade la mousse. Fais-les sécher à l’air, dans une pièce aérée.",
      },
    ],
    body: `Les gants meurent de l’humidité, pas des rounds. La transpiration imbibe la mousse, les bactéries s’installent, l’odeur arrive, puis la doublure se dégrade. Quelques gestes simples suffisent pour les faire durer.

## Après chaque séance

1. **Sors-les du sac de sport** dès que tu rentres. Un gant enfermé humide toute une nuit, c’est le début des odeurs.
2. **Ouvre-les au maximum** : velcro défait, ou lacets desserrés.
3. **Fais-les sécher à l’air**, dans une pièce aérée, poignet vers le bas ou sur un support.
4. **Essuie l’extérieur** avec un chiffon légèrement humide si nécessaire.

Si tu t’entraînes tous les jours, glisse un absorbeur d’humidité ou du papier journal à l’intérieur.

## Ce qu’il ne faut pas faire

- Les mettre sur un radiateur ou au soleil : le cuir durcit et craquelle, la mousse se dégrade.
- Les passer en machine.
- Les laisser dans le coffre de la voiture.
- Les asperger de parfum pour masquer l’odeur : ça ne règle pas l’humidité.

## Entretenir le cuir

Les gants en cuir, comme les [gants cuir sparring](/p/gants-de-boxe-cuir-sparring), demandent un peu plus de soin :

- essuie la sueur après chaque séance ;
- applique de temps en temps un soin cuir neutre, en couche fine ;
- pour un cuir précieux comme celui des [Legacy Horse Hair](/p/gants-de-boxe-legacy-horse-hair-noir), séchage lent et soin régulier, sans soleil direct.

## Le velcro et les lacets

- Nettoie le velcro des poils et des peluches qui s’y accrochent : un velcro encrassé ne tient plus.
- Change les lacets avant qu’ils ne cassent, surtout avant une compétition.

## Les bandes, premier rempart

Les bandes absorbent une grande partie de la transpiration avant qu’elle n’atteigne le gant. Lave-les à la main, fais-les sécher à plat, et referme le velcro pour qu’il ne râpe pas le tissu. Les [bandes Oko](/p/bandes-de-boxe-elastiques-oko) se lavent ainsi.

Si tu utilises les gants prêtés par le club, mets toujours tes bandes : c’est une question d’hygiène.

## Quand changer de gants ?

- La mousse est tassée et tu sens les impacts dans les articulations.
- La doublure intérieure est déchirée.
- Le velcro ne tient plus le poignet.
- L’odeur ne part plus, même après plusieurs jours de séchage.

Pour choisir la paire suivante : [comment choisir ses gants de boxe](/guides-achat/comment-choisir-ses-gants-de-boxe).`,
  },
  {
    slug: "comment-choisir-un-sac-de-frappe",
    title: "Comment choisir un sac de frappe ?",
    description:
      "Sac suspendu ou sur pied, hauteur, poids, fixation, bruit : comment choisir un sac de frappe selon ton logement, ton niveau et ta discipline.",
    published: PUBLISHED,
    updated: UPDATED,
    products: ["sac-de-frappe-indiana", "sac-de-frappe-plein-club-line", "bouclier-de-frappe-droit"],
    related: [
      "quel-materiel-pour-s-entrainer-au-sac-de-frappe",
      "gants-de-boxe-10-oz-12-oz-14-oz-16-oz",
      "quel-matos-de-boxe-acheter-pour-debuter",
      "materiel-de-boxe-anglaise-les-indispensables",
    ],
    faqs: [
      {
        q: "Quelle hauteur de sac de frappe choisir ?",
        a: "Un sac de 90 à 120 cm suffit pour travailler les poings en appartement. Pour les coups de pied bas et la boxe pieds-poings, vise 150 cm ou plus. La hauteur sous plafond limite aussi le choix.",
      },
      {
        q: "Peut-on fixer un sac de frappe à un plafond en placo ?",
        a: "Non, pas directement. Il faut un ancrage dans une structure solide (béton, poutre). En cas de doute, fais appel à un professionnel ou choisis une structure autoportante.",
      },
      {
        q: "Quel poids de sac pour débuter ?",
        a: "Un repère courant est un sac d’environ la moitié de ton poids, à adapter selon le support et ta discipline. Trop léger, il bouge trop ; trop lourd, il fatigue les poignets et le support.",
      },
    ],
    body: `Un sac de frappe se choisit d’abord en fonction de ton logement, ensuite seulement en fonction de ta pratique. Voici les critères dans l’ordre.

## 1. La fixation : où va-t-il pendre ?

C’est la question qui élimine le plus d’options.

- **Plafond en béton ou poutre solide** : un sac suspendu est possible, avec un crochet et une chaîne adaptés.
- **Plafond en placo** : jamais en direct. Il faut un ancrage dans la structure, ou une structure autoportante.
- **Pas de fixation possible** : un sac sur pied, ou reste au club.

Si tu n’es pas bricoleur, fais poser l’ancrage. Un sac qui tombe peut casser un plancher.

## 2. La hauteur

| Hauteur | Pour qui | Au catalogue |
|---|---|---|
| 90 à 120 cm | Poings uniquement, appartement | [Sac Indiana](/p/sac-de-frappe-indiana) 90 ou 120 cm |
| 150 à 170 cm | Poings et coups de pied bas | Sac Indiana 150 ou 170 cm |
| 180 cm | Salle, travail complet pieds-poings | [Sac plein Club Line](/p/sac-de-frappe-plein-club-line) |

Vérifie la hauteur sous plafond : il faut ajouter la longueur de la chaîne et garder de l’espace sous le sac.

## 3. Le poids

Un repère courant : environ la moitié de ton poids, à adapter. Un sac trop léger s’envole à chaque crochet et t’oblige à le rattraper. Un sac trop lourd fatigue les poignets et tire fort sur le support. Pour un enfant, un sac d’adulte trop dur est contre-productif.

## 4. Le remplissage

- **Sac plein**, livré rempli : prêt à l’emploi, densité régulière. C’est le cas du Club Line.
- **Sac à remplir** : moins cher à expédier, mais il faut du temps et le bon matériau pour obtenir une densité homogène.

## 5. La forme

Commence par un sac cylindrique classique : il couvre tous les coups. Les formes spéciales (sac d’uppercut, poire de vitesse) viennent en complément.

## 6. Le bruit et les voisins

Un sac en appartement, le soir, c’est un conflit de voisinage assuré. Prévois :

- un tapis épais sous et autour du sac ;
- des horaires raisonnables ;
- éventuellement un système d’amortissement au niveau du crochet.

## 7. L’espace autour

Il faut pouvoir tourner autour du sac et reculer. Compte au moins un mètre de dégagement de chaque côté.

## Et le bouclier de frappe ?

Si tu t’entraînes avec un partenaire, un [bouclier de frappe](/p/bouclier-de-frappe-droit) complète le sac : le sac ne bouge pas, le bouclier si, ce qui oblige à ajuster la distance. Seul, il ne sert que s’il est fixé au mur.

## La livraison

Un sac de frappe est un colis encombrant : le tarif de livraison définitif sera spécifique. Voir la page [livraison](/livraison). Pour le matériel autour du sac, lis [quel matériel pour s’entraîner au sac de frappe](/guides-achat/quel-materiel-pour-s-entrainer-au-sac-de-frappe).

Voir les [sacs de frappe](/sacs-de-frappe).`,
  },
]
