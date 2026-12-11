# MTP Blockchain Studio Community

<img src="https://github.com/jedi566666/MontpellierECU/raw/refs/heads/main/mtp-logo-official.png" alt="Montpellier ECU" width="72">

## MTP · Base · 2026-12-11

[![Base 8453](https://img.shields.io/badge/Base-8453-171717?labelColor=B99842)](https://basescan.org/token/0x50626097a780881d3dFf1Ff97579e6dAF965366B)

[TOKENOMICS](https://github.com/jedi566666/MontpellierECU/blob/main/TOKENOMICS.md) · [LIQUIDITY](https://github.com/jedi566666/MontpellierECU/blob/main/LIQUIDITY.md) · [SECURITY](https://github.com/jedi566666/MontpellierECU/blob/main/SECURITY.md) · [AUCTIONS](https://github.com/jedi566666/MontpellierECU/blob/main/AUCTIONS.md) · [UTILITY](https://github.com/jedi566666/MontpellierECU/blob/main/UTILITY.md) · [TRANSPARENCY](https://github.com/jedi566666/MontpellierECU/blob/main/TRANSPARENCY.md)

[MontpellierECU](https://github.com/jedi566666/MontpellierECU) · [mtp-listing-kit](https://github.com/jedi566666/mtp-listing-kit) · [mtp-security](https://github.com/jedi566666/mtp-security) · [mtp-blockchain-studio-community](https://github.com/jedi566666/mtp-blockchain-studio-community)


**Environnement gratuit et open source de développement, de simulation et d'expérimentation blockchain EVM, proposé par Montpellier ECU.**

Préversion **V3.1 RC2** pour Windows x64. Interface française Premium, runtime intégré, aucune inscription, abonnement ou publicité intégrée. Le code propre est sous Apache-2.0 ; les composants tiers gardent leurs licences. Ce candidat est distribué sous la release `v3.1.0-rc.2` marquée **Pre-release**, sans annoncer une version stable.

![Tableau de bord — interface française et logo officiel Montpellier ECU](docs/screenshots/dashboard.jpg)

## Expérimenter sur son poste

- Créer des tokens ERC-20 à offre fixe ou avec mint propriétaire plafonné.
- Effectuer des transactions locales et consulter leurs reçus.
- Explorer les blocs, rechercher les transactions et suivre les opérations.
- Sauvegarder l'état, vérifier une sauvegarde et restaurer la chaîne par rejeu.
- Utiliser une application Windows portable avec le logo officiel Montpellier ECU.
- Consulter et modifier le code source fourni, selon les licences applicables.

Hardhat et EDR fournissent un moteur EVM **mono-nœud de développement**. Ils exécutent les contrats de démonstration localement ; ce logiciel n'est pas un réseau blockchain de production, ne se connecte pas à Ethereum ou Base et ne sécurise aucun actif réel. Les trois comptes locaux sont créés pour la simulation. Voir [le fonctionnement et les limites](docs/ENGINE_AND_LIMITS.md).

## Télécharger

[Préversion V3.1 RC2 et archives Windows/source](https://github.com/jedi566666/mtp-blockchain-studio-community/releases/tag/v3.1.0-rc.2). [Icône Windows et PNG](branding/app-icon/README.md), fournis comme complément séparé.

## Installer le portable

1. Utiliser `MTP-Blockchain-Studio-Community-V3.1-Windows-x64.zip` et `SHA256SUMS.txt`, fournis avec le lot de release.
2. Comparer le SHA-256 avec `Get-FileHash -Algorithm SHA256` avant extraction.
3. Extraire **tout le ZIP** dans un nouveau dossier inscriptible dont le chemin absolu ne dépasse pas **100 caractères**. Les espaces sont acceptés.
4. Lancer `Demarrer.cmd`, puis suivre le [guide utilisateur](USER_GUIDE.md). `Arreter.cmd` arrête proprement l'application ; `Ouvrir.cmd` rouvre la session.

Node est inclus : aucun npm install n'est nécessaire dans le portable. Prévoir 2 Go libres et un navigateur récent pour une petite démonstration ; ce n'est pas une garantie de capacité maximale. Les clés fictives et sauvegardes sont liées au compte Windows par DPAPI. La désinstallation conserve les données et sauvegardes. Lire [INSTALLATION.md](INSTALLATION.md) avant de déplacer ou restaurer une installation.

**Vérifié sur Windows 10 Famille 22H2 x64**, compte standard, installations sur C: et D:. Windows 11 et poste Windows vierge **non validés**.

## Créer son premier token

Ouvrir Token Factory, choisir le nom, le symbole, l'offre et les permissions, puis relire le récapitulatif avant le déploiement local. Le compilateur Solidity s'exécute sur le poste ; le contrat s'appuie sur OpenZeppelin. Les reçus et l'explorateur permettent de vérifier ensuite le déploiement et les transferts.

![Assistant Token Factory ERC-20](docs/screenshots/factory.jpg)

## Sources et développement

Le dépôt contient le code, les tests et les notices. Une archive source RC2 figée accompagne le portable. Avec Node 24.19.x x64 sur Windows :

```powershell
npm ci --ignore-scripts --no-audit --fund=false
npm test
npm run test:wal
npm start
```

La version interne conservée dans package.json et l'application est **0.3.1-rc.2**. Le futur tag produit **v3.1.0-rc.2** ne représente pas une recompilation. Les ZIP RC2 sont inchangés ; les différences entre ce dépôt préparé et l'archive source concernent la documentation publique et la configuration Git/CI. Voir [VERSIONING.md](VERSIONING.md) et [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md).

## Licence et sécurité

[LICENSE](LICENSE) couvre le code propre sous Apache-2.0. [NOTICE](NOTICE), [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) et [LICENSE_AUDIT.md](LICENSE_AUDIT.md) précisent les obligations des tiers. Le compilateur Solidity GPL est un outil CLI séparé dont les sources sont incluses ; les sources MPL concernées sont également fournies. Ne pas supprimer ces notices et sources d'une redistribution sans traiter les obligations correspondantes. La [politique de marque](TRADEMARK_POLICY.md) est distincte de la licence du code.

Aucun audit indépendant ou certificat de sécurité n'est revendiqué. Ne jamais importer de portefeuille réel ou de secret personnel. Pour une vulnérabilité, suivre [SECURITY.md](SECURITY.md), sans publier les détails sensibles dans une issue. Les [limitations](LIMITATIONS.md), le [dépannage](TROUBLESHOOTING.md) et les [règles de contribution](CONTRIBUTING.md) font partie de la documentation.

## Services professionnels Montpellier ECU — Sur devis

Montpellier ECU peut proposer un accompagnement à l'installation, de la personnalisation, de la formation et de l'intégration. Ces prestations sont des services séparés, à définir sur devis. Elles ne constituent pas une édition Enterprise déjà développée ni une fonction incluse dans Community. Le logiciel Community demeure gratuit.

## Avertissement

MTP Blockchain Studio Community est un environnement local de développement, de simulation et de formation aux technologies blockchain EVM. Il n'est pas destiné à l'exploitation d'actifs réels ni à la sécurisation d'un réseau blockchain de production.
