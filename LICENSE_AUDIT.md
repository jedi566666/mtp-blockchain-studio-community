# Audit des licences — RC2

25 octobre 2026. Les deux blocages documentaires de la RC précédente ont été traités dans une nouvelle copie : solidity-analyzer n'est plus redistribué, et les notices du graphe Windows d'EDR ainsi que de ses runtimes sont jointes. Une obligation GPL du compilateur Solidity a aussi été corrigée. Cette revue n'est ni une certification juridique indépendante ni une reconstruction du code machine. Publication toujours interdite par le commanditaire.

## Périmètre et droits

62 packages npm effectivement inclus, Node 24.19.0, EDR Windows 0.24.0, compilateur Solidity 0.8.38, trois images et code propre. Le SBOM CycloneDX 1.5 décrit 721 composants dont 650 composants Cargo du graphe Windows normal/build. Sa composition reste déclarée incomplète : les sous-composants internes des runtimes sont décrits par leurs notices officielles, pas par une analyse de symboles. Le lockfile de développement contient davantage de packages que le portable.

Apache-2.0 s'applique au code MTP uniquement. Le commanditaire a confirmé les droits sur ce code et le logo (RIGHTS_CONFIRMATION.md) ; la politique de marque est distincte. Modèles Solidity et OpenZeppelin : MIT. Polices système non embarquées. Les licences MIT, ISC, BSD, Apache et les alternatives permissives choisies gardent leurs textes et attributions ; aucune licence tierce n'est remplacée par celle du produit.

## Solidity-analyzer et outils inutilisés

Toutes les variantes de @nomicfoundation/solidity-analyzer, tsx, esbuild et sa variante Windows sont exclues par distribution-manifest.json et scripts/package.py. Ils ne sont pas nécessaires aux chemins MTP exercés : configuration JavaScript, moteur EDR et compilateur CLI local. Les tests de l'archive vérifient leur absence. La notice manquante d'analyzer n'a pas été inventée ni prétendue retrouvée. npm ci peut les installer pour le développement ; le portable ne promet pas le CLI Hardhat général, TypeScript ni les plugins arbitraires.

## EDR et dépendances natives

Le binaire Windows est identique à celui du tarball npm officiel, dont l'intégrité SHA-512 a été vérifiée. Les signatures ECDSA du registre ont été validées pour les packages EDR et Windows. La provenance npm du binaire désigne la révision 82ce5b8dffc50046c61cf59687a17151306f05ad ; la chaîne de certificats Sigstore n'a pas été validée indépendamment. Les fichiers de construction de cette révision indiquent Windows x64 MSVC, Rust 1.98.1, profil napi-publish, feature op et CRT statique.

Cargo metadata --locked et cargo tree --target x86_64-pc-windows-msvc --features op --edges normal,build identifient 650 composants : 559 crates.io, 75 locaux EDR et 16 Git. Les manifestes et Cargo.lock amont sont inchangés ; des fichiers Rust vides ont servi uniquement à la découverte des cibles par Cargo, sans compilation. Cette fixture privée ne constitue pas des sources EDR redistribuées.

licenses/native/EDR-WINDOWS-DEPENDENCIES.json relie chaque composant à ses notices, licence, auteurs déclarés, révision/source et dépendances. Les 781 archives crates.io de l'ensemble du lockfile ont été vérifiées contre leurs sommes SHA-256 avant collecte conservatrice des avis ; seules 559 appartiennent au graphe Windows sélectionné. Les notices absentes des archives ont été retrouvées à leur révision officielle, ou une alternative de licence expressément déclarée a été retenue avec déclaration originale et texte standard. Aucun titulaire de droits n'a été inventé. Les avis des bibliothèques C/C++ embarquées et 5 410 blocs de copyright de sources sont conservés. Les sources MPL sont fournies : MPL_SOURCE.md.

Les textes de Rust 1.98.1, dont COPYRIGHT-library.html et le COPYRIGHT plus large du compilateur, proviennent des distributions officielles vérifiées par SHA-256. Le compilateur Rust n'est pas livré. Le runtime Node et sa notice officielle complète sont conservés. aws-lc est ici une bibliothèque cryptographique locale, sans usage de service AWS.

Le workflow EDR active -C target-feature=+crt-static. Les imports PE ne nécessitent pas un installateur Visual C++ ou une DLL CRT supplémentaire dans le ZIP. Le code de runtime Microsoft statique demeure sous ses conditions Microsoft ; il n'est pas présenté comme Apache/MIT. Aucun fichier .lib, outil Visual Studio ou redistribuable autonome n'est ajouté. L'amont publie le binaire déjà lié. La version exacte du toolset MSVC et les droits contractuels de l'éditeur amont n'ont pas été audités indépendamment ; cette limite est distincte de la collecte des licences open source.

## Compilateur Solidity

L'enveloppe npm solc est MIT mais son compilateur intégré est GPLv3. La factory appelle maintenant le CLI solcjs inchangé dans un processus séparé avec son interface standard JSON et des imports fixes, au lieu de l'importer dans le serveur. Les six comparaisons de bytecode/ABI avec l'ancienne factory sont identiques. Ce choix s'appuie sur l'usage d'un compilateur autonome ; la simple séparation de processus ne serait pas une règle générale permettant d'écarter la GPL.

COMPILER_SOURCE.md détaille la licence retournée par le compilateur, les sources officielles Solidity et les sources Boost, Emscripten et Z3 de sa recette. Le WASM npm est identique à celui de la release officielle ; les fichiers JavaScript ont une mise en forme différente. Aucune reconstruction locale bit à bit n'est revendiquée. L'archive fournit directement les sources et avis, sans dépendre d'une promesse ultérieure ni d'un dépôt public. Le code des contrats générés ne devient pas GPL du seul fait de sa compilation.

## Décision et limites

Les anciennes lacunes identifiées sur analyzer et les notices EDR ont une résolution vérifiable. Les contrôles automatisés vérifient présence, provenance et intégrité ; ils ne constituent pas un avis de droit. L'autorisation de publier reste absente. La validation technique de l'archive figée et les comparaisons des 655 empreintes protégées figurent dans le rapport adjacent aux ZIP. Windows 11 et poste vierge non testés.

## Références officielles

- [EDR, révision publiée](https://github.com/NomicFoundation/edr/tree/82ce5b8dffc50046c61cf59687a17151306f05ad) ; [exécution de publication](https://github.com/NomicFoundation/edr/actions/runs/39507509799/attempts/1).
- [Rust 1.98.1, distribution](https://static.rust-lang.org/dist/rust-std-1.98.1-x86_64-pc-windows-msvc.tar.xz) ; [Node 24.19.0](https://nodejs.org/dist/v24.19.0/).
- [Solidity 0.8.38](https://github.com/argotorg/solidity/releases/tag/v0.8.38) ; [GPL : agrégation](https://www.gnu.org/licenses/gpl-faq.en.html#MereAggregation) ; [résultat d'un compilateur](https://www.gnu.org/licenses/gpl-faq.en.html#WhatCaseIsOutputGPL).
- [MPL 2.0 et FAQ](https://www.mozilla.org/en-US/MPL/2.0/FAQ/).
- [Microsoft, redistribution Visual C++](https://learn.microsoft.com/en-us/cpp/windows/redistributing-visual-cpp-files) ; [guide des licences Visual Studio, bibliothèques liées](https://visualstudio.microsoft.com/wp-content/uploads/2023/07/Visual-Studio-Licensing-Whitepaper-July2023.pdf).
