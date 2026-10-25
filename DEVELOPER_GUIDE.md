# Guide développeur

## Architecture
Interface HTML/CSS/JS sans bundler dans dist/. src/server.mjs fournit HTTP authentifié et routes fermées ; src/engine.mjs orchestre Hardhat/EDR interne ; src/storage.mjs gère DPAPI, ACL, checkpoint atomique et backups ; src/factory.mjs compile les modèles ERC-20 avec solc-js et imports OpenZeppelin autorisés. Scripts de lancement, arrêt, restauration hors ligne et désinstallation dans scripts/.

Node 24.19.x x64, Windows, npm. Dépendances verrouillées dans package-lock.json : Hardhat 3.21.0, EDR 0.24.0, ethers 6.17.0, solc 0.8.38, OpenZeppelin 5.6.1. L’option Solidity du fichier Hardhat n’est pas utilisée pour télécharger un compilateur : factory invoque le CLI solcjs local dans un processus distinct, via JSON standard.

## Développer et tester
Exécuter `npm ci --ignore-scripts --no-audit --fund=false`, puis `npm start`. Aucun .env ni secret externe nécessaire. Le navigateur s’ouvre via `node scripts/control.mjs open`. Les wrappers .cmd du portable requièrent runtime/node.exe ; pour une copie source, les commandes node directes utilisent le runtime installé.

`npm test` : 20 groupes intégrés. `npm run test:wal` : crash après checkpoint avant diffusion et refus d’un chain ID public. tests/installation.mjs teste un ZIP terminé ; MTP_INSTALL_TEST_ROOT choisit le parent d’extraction et MTP_INSTALL_TEST_LABEL le suffixe du rapport. Ne pas exécuter deux suites utilisant les mêmes ports simultanément. Les résultats et données temporaires sont ignorés par Git.

Pas de compilation UI nécessaire. Les contrats sont compilés au déploiement. `python scripts/package.py` construit le portable à partir d’un runtime Windows vérifié et de node_modules installés ; Python ne sert qu’à la préparation. Les tests responsive nécessitent le navigateur et le banc de lecture seule, pas un serveur public.

## Débogage et versionnement
Consulter userdata/server.log et operations.jsonl localement, en retirer secrets et chemins personnels avant partage. Ne pas journaliser la clé, le token ou le coffre. Aucun paramètre RPC public n’est permis. Toute modification du stockage/rejeu requiert tests de reprise et stratégie de migration explicite. Ne pas modifier les anciennes versions.

0.3.1-rc.2 identifie le candidat Community V3.1 RC2. Mettre à jour manifeste, lockfile, changelog et notices ensemble. Les overrides tmp 0.2.7 et zod 4.6.6 sont hérités ; les usages testés passent, mais zod majeur reste un risque pour les plugins non exercés. Pas de compatibilité générale avec tous les plugins Hardhat revendiquée.

## CI préparée

Le workflow est uniquement manuel (workflow_dispatch). Il ne s'exécute que dans un dépôt public avec ENABLE_FREE_CI=true ; cette variable n'est pas créée par la préparation. Runner Windows standard, permissions contents:read, aucun secret, cache, upload d'artefact ou job de publication. Aucun workflow GitHub n'a été lancé. Vérifier les conditions gratuites au moment d'une activation future. Les essais locaux ne sont pas présentés comme des résultats GitHub Actions.

## Usage

MTP Blockchain Studio Community est un environnement local de développement, de simulation et de formation aux technologies blockchain EVM. Il n'est pas destiné à l'exploitation d'actifs réels ni à la sécurisation d'un réseau blockchain de production.

## Périmètre du portable et sources tierces

Le portable exclut analyzer, tsx et esbuild selon distribution-manifest.json ; npm ci peut les réinstaller dans une copie de développement, mais package.py les exclut toujours. Le CLI Hardhat général et les plugins arbitraires ne sont pas pris en charge par ce portable. La compilation des contrats passe par le CLI séparé de Solidity ; le RSS affiché par MTP ne mesure pas son processus enfant. Voir COMPILER_SOURCE.md et MPL_SOURCE.md pour les sources et droits des composants concernés. Ne pas retirer ces sources et avis d’une redistribution sans traiter leurs obligations.

## Conservation des octets RC2 dans Git

.gitattributes désactive la normalisation automatique des fins de ligne pour ce dépôt. Les scripts Windows et les fichiers de référence gardent ainsi leurs octets validés. Cette règle ne change pas la configuration Git globale. L’index est vérifié contre les fichiers de travail avant remise.
