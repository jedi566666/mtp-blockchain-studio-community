# Limitations

Chaîne EVM mono-nœud Hardhat/EDR, sans consensus distribué ni protection de production ; aucun réseau public. Trois comptes de test, aucun portefeuille réel. 10 000 transactions et 1 000 contrats maximum ; usage local limité. Le test du tas JavaScript à 128 Mio ne limite pas la mémoire native.

DPAPI CurrentUser lie les données au contexte Windows ; pas de migration automatique entre versions/postes. SHA-256 détecte une altération accidentelle, sans garantir l'origine contre une réécriture malveillante. Les processus du même utilisateur peuvent accéder aux secrets locaux.

Windows 10 x64 testé sur un seul hôte ; Windows 11, VM vierge, autres architectures et charges longues non validés. L'absence de Node dans PATH pendant l'installation ne constitue pas un test de machine vierge.

Audit npm ponctuel sans vulnérabilité signalée, non équivalent à un audit complet des natifs. Les résolutions documentaires natives et leurs limites figurent dans LICENSE_AUDIT.md. Publication non autorisée. Aucun audit indépendant, certification Store, signature du produit ou SLA.
