# Politique de sécurité

Cette préversion V3.1 RC2 (version interne 0.3.1-rc.2) est destinée au développement et à la simulation locale. Aucun support de production, cycle public de maintenance, SLA ou audit indépendant n'est annoncé.

## Signaler une vulnérabilité

Ne jamais joindre clés, jetons, sauvegardes, userdata, fichiers .env ou données personnelles à une issue publique. Fournir uniquement une version, une plateforme et un scénario minimal de démonstration sans données réelles.

Lorsqu'un dépôt public sera autorisé et que son administrateur aura activé **Private vulnerability reporting**, utiliser Security → Advisories → Report a vulnerability. SECURITY.md n'active pas ce service à lui seul. Tant que ce canal n'est pas disponible, contacter Montpellier ECU par un canal privé déjà vérifié ; à défaut, demander seulement l'existence d'un contact de sécurité, sans publier la vulnérabilité ou ses preuves sensibles. Aucun courriel de contact n'est inventé ici.

## Protections et limites

Le serveur est limité à loopback, avec jeton local, contrôles Host/Origin, CSP, validation des mutations et RPC limité. Les clés fictives utilisent DPAPI CurrentUser ; les journaux permettent le rejeu et les sauvegardes sont vérifiées avant restauration. Un programme malveillant sous le même compte Windows reste une menace. Les SHA-256 attestent une correspondance avec une valeur de confiance, pas une signature de l'éditeur.

Les sources tierces complètes peuvent contenir des clés d'exemple déjà publiques et des vecteurs cryptographiques de test. Leur présence est documentée ; ils ne doivent jamais servir de secrets opérationnels. Aucun portefeuille réel n'est distribué. npm audit est un contrôle ponctuel du graphe npm, pas un audit exhaustif des natifs.

Ne pas exposer le port sur Internet, importer de portefeuille réel ou utiliser le logiciel pour sécuriser des actifs réels. Les restrictions d'usage annoncées sont des limites techniques et de sécurité ; elles ne remplacent pas les droits accordés par les licences open source.

Référence : [signalement privé GitHub](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/report-privately).
