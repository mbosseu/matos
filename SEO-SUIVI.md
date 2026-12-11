# Référencement : pages stables et suivi

## Objectif des pages

- `/` : présentation de Matos de boxe, boutique de boxe et MMA en préparation.
- `/matos-de-boxe` : catalogue de matériel de boxe, avec aide au choix.
- `/gants-de-boxe`, `/protections-boxe`, `/sacs-de-frappe` : catégories spécialisées.
- `/guides-achat/…` : réponses aux questions de choix et d’usage.

Conserver les URL existantes. Ne pas créer plusieurs copies du catalogue pour chaque synonyme
(matos, matériel, équipement). Toute migration future d’URL doit prévoir une redirection permanente
vers la page équivalente et une mise à jour des liens et du sitemap.

## Avant de publier

1. Exécuter `npm run build` et vérifier le HTML généré : titres, contenu, liens et URL canoniques.
2. Vérifier que le domaine de production correspond à `https://www.matos-de-boxe.fr`.
3. Après déploiement, vérifier les réponses HTTP de l’accueil, du catalogue, de `robots.txt`
   et de `sitemap-index.xml`, ainsi que la redirection du domaine sans www vers le domaine retenu.
4. Vérifier qu’une URL inexistante renvoie réellement une erreur HTTP 404.
5. Noter la date du déploiement et les pages modifiées. Les changements locaux n’ont aucun effet
   sur Google tant qu’ils ne sont pas publiés.

## Search Console

- Inspecter `/` et `/matos-de-boxe` : accès de Google, indexation et URL canonique choisie.
- Soumettre le sitemap si ce n’est pas déjà fait, puis demander l’indexation des deux pages
  après la publication. Des demandes répétées ne constituent pas une stratégie de classement.
- Dans Performances, filtrer sur France et suivre séparément les requêtes de marque
  (matos de boxe) et les requêtes génériques (matériel de boxe, boutique de boxe, gants de boxe).
- Relever impressions, clics, CTR et position moyenne par requête et page. Comparer des périodes
  de 28 jours ; pour un site peu visible, prolonger l’observation si les données sont insuffisantes.
- Ne pas attribuer automatiquement toute variation aux derniers changements : concurrence,
  saisonnalité et mises à jour de Google peuvent intervenir.

## Travaux éditoriaux à poursuivre avec des informations réelles

- Renseigner l’identité de l’entreprise et présenter les personnes responsables du catalogue.
- Confirmer le statut commercial avant toute promesse de commande, stock ou délai de livraison.
- Enrichir les guides avec des comparaisons documentées et, si disponibles, des essais et photos
  originaux. Ne pas inventer d’avis clients, de certifications, de tests ou de partenariats.
- Revoir la catégorie arts martiaux actuellement vide et différencier les collections
  Nouveautés et Sports de combat qui affichent actuellement le même assortiment.
- Chercher des mentions et liens éditoriaux pertinents auprès de clubs et partenaires réels,
  sans achat de liens destinés à manipuler le classement.

Améliorer un contenu utile ne provoque pas automatiquement de pénalité. Éviter les changements
quotidiens de cible, les suppressions de contenu utile et les migrations inutiles. Les effets
peuvent prendre plusieurs semaines ou mois ; aucune position n’est garantie.

Sources :
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/appearance/core-updates
- https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
