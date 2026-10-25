# Licences tierces — V3.1 RC2

Apache-2.0 couvre le code propre MTP, pas tous les composants du portable. Les textes exacts et avis conservés priment. `licenses/component-audit.json` détaille chaque package npm ; `licenses/native/EDR-WINDOWS-DEPENDENCIES.json` détaille les 650 composants Cargo résolus pour Windows x64 avec leurs sources, versions, auteurs déclarés, licences, notices et relations.

## Packages npm effectivement redistribués

Analyzer (toutes plateformes), esbuild et tsx sont exclus par `distribution-manifest.json`. Leur présence dans le lockfile de développement ne signifie pas présence dans le ZIP. Le portable ne fournit pas une installation générale du CLI Hardhat ou de ses plugins de compilation.

| Composant | Version | Licence identifiée | État documentaire | Textes conservés |
|---|---|---|---|---|
| @adraffy/ens-normalize | 1.11.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@adraffy__ens-normalize/LICENSE |
| @noble/ciphers | 1.3.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@noble__ciphers/LICENSE |
| @noble/curves | 1.2.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@noble__curves/LICENSE |
| @noble/hashes | 1.3.2 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@noble__hashes/LICENSE |
| @nomicfoundation/edr | 0.24.0 | MIT | NOTICES_RECONCILED_WINDOWS_BUILD_GRAPH | licenses/npm/node_modules__@nomicfoundation__edr/LICENSE |
| @nomicfoundation/edr-win32-x64-msvc | 0.24.0 | MIT | NOTICES_RECONCILED_WINDOWS_BUILD_GRAPH | licenses/native/EDR-0.24.0-LICENSE |
| @nomicfoundation/hardhat-errors | 3.1.4 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@nomicfoundation__hardhat-errors/LICENSE |
| @nomicfoundation/hardhat-utils | 5.1.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@nomicfoundation__hardhat-utils/LICENSE |
| @nomicfoundation/hardhat-vendored | 3.0.4 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@nomicfoundation__hardhat-vendored/LICENSE |
| @nomicfoundation/hardhat-zod-utils | 3.0.8 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@nomicfoundation__hardhat-zod-utils/LICENSE |
| @openzeppelin/contracts | 5.6.1 | MIT | NOTICE_PRESENT | licenses/OpenZeppelin-LICENSE.txt |
| @scure/base | 1.2.6 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@scure__base/LICENSE |
| @noble/curves | 1.9.7 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@scure__bip32__node_modules__@noble__curves/LICENSE |
| @noble/hashes | 1.8.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@scure__bip32__node_modules__@noble__hashes/LICENSE |
| @scure/bip32 | 1.7.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@scure__bip32/LICENSE |
| @noble/hashes | 1.8.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@scure__bip39__node_modules__@noble__hashes/LICENSE |
| @scure/bip39 | 1.6.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@scure__bip39/LICENSE |
| @sentry/core | 9.47.2 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@sentry__core/LICENSE |
| @streamparser/json | 0.0.26 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@streamparser__json/LICENSE |
| @streamparser/json-node | 0.0.26 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@streamparser__json-node/LICENSE |
| @types/node | 22.7.5 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__@types__node/LICENSE |
| adm-zip | 0.6.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__adm-zip/LICENSE |
| aes-js | 4.0.0-beta.5 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__aes-js/LICENSE.txt |
| ansi-colors | 4.1.3 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__ansi-colors/LICENSE |
| ansi-regex | 5.0.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__ansi-regex/license |
| chokidar | 5.0.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__chokidar/LICENSE |
| command-exists | 1.2.9 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__command-exists/LICENSE |
| commander | 8.3.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__commander/LICENSE |
| enquirer | 2.4.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__enquirer/LICENSE |
| env-paths | 4.0.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__env-paths/license |
| @noble/curves | 1.9.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__ethereum-cryptography__node_modules__@noble__curves/LICENSE |
| @noble/hashes | 1.8.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__ethereum-cryptography__node_modules__@noble__hashes/LICENSE |
| ethereum-cryptography | 3.2.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__ethereum-cryptography/LICENSE |
| ethers | 6.17.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__ethers/LICENSE.md |
| fast-equals | 6.2.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__fast-equals/LICENSE |
| follow-redirects | 1.16.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__follow-redirects/LICENSE |
| semver | 7.8.5 | ISC | NOTICE_PRESENT | licenses/npm/node_modules__hardhat__node_modules__semver/LICENSE |
| ws | 8.22.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__hardhat__node_modules__ws/LICENSE |
| hardhat | 3.21.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__hardhat/LICENSE |
| is-safe-filename | 0.1.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__is-safe-filename/license |
| js-sha3 | 0.8.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__js-sha3/LICENSE.txt |
| json-stream-stringify | 3.1.7 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__json-stream-stringify/LICENSE |
| memorystream | 0.3.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__memorystream/LICENSE |
| @noble/ciphers | 2.2.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__micro-eth-signer__node_modules__@noble__ciphers/LICENSE |
| @noble/curves | 2.2.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__micro-eth-signer__node_modules__@noble__curves/LICENSE |
| @noble/hashes | 2.2.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__micro-eth-signer__node_modules__@noble__hashes/LICENSE |
| micro-eth-signer | 0.19.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__micro-eth-signer/LICENSE |
| @scure/base | 2.2.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__micro-packed__node_modules__@scure__base/LICENSE |
| micro-packed | 0.9.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__micro-packed/LICENSE |
| p-map | 7.1.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__p-map/license |
| readdirp | 5.1.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__readdirp/LICENSE |
| resolve.exports | 2.0.4 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__resolve.exports/license |
| rfdc | 1.4.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__rfdc/LICENSE |
| semver | 5.7.2 | ISC | NOTICE_PRESENT | licenses/npm/node_modules__semver/LICENSE |
| solc | 0.8.38 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__solc/LICENSE |
| strip-ansi | 6.0.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__strip-ansi/license |
| tmp | 0.2.7 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__tmp/LICENSE |
| tslib | 2.7.0 | 0BSD | NOTICE_PRESENT | licenses/npm/node_modules__tslib/CopyrightNotice.txt; licenses/npm/node_modules__tslib/LICENSE.txt |
| undici | 7.30.1 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__undici/LICENSE |
| undici-types | 6.19.8 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__undici-types/LICENSE |
| ws | 8.21.0 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__ws/LICENSE |
| zod | 4.6.6 | MIT | NOTICE_PRESENT | licenses/npm/node_modules__zod/LICENSE |

## Composants compilés

EDR 0.24.0 : binaire officiel inchangé, intégrité npm et signatures de registre vérifiées ; provenance npm indiquant le commit 82ce5b8dffc50046c61cf59687a17151306f05ad. Résolution Cargo Windows, feature op, dépendances normales et de build : 650 composants. Les 781 archives du verrou complet ont également été vérifiées par SHA-256 et leurs avis rassemblés par prudence, sans prétendre qu'elles sont toutes liées au binaire Windows. Les crates Git sont reliées à leurs révisions exactes. Rust 1.98.1 : avis officiels détaillés dans COPYRIGHT-library.html ; les avis plus larges du compilateur sont conservés en complément.

Solidity 0.8.38 : l'enveloppe npm est MIT, mais soljson.js contient un compilateur GPLv3. Il est maintenant appelé comme outil de ligne de commande séparé via son interface standard JSON. Sa notice réelle, ses sources officielles et les sources des bibliothèques de construction sont dans licenses/solidity. Lire COMPILER_SOURCE.md. Aucun relicenciement du compilateur sous Apache. Les modèles de contrats produits restent MIT.

Node 24.19.0 : texte complet officiel dans licenses/Node-LICENSE.txt, empreinte officielle et signature OpenJS vérifiées. Le CRT Microsoft intégré par l'outil de compilation Windows amont conserve ses conditions de code redistribuable ; aucun installeur ou DLL Microsoft autonome n'est ajouté. Lire LICENSE_AUDIT.md pour la portée et les limites de cette revue.

## Obligations conservées

MIT/ISC/BSD : conserver les attributions, permissions, conditions et exclusions applicables. Apache-2.0 : conserver la licence et les avis, signaler les modifications ; choix Apache lorsqu'une option valide est déclarée et retenue. Unicode-3.0, Zlib et BSL-1.0 : leurs textes et avis propres sont joints. CC0/Unlicense/0BSD ne justifient pas d'inventer un copyright ; déclarations originales et textes standards conservés.

Les composants exclusivement MPL-2.0 disposent de sources non modifiées jointes dans licenses/native/mpl-sources ; l'index indique les archives et hashes. Le graphe Windows retient option-ext et webpki-roots ; les deux versions de fastrlp sont conservées par prudence pour le verrou complet. Le code MPL reste MPL, sans restriction supplémentaire, et ne transforme pas les fichiers propres MTP en MPL. Voir MPL_SOURCE.md.

Logo, favicon et WebP officiels : permission de redistribution confirmée par le commanditaire, politique de marque distincte. Polices système non embarquées. Scripts propres Apache-2.0, Python non embarqué. Aucun certificat juridique indépendant ou reconstruction binaire identique n'est revendiqué. Le SBOM conserve une composition incomplète car les internals de runtimes et le code machine ne sont pas inventoriés symbole par symbole ; les avis officiels de ces runtimes sont joints.
