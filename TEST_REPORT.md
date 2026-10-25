# Tests de dernière minute — préparation GitHub RC2

**PASS dans le périmètre Windows 10 Famille 22H2 x64 testé, compte standard.** Les deux ZIP sont les RC2 d'origine, inchangés. Cette préparation ne constitue pas une nouvelle compilation.

Les 10 773 fichiers du portable ont été extraits et comparés aux entrées ZIP sur C: et D:, dans des chemins avec espaces de moins de 100 caractères. Le PATH d'essai ne contient ni Node ni npm ; le runtime livré est utilisé.

Sur chacun des deux disques : premier démarrage et chaîne neuve, transfert natif, déploiement ERC-20, transfert de tokens, mint, sauvegarde, arrêt propre, restauration hors ligne, redémarrage avec comparaison des comptes et contrats, arrêt brutal et rejeu, puis désinstallation conservant le checkpoint et le backup. Les deux parcours passent sur l'empreinte 18cb79bcf60a867ed5ebf26ac57bea3a0bcf8fb6ae20ab9b7e41e4b2f1662f7f.

La suite de non-régression compte 20 groupes PASS et le test WAL passe. Les cas incluent authentification, Host/Origin, RPC refusés, validation sans mutation, concurrence, corruption, reprise, offre fixe/plafonnée et permissions de mint. L'audit des licences passe : 62 packages npm, 650 composants Cargo Windows et SBOM de 721 composants. npm audit ne signale aucune vulnérabilité au contrôle de cette préparation.

Un premier essai de la suite a expiré au démarrage après 33,06 secondes pendant les vérifications parallèles. Cet échec est conservé ; sa cause n'est pas isolée indépendamment. La relance a passé les 20 groupes sans changement du code ni des seuils de test. Aucune promesse de temps de démarrage maximal n'en est déduite.

La signature du Node livré est valide. Aucun serveur de test ne reste à l'écoute sur les ports utilisés. Les comparaisons des sources montrent le code applicatif et les dépendances inchangés ; seule la documentation et la configuration Git/CI du dépôt préparé évoluent. Les résultats GitHub Actions ne sont pas revendiqués : aucun job distant n'a été lancé.

## Reproduction locale

Dans une copie de travail du portable, fournir les tests depuis l'archive source, puis lancer runtime/node.exe tests/licenses.mjs, tests/run.mjs et tests/wal.mjs. Le test tests/installation.mjs attend le ZIP complet dans artifacts/. MTP_INSTALL_TEST_ROOT désigne un parent d'extraction neuf et court ; MTP_INSTALL_TEST_LABEL sélectionne C ou D dans le rapport. Exécuter les deux installations séquentiellement, car elles utilisent le port 18992. Conserver les données de recette hors du dépôt publiable.

## Limites

Windows 11 et poste Windows vierge non testés. L'extraction neuve et le PATH réduit ne constituent pas un poste vierge. Le disque plein est simulé par injection ; la limite 128 Mio concerne le tas JavaScript du serveur, pas la mémoire native ou les processus enfants. Aucun essai prolongé à l'historique maximal, aucune certification juridique ou de sécurité indépendante. Les contrôles de secrets et de conservation sont détaillés dans leurs rapports séparés.
