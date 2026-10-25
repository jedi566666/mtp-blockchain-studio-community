# Contrôles de distribution et sécurité

La décision documentaire détaillée est dans LICENSE_AUDIT.md. Les droits propres sont confirmés ; Apache-2.0 s'applique au code MTP, les tiers et les marques restent distincts. Les anciennes lacunes analyzer/EDR sont traitées. Aucune publication autorisée.

Le portable comprend uniquement les dossiers d'application, runtime, dépendances sélectionnées, notices, sources tierces de conformité et documentation. userdata, backups utilisateurs, tests de recette, caches, preuves privées, rapports avec chemins locaux et historique Git sont exclus. Le dépôt préparé n'a ni remote ni commit importé. Les sources Boost sont découpées, sans Git LFS ni abonnement.

Le scan final compare les fichiers de l'archive et du dépôt aux secrets réellement générés par les tests (clés fictives, coffres, jetons), vérifie les chemins interdits et l'identifiant local de l'opérateur. Il inspecte aussi les fichiers des archives de sources tierces. Les éventuels PEM et vecteurs cryptographiques publics de tests amont sont inventoriés séparément : ils ne sont pas des clés utilisateur. La phrase publique Hardhat de test est conservée dans la bibliothèque, mais accounts:[] la désactive dans MTP. Aucun compte fourni n'est adapté à des actifs réels.

npm audit est un contrôle ponctuel du graphe npm, pas une preuve d'absence de vulnérabilité des natifs. Les contrôles DPAPI/ACL, réseau loopback, authentification, intégrité, corruption, restauration et reprise sont documentés dans TEST_REPORT.md. La mémoire d'un processus compilateur enfant n'est pas incluse dans le RSS du serveur affiché. Aucune certification indépendante.

Les résultats définitifs des archives immuables sont adjacents aux ZIP. Pas d'usage AWS, de réseau blockchain public, de paiement ni de nouvelle télémétrie. Les anciennes versions sont protégées par comparaison SHA-256.
