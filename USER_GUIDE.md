# Guide utilisateur

## Démarrer et lire le tableau de bord
Demarrer.cmd lance le moteur et ouvre la session locale. Le tableau de bord affiche hauteur, transactions, contrats, RSS du processus moteur/serveur et dernières opérations réelles. Une erreur de connexion indique que les dernières données peuvent être anciennes. Actualisation toutes les cinq secondes, suspendue pendant les opérations et le focus sur les contrôles ; bouton Actualiser disponible.

## Créer un token
Dans Token Factory : nom ASCII (1–40 caractères), symbole majuscules/chiffres (1–10), décimales (0–18), offre initiale entière positive, plafond au moins égal à l’offre. Choisir offre fixe sans mint ou émission plafonnée par le propriétaire initial (compte 1). Relire, cocher la confirmation locale puis déployer. Le reçu expose les vrais gas consommé et frais locaux, sans valeur financière réelle.

## Transférer et émettre
Blockchain transfère 1 MTP-TEST du compte 1 au compte 2. Dans Gérer vos tokens, choisir contrat, opération, signataire et montant. Le transfert ou mint cible le compte 2. Mint refusé pour une offre fixe, un autre signataire ou un plafond dépassé. En cas de réponse perdue, consulter l’historique avant de répéter.

## Explorer
Explorateur affiche les huit derniers blocs et recherche les anciens par numéro. Transactions recherche tout le journal par hash/adresse/type technique (deploy, transfer, native, mint), symbole disponible ou numéro de bloc ; 100 résultats maximum affichés. Copier récupère l’identifiant ; Consulter affiche le reçu. Les horodatages EVM sont déterministes pour le rejeu, distincts de l’heure réelle du journal du Studio.

## Sauvegarder et restaurer
Créer une sauvegarde produit un fichier local, lié au poste/compte Windows. Vérifier contrôle SHA-256, structure et déchiffrement DPAPI ; le statut vaut pour la vérification de cette session. Restaurer demande RESTAURER, conserve d’abord une copie de l’état courant puis reconstruit la chaîne candidate. Aucune suppression automatique des sauvegardes. Une sauvegarde chiffrée n’est pas une sauvegarde utilisable sur n’importe quel ordinateur.

## Arrêter
Utiliser Arrêter proprement dans Paramètres, ou Arreter.cmd. Au prochain lancement, le journal reconstruit la chaîne. Les clés sont fictives et impropres à toute conservation d’actifs réels. Ne jamais importer un portefeuille personnel.

## Usage

MTP Blockchain Studio Community est un environnement local de développement, de simulation et de formation aux technologies blockchain EVM. Il n'est pas destiné à l'exploitation d'actifs réels ni à la sécurisation d'un réseau blockchain de production.
