# Contribuer

Décrire le problème, le comportement attendu et les vérifications réalisées. Ne joindre aucune clé, donnée personnelle, sauvegarde ou journal contenant un jeton. Les vulnérabilités suivent SECURITY.md.

Installer les versions verrouillées avec npm ci --ignore-scripts --no-audit --fund=false, puis lancer npm test et npm run test:wal sous Windows. Toute modification du stockage doit couvrir sauvegarde, restauration, corruption et reprise après interruption. Ne pas ajouter implicitement de réseau public, de télémétrie ou de collecte.

Indiquer la provenance et les droits du code proposé. Le code propre relève d'Apache-2.0 ; les modèles Solidity gardent MIT, les tiers leurs licences et les marques leur politique. Ne pas retirer leurs attributions. Toute modification de dépendance doit mettre à jour notices, sources requises et SBOM avant création d'une nouvelle archive.

Une version modifiée doit être identifiée comme telle et ne pas être présentée comme approuvée par Montpellier ECU sans autorisation. Aucun CLA ou transfert exclusif de droits n'est demandé ici. Respecter les personnes et limiter les commentaires aux contributions et comportements observables.

Cette préparation n'ouvre pas encore un dépôt distant. La CI proposée est manuelle, réservée aux dépôts publics et désactivée par défaut ; elle ne publie rien.
