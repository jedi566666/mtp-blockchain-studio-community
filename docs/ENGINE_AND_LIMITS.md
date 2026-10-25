# Moteur local et limites

Hardhat orchestre une instance EVM locale, exécutée par EDR. Le Studio crée trois comptes fictifs et enregistre les opérations afin de reconstruire l'état par rejeu après un redémarrage. Il n'y a ni consensus distribué, ni validateurs indépendants, ni sécurité économique de réseau public. Le chain ID 2026102502 identifie uniquement cet environnement de démonstration.

La Token Factory produit des modèles ERC-20 validés et importe OpenZeppelin. Solidity est invoqué localement par son interface CLI JSON standard dans un processus distinct. Le portable ne dépend pas d'un téléchargement de compilateur à chaque création. Il ne constitue pas une installation générale du CLI Hardhat : solidity-analyzer, esbuild et tsx sont exclus. Les plugins arbitraires et configurations TypeScript ne sont pas pris en charge.

Le serveur écoute sur 127.0.0.1:18917 et utilise un jeton de session local. Le mode réseau public n'est pas proposé. Aucun wallet réel ne doit être chargé. Un processus malveillant exécuté sous le même compte Windows peut accéder aux données.

Les clés de simulation sont protégées par DPAPI CurrentUser. Une sauvegarde n'est pas automatiquement portable vers un autre compte ou poste ; aucune migration interversion automatique n'est annoncée. L'arrêt propre est recommandé. Les essais de reprise après crash vérifient des scénarios précis, sans promettre une protection contre toute panne matérielle.

Les limites configurées sont de 10 000 transactions et 1 000 contrats. Elles ne constituent pas une certification de performance à ces volumes. Le RSS affiché concerne le processus serveur/moteur, pas l'ensemble des processus enfants. Windows 11, poste vierge et lecteur d'écran externe non testés. Les fonds de simulation n'ont aucune valeur réelle.

MTP Blockchain Studio Community est un environnement local de développement, de simulation et de formation aux technologies blockchain EVM. Il n'est pas destiné à l'exploitation d'actifs réels ni à la sécurisation d'un réseau blockchain de production.
