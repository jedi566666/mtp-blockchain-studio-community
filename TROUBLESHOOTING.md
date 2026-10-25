# Dépannage

Démarrage impossible : extraire tout le ZIP dans un dossier inscriptible, conserver runtime et node_modules, consulter userdata/server.log sans le publier brut. Vérifier l'espace disque et l'absence de service sur le port 18917 ; ne pas arrêter un processus inconnu. Serveur arrêté, seul le port peut être changé dans config.json.

Session refusée : utiliser Ouvrir.cmd, qui ouvre une URL de session locale. Ne pas partager son fragment, son jeton ou userdata/access.json. L'adresse seule n'authentifie pas.

Checkpoint ou sauvegarde rejeté : conserver le fichier et les copies précédentes. Ne pas réinitialiser ou supprimer le journal pour contourner une erreur. La restauration exige le même contexte DPAPI ; suivre INSTALLATION.md.

Mint refusé : vérifier mode plafonné, compte propriétaire et plafond. Une offre fixe n'autorise pas de mint. Montant positif, sans notation exponentielle et respectant les décimales.

Portefeuille ou contrat absent après mise à jour : aucune migration automatique n'est prévue. Ne pas mélanger les dossiers des versions. Les données précédentes restent dans leur dossier initial.

SmartScreen/antivirus : ce ZIP n'est pas un installateur certifié ni signé au nom de Montpellier ECU. Ne pas désactiver les protections système. Vérifier la provenance et les empreintes ; demander un diagnostic au responsable par un canal privé vérifié.

## Longueur du chemin Windows

Utiliser un dossier de destination dont le chemin absolu ne dépasse pas 100 caractères, par exemple un dossier MTP-Community directement dans le profil utilisateur. Les espaces sont acceptés. L’extracteur classique Windows/PowerShell peut refuser les chemins complets au-delà de 260 caractères ; certains fichiers tiers ont des chemins relatifs de 147 caractères. Un dossier de destination trop profond provoque une extraction incomplète : conserver cette tentative pour diagnostic et recommencer dans un nouveau dossier plus court. Ne pas lancer une extraction incomplète. Aucun changement de registre ou droit administrateur n’est nécessaire.
