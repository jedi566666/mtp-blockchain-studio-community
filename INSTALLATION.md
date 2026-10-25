# Installation — Community V3.1 RC

1. Extraire le ZIP complet dans un dossier neuf et inscriptible, par exemple un dossier de logiciels sur C: ou D:. Les chemins avec espaces sont testés.
2. Garder ensemble runtime, node_modules, src, dist, scripts, licenses et les fichiers racine.
3. Lancer Demarrer.cmd ; aucun Node/npm à installer pour l’archive portable. Aucun administrateur, service Windows ou changement de politique PowerShell demandé.
4. Si nécessaire, lancer Ouvrir.cmd. L’adresse seule ne suffit pas à ouvrir une session authentifiée.
5. Attendre « Réseau local actif », puis utiliser USER_GUIDE.md. Arrêter avec Arreter.cmd.

Le port est 18917 sur 127.0.0.1 uniquement. En cas de conflit, le service occupant le port n’est pas arrêté. Modifier uniquement port dans config.json, serveur arrêté. Chain ID 2026102502 verrouillé. V1/V2/Premium restent séparées ; aucune donnée ancienne n’est copiée.

## Conservation et dépannage
userdata contient checkpoint, sauvegardes, session et journal. Ne pas le partager. Les clés fictives DPAPI sont liées au compte Windows ; déplacer le logiciel ne rend pas les sauvegardes portables vers d’autres utilisateurs. Réserve disque vérifiée : 128 Mio avant écriture ; prévoir davantage pour l’historique. Un fichier corrompu provoque un refus, sans réinitialisation automatique.

Restauration hors ligne, Studio arrêté :

    runtime\node.exe scripts\restore-offline.mjs "chemin complet du fichier backup-....json"

Une copie du checkpoint précédent est conservée, et le backup est rejoué avant remplacement. Ne pas supprimer un verrou ou un checkpoint pour contourner un refus ; conserver les fichiers pour diagnostic.

## Désinstallation
Arrêter puis lancer Desinstaller.cmd. Les composants applicatifs sont retirés ; userdata, sauvegardes et documentation sont conservés. Ne pas supprimer ensuite le dossier complet si les données sont utiles. Aucun autre projet n’est visé.

## Validation
Windows 10 Famille 22H2 x64 testé, extraction neuve sur C: et D: avec PATH sans Node. Cela ne prouve pas l’absence de tous runtimes système préinstallés. Windows 11 et machine vierge non validés ; ne pas annoncer leur certification. Aucune installation ou activation de machine virtuelle payante.

## Usage

MTP Blockchain Studio Community est un environnement local de développement, de simulation et de formation aux technologies blockchain EVM. Il n'est pas destiné à l'exploitation d'actifs réels ni à la sécurisation d'un réseau blockchain de production.

## Longueur du chemin Windows

Utiliser un dossier de destination dont le chemin absolu ne dépasse pas 100 caractères, par exemple un dossier MTP-Community directement dans le profil utilisateur. Les espaces sont acceptés. L’extracteur classique Windows/PowerShell peut refuser les chemins complets au-delà de 260 caractères ; certains fichiers tiers ont des chemins relatifs de 147 caractères. Un dossier de destination trop profond provoque une extraction incomplète : conserver cette tentative pour diagnostic et recommencer dans un nouveau dossier plus court. Ne pas lancer une extraction incomplète. Aucun changement de registre ou droit administrateur n’est nécessaire.
