# MTP Blockchain Studio Community — V3.1 RC2

**Tag : v3.1.0-rc.2 · Pre-release · Version interne : 0.3.1-rc.2.**

Environnement gratuit et open source de développement, de simulation et d'expérimentation blockchain EVM, proposé par Montpellier ECU.

Cette préversion propose une interface française Premium et le logo officiel Montpellier ECU, une Token Factory ERC-20, des transactions locales, un explorateur de blocs et transactions, des sauvegardes et une restauration par rejeu. Le portable Windows x64 inclut son runtime. Les sources sont fournies séparément et dans le dépôt ; aucune édition stable n'est annoncée.

## Installation

Télécharger l'asset Windows-x64.zip et SHA256SUMS.txt, comparer le SHA-256, puis extraire entièrement dans un dossier neuf inscriptible dont le chemin absolu est limité à 100 caractères. Lancer Demarrer.cmd. Aucun npm install n'est nécessaire dans le portable. Arreter.cmd arrête proprement le Studio ; la désinstallation conserve les données. Les documents INSTALLATION.md et USER_GUIDE.md du paquet détaillent la procédure.

## Licences et sources

Le code MTP est sous Apache-2.0 ; OpenZeppelin et les modèles Solidity restent MIT. Solidity GPL est appelé comme outil CLI distinct et ses sources sont jointes. Les sources MPL concernées et les notices des dépendances natives sont fournies. solidity-analyzer, tsx et esbuild sont exclus du portable. Les marques ont une politique distincte ; les droits de redistribution du logo dans le logiciel ont été confirmés. Les tiers ne sont pas relicenciés sous Apache.

Les ZIP RC2 conservent leurs empreintes validées :

```text
18cb79bcf60a867ed5ebf26ac57bea3a0bcf8fb6ae20ab9b7e41e4b2f1662f7f  MTP-Blockchain-Studio-Community-V3.1-Windows-x64.zip
05718e8eb2a1331af2140a1d21e0b48d5e1595847c89e385a1123b800c75c5a4  MTP-Blockchain-Studio-Community-V3.1-Sources.zip
```

## Limites connues

Windows 10 Famille 22H2 x64 a été testé avec compte standard. Windows 11 et poste vierge ne sont pas validés. La longueur de chemin doit respecter la limite documentée. Hardhat/EDR est un moteur local mono-nœud de développement, pas une blockchain de production. Aucun réseau public, actif réel ou portefeuille personnel ne doit être utilisé. Les sauvegardes DPAPI sont liées au compte Windows ; aucune migration automatique n'est annoncée.

Aucune certification juridique ou de sécurité indépendante. Les sources tierces conservent leurs exemples cryptographiques publics ; ceux-ci ne sont pas des secrets utilisateur et ne doivent jamais servir de clés opérationnelles. Lire les rapports de licences, sécurité et tests joints pour le périmètre vérifié.

## Services professionnels Montpellier ECU — Sur devis

Accompagnement, personnalisation, formation et intégration peuvent faire l'objet de prestations séparées, à définir sur devis. Aucune fonctionnalité Enterprise non développée n'est annoncée comme disponible. Community demeure gratuit.

MTP Blockchain Studio Community est un environnement local de développement, de simulation et de formation aux technologies blockchain EVM. Il n'est pas destiné à l'exploitation d'actifs réels ni à la sécurisation d'un réseau blockchain de production.

## Icône d’application

MTP-Studio-App-Icon.zip fournit une icône Windows multi-résolution et un PNG transparent dérivés du logo officiel. Complément séparé : les deux ZIP RC2 restent strictement identiques aux archives testées.
