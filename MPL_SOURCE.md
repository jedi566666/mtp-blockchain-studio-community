# Sources MPL 2.0 incluses

Le binaire EDR utilise des composants sous MPL 2.0. Le graphe Windows normal/build contient option-ext 0.2.0 et webpki-roots 0.26.8. Le lockfile complet contient aussi fastrlp 0.3.1 et 0.4.0 ; leurs sources sont incluses par prudence sans prétendre qu'ils sont liés au binaire Windows.

Les quatre archives .crate de licenses/native/mpl-sources sont les sources crates.io intégrales, non modifiées. Leurs SHA-256 ont été vérifiés contre Cargo.lock de la révision EDR publiée. Les chemins et sommes se trouvent dans licenses/native/edr-crate-inventory.json et, pour les composants Windows, EDR-WINDOWS-DEPENDENCIES.json. Le format .crate est tar.gz et peut être extrait avec tar -xzf dans un dossier de travail neuf.

Les avis MPL, licences et attributions restent dans chaque archive et dans edr-transitives/. Ces fichiers peuvent être consultés, modifiés et redistribués sous MPL 2.0 ; aucune condition du code MTP ou des marques ne restreint les droits sur ces sources. Aucune modification locale de ces composants n'a été réalisée. Les sources sont livrées directement avec les deux ZIP, sans offre différée et sans téléchargement nécessaire.

La licence MPL des fichiers concernés ne relicencie pas automatiquement l'ensemble de MTP. Voir le [texte MPL 2.0](https://www.mozilla.org/en-US/MPL/2.0/) et sa [FAQ officielle](https://www.mozilla.org/en-US/MPL/2.0/FAQ/).
