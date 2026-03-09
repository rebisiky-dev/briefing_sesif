export const BRIEFING_DATA = [
  {
    id: "obj1",
    objectif: "Pose antenne et traversée",
    operations: [
	/*1*/ 
	{ label: "Déplacement et accès au tunnel",
	risques: [
		"Chute de plain-pied",
		"Heurt avec un obstacle ou matériel en place",
		"Fatigue liée aux longues distances",
		"Mauvaise visibilité"
	],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)",
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"
	]},
	
     /*2*/
	 { label: "Installation et préparation du poste de travail", 
			risques: ["Chute d’objets",
			"Mauvaises postures",
			"Coupures,pincements",
			"Encombrement du cheminement"
			],
			mesures: [
			"Zone de travail clairement identifiée et rangée",
			"Matériel posé de façon stable",
			"Utilisation des outils adaptés",
			"Maintien du passage libre dans le tunnel",
			"Vigilance collective (annoncer toute manipulation)"
			] 
	},
     /*3*/
	 { label: "Travaux de Déroulage / raccordement / FO-Alim", 
	  risques: [
	  "Coupures,piqûres (fibres optiques)",
	  "Erreur de raccordement",
	  "Tension mécanique sur câbles",
	  "Postures contraignantes prolongées"
	  ],
	  mesures: [
	  "Port des gants et lunettes obligatoires",
	  "Respect des schémas et repérages",
	  "Pas de traction excessive sur les câbles",
	  "Nettoyage immédiat des déchets FO",
	  "Pauses régulières si travail prolongé"]
	  },
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"
	  ],
	  mesures: [
	  "Annonce claire des déplacements",
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"
	  ]
	  },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel",
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"]
	  },
      /*6*/
	  { label: "Pose de chemin de câble", 
	  risques: [
	  "Manutention manuelle (TMS, lombalgies)",
	  "Chute d’objets (éléments, outils)",
	  "Coupures sur arêtes métalliques",
	  "Chute de hauteur (travail en hauteur ou depuis nacelle)",
	  "Heurt avec équipements existants ou tiers"],
	  mesures: [
	  "Manutention à deux personnes pour les charges lourdes ou encombrantes",
	  "Utilisation des moyens de levage ou nacelle si nécessaire",
	  "Port obligatoire des gants anti-coupure","Ébavurage des arêtes métalliques si besoin",
	  "Outils sécurisés et rangés",
	  "Zone de travail dégagée et balisée",
	  "Respect des règles de travail en hauteur et nacelle si applicables",
	  "Vérification de la bonne fixation avant chargement en câbles"] },
      /*7*/
	  { label: "Travail en hauteur (hors nacelle)", 
	  risques: [
	  "Chute de hauteur",
	  "Perte d’équilibre",
	  "Chute d’objets"],
	  mesures: [
	  "Utilisation uniquement de moyens d’accès autorisés et conformes",
	  "Vérification de la stabilité avant intervention",
	  "Interdiction de monter sur des supports non prévus",
	  "Port du casque obligatoire",
	  "Zone au sol dégagée et balisée",
	  "Outils sécurisés (pas d’outils posés en équilibre)"] 
	  },
      /*8*/{ label: "Travail avec nacelle",
	  risques: ["Chute de hauteur depuis la nacelle",
	  "Heurt avec parois, équipements ou tiers",
	  "Basculement ou mauvaise stabilisation",
	  "Coincement lors des manœuvres"],
	  mesures: [
	  "Conducteur nacelle habilité et autorisé", 
	  "Vérification de l’état de la nacelle avant utilisation",
	  "Port du harnais relié au point d’ancrage",
	  "Communication permanente entre conducteur et intervenant",
	  "Déplacement lent et maîtrisé",
	  "Interdiction de se pencher ou sortir du panier",
	  "Arrêt immédiat en cas de doute ou anomalie"] },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: [
	  "Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: [
	  "Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"],
	  mesures: [
	  "Check final du poste", 
	  "Rangement complet du matériel",
	  "Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"]
	  },
    ],
  },
   {
    id: "obj2",
    objectif: "Pose coffret AP et Chemin de câble",
    operations: [

	/*1*/ 
	{ label: "Déplacement et accès au tunnel", 
	risques: [
	"Chute de plain-pied", 
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances",
	"Mauvaise visibilité"
	],
	mesures: ["Port obligatoire des EPI (HV, casque, chaussures de sécurité)", 
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"] },
      /*2*/ 
	  { label: "Installation et préparation du poste de travail", 
			risques: [
			"Chute d’objets",
			"Mauvaises postures",
			"Coupures, pincements",
			"Encombrement du cheminement"
			],
			mesures: ["Zone de travail clairement identifiée et rangée",
			"Matériel posé de façon stable",
			"Utilisation des outils adaptés",
			"Maintien du passage libre dans le tunnel",
			"Vigilance collective (annoncer toute manipulation)"
			] },
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: ["Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"],
	  mesures: [
	  "Annonce claire des déplacements",
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"
	  ] },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel",
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"]
	  },
      /*6*/
	  { label: "Pose de chemin de câble", 
	  risques: ["Manutention manuelle (TMS, lombalgies)",
	  "Chute d’objets (éléments, outils)",
	  "Coupures sur arêtes métalliques",
	  "Chute de hauteur (travail en hauteur ou depuis nacelle)",
	  "Heurt avec équipements existants ou tiers"],
	  mesures: [
	  "Manutention à deux personnes pour les charges lourdes ou encombrantes", 
	  "Utilisation des moyens de levage ou nacelle si nécessaire",
	  "Port obligatoire des gants anti-coupure",
	  "Ébavurage des arêtes métalliques si besoin",
	  "Outils sécurisés et rangés",
	  "Zone de travail dégagée et balisée",
	  "Respect des règles de travail en hauteur et nacelle si applicables",
	  "Vérification de la bonne fixation avant chargement en câbles"]
	  },
      /*7*/{ label: "Travail en hauteur (hors nacelle)", 
	  risques: ["Chute de hauteur",
	  "Perte d’équilibre",
	  "Chute d’objets"],
	  mesures: ["Utilisation uniquement de moyens d’accès autorisés et conformes",
	  "Vérification de la stabilité avant intervention",
	  "Interdiction de monter sur des supports non prévus",
	  "Port du casque obligatoire",
	  "Zone au sol dégagée et balisée",
	  "Outils sécurisés (pas d’outils posés en équilibre)"] },
      /*8*/
	  { label: "Travail avec nacelle",
	  risques: [
	  "Chute de hauteur depuis la nacelle",
	  "Heurt avec parois, équipements ou tiers",
	  "Basculement ou mauvaise stabilisation",
	  "Coincement lors des manœuvres"],
	  mesures: [
	  "Conducteur nacelle habilité et autorisé", 
	  "Vérification de l’état de la nacelle avant utilisation",
	  "Port du harnais relié au point d’ancrage",
	  "Communication permanente entre conducteur et intervenant",
	  "Déplacement lent et maîtrisé",
	  "Interdiction de se pencher ou sortir du panier",
	  "Arrêt immédiat en cas de doute ou anomalie"] },
      ],
  },
  {
    id: "obj3",
    objectif: "Pose coffret com. Clé S et Chemin de câble",
    operations: [

	/*1*/ 
	{ label: "Déplacement et accès au tunnel", 
	risques: [
	"Chute de plain-pied",
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances",
	"Mauvaise visibilité"],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)",
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"] },
      /*2*/ 
	  { label: "Installation et préparation du poste de travail", 
			risques: [
			"Chute d’objets",
			"Mauvaises postures",
			"Coupures, pincements",
			"Encombrement du cheminement"
			],
			mesures: [
			"Zone de travail clairement identifiée et rangée", 
			"Matériel posé de façon stable","Utilisation des outils adaptés",
			"Maintien du passage libre dans le tunnel",
			"Vigilance collective (annoncer toute manipulation)"]
			},
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"],
	  mesures: [
	  "Annonce claire des déplacements",
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"] 
	  },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel", 
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"]
	  },
      /*6*/
	  { label: "Pose de chemin de câble", 
	  risques: [
	  "Manutention manuelle (TMS, lombalgies)",
	  "Chute d’objets (éléments, outils)",
	  "Coupures sur arêtes métalliques",
	  "Chute de hauteur (travail en hauteur ou depuis nacelle)",
	  "Heurt avec équipements existants ou tiers"],
	  mesures: [
	  "Manutention à deux personnes pour les charges lourdes ou encombrantes",
	  "Utilisation des moyens de levage ou nacelle si nécessaire",
	  "Port obligatoire des gants anti-coupure",
	  "Ébavurage des arêtes métalliques si besoin",
	  "Outils sécurisés et rangés",
	  "Zone de travail dégagée et balisée",
	  "Respect des règles de travail en hauteur et nacelle si applicables",
	  "Vérification de la bonne fixation avant chargement en câbles"]
	  },
      /*7*/
	  { label: "Travail en hauteur (hors nacelle)", 
	  risques: [
	  "Chute de hauteur",
	  "Perte d’équilibre",
	  "Chute d’objets"],
	  mesures: [
	  "Utilisation uniquement de moyens d’accès autorisés et conformes",
	  "Vérification de la stabilité avant intervention",
	  "Interdiction de monter sur des supports non prévus",
	  "Port du casque obligatoire",
	  "Zone au sol dégagée et balisée",
	  "Outils sécurisés (pas d’outils posés en équilibre)"] },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: ["Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: ["Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"],
	  mesures: [
	  "Check final du poste",
	  "Rangement complet du matériel",
	  "Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"] },    ],
  },
  {
    id: "obj4",
    objectif: "Pose Compteur d’essieux et Chemin de câble",
    operations: [
   
	/*1*/ { label: "Déplacement et accès au tunnel",
	risques: ["Chute de plain-pied",
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances","Mauvaise visibilité"
	],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)", 
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"
	] },
      /*2*/
	  { label: "Installation et préparation du poste de travail", 
			risques: ["Chute d’objets",
			"Mauvaises postures",
			"Coupures,pincements",
			"Encombrement du cheminement"
			],
			mesures: [
			"Zone de travail clairement identifiée et rangée",
			"Matériel posé de façon stable",
			"Utilisation des outils adaptés",
			"Maintien du passage libre dans le tunnel",
			"Vigilance collective (annoncer toute manipulation)"
			] },
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"
	  ],
	  mesures: [
	  "Annonce claire des déplacements",
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"] 
	  },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel",
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"]
	  },
      /*6*/
	  { label: "Pose de chemin de câble", 
	  risques: ["Manutention manuelle (TMS, lombalgies)",
	  "Chute d’objets (éléments, outils)",
	  "Coupures sur arêtes métalliques",
	  "Chute de hauteur (travail en hauteur ou depuis nacelle)",
	  "Heurt avec équipements existants ou tiers"],
	  mesures: [
	  "Manutention à deux personnes pour les charges lourdes ou encombrantes",
	  "Utilisation des moyens de levage ou nacelle si nécessaire",
	  "Port obligatoire des gants anti-coupure",
	  "Ébavurage des arêtes métalliques si besoin",
	  "Outils sécurisés et rangés",
	  "Zone de travail dégagée et balisée",
	  "Respect des règles de travail en hauteur et nacelle si applicables",
	  "Vérification de la bonne fixation avant chargement en câbles"]
	  },
      /*7*/
	  { label: "Travail en hauteur (hors nacelle)", 
	  risques: [
	  "Chute de hauteur",
	  "Perte d’équilibre",
	  "Chute d’objets"],
	  mesures: [
	  "Utilisation uniquement de moyens d’accès autorisés et conformes", 
	  "Vérification de la stabilité avant intervention",
	  "Interdiction de monter sur des supports non prévus",
	  "Port du casque obligatoire",
	  "Zone au sol dégagée et balisée",
	  "Outils sécurisés (pas d’outils posés en équilibre)"]
	  },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: [
	  "Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: [
	  "Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"
	  ],
	  mesures: [
	  "Check final du poste",
	  "Rangement complet du matériel","Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"]
	  },
	],
  },
{
    id: "obj5",
    objectif: "Pose de signal et Chemin de câble",
    operations: [

	/*1*/ 
	{ 
	label: "Déplacement et accès au tunnel",
	risques: [
	"Chute de plain-pied", 
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances",
	"Mauvaise visibilité"
	],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)", 
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"]
	},
      /*2*/ 
	  { label: "Installation et préparation du poste de travail", 
			risques: [
			"Chute d’objets",
			"Mauvaises postures",
			"Coupures, pincements",
			"Encombrement du cheminement"
			],
			mesures: [
			"Zone de travail clairement identifiée et rangée",
			"Matériel posé de façon stable",
			"Utilisation des outils adaptés","Maintien du passage libre dans le tunnel",
			"Vigilance collective (annoncer toute manipulation)"]
			},
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"
	  ],
	  mesures: [
	  "Annonce claire des déplacements",
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"]
	  },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel",
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"]
	  },
      /*6*/
	  { label: "Pose de chemin de câble", 
	  risques: [
	  "Manutention manuelle (TMS, lombalgies)",
	  "Chute d’objets (éléments, outils)",
	  "Coupures sur arêtes métalliques",
	  "Chute de hauteur (travail en hauteur ou depuis nacelle)",
	  "Heurt avec équipements existants ou tiers"],
	  mesures: [
	  "Manutention à deux personnes pour les charges lourdes ou encombrantes",
	  "Utilisation des moyens de levage ou nacelle si nécessaire",
	  "Port obligatoire des gants anti-coupure",
	  "Ébavurage des arêtes métalliques si besoin",
	  "Outils sécurisés et rangés",
	  "Zone de travail dégagée et balisée",
	  "Respect des règles de travail en hauteur et nacelle si applicables",
	  "Vérification de la bonne fixation avant chargement en câbles"]
	  },
      /*7*/
	  { label: "Travail en hauteur (hors nacelle)", 
	  risques: [
	  "Chute de hauteur",
	  "Perte d’équilibre",
	  "Chute d’objets"],
	  mesures: [
	  "Utilisation uniquement de moyens d’accès autorisés et conformes",
	  "Vérification de la stabilité avant intervention",
	  "Interdiction de monter sur des supports non prévus",
	  "Port du casque obligatoire",
	  "Zone au sol dégagée et balisée",
	  "Outils sécurisés (pas d’outils posés en équilibre)"]
	  },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: [
	  "Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: [
	  "Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"],
	  mesures: ["Check final du poste",
	  "Rangement complet du matériel",
	  "Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"] },
    ],
  },
{
    id: "obj6",
    objectif: "Déroulage de câble",
    operations: [
	/*1*/ { label: "Déplacement et accès au tunnel", 
	risques: [
	"Chute de plain-pied",
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances",
	"Mauvaise visibilité"],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)", 
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"] },
      /*3*/
	  { label: "Travaux de Déroulage / raccordement / FO-Alim", 
	  risques: [
	  "Coupures, piqûres (fibres optiques)",
	  "Erreur de raccordement",
	  "Tension mécanique sur câbles",
	  "Postures contraignantes prolongées"],
	  mesures: [
	  "Port des gants et lunettes obligatoires",
	  "Respect des schémas et repérages",
	  "Pas de traction excessive sur les câbles",
	  "Nettoyage immédiat des déchets FO",
	  "Pauses régulières si travail prolongé"] },
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"
	  ],
	  mesures: [
	  "Annonce claire des déplacements",
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"] },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène", 
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel", 
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"] },
      /*8*/
	  { label: "Travail avec nacelle",
	  risques: [
	  "Chute de hauteur depuis la nacelle",
	  "Heurt avec parois, équipements ou tiers",
	  "Basculement ou mauvaise stabilisation",
	  "Coincement lors des manœuvres"],
	  mesures: [
	  "Conducteur nacelle habilité et autorisé",
	  "Vérification de l’état de la nacelle avant utilisation",
	  "Port du harnais relié au point d’ancrage",
	  "Communication permanente entre conducteur et intervenant",
	  "Déplacement lent et maîtrisé",
	  "Interdiction de se pencher ou sortir du panier",
	  "Arrêt immédiat en cas de doute ou anomalie"] },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: [
	  "Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: [
	  "Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"],
	  mesures: [
	  "Check final du poste",
	  "Rangement complet du matériel",
	  "Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"]
	  },    ],
  },
   {
    id: "obj7",
    objectif: "Remonter de câble",
    operations: [

	/*1*/ 
	{ label: "Déplacement et accès au tunnel", 
	risques: [
	"Chute de plain-pied",
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances","Mauvaise visibilité"],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)",
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"] },
      /*3*/
	  { label: "Travaux de Déroulage / raccordement / FO-Alim", 
	  risques: [
	  "Coupures, piqûres (fibres optiques)", 
	  "Erreur de raccordement",
	  "Tension mécanique sur câbles",
	  "Postures contraignantes prolongées"],
	  mesures: [
	  "Port des gants et lunettes obligatoires",
	  "Respect des schémas et repérages",
	  "Pas de traction excessive sur les câbles",
	  "Nettoyage immédiat des déchets FO",
	  "Pauses régulières si travail prolongé"] },
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"],
	  mesures: [
	  "Annonce claire des déplacements",
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"] },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel",
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"] },
      /*8*/
	  { label: "Travail avec nacelle",
	  risques: [
	  "Chute de hauteur depuis la nacelle",
	  "Heurt avec parois, équipements ou tiers",
	  "Basculement ou mauvaise stabilisation",
	  "Coincement lors des manœuvres"],
	  mesures: [
	  "Conducteur nacelle habilité et autorisé",
	  "Vérification de l’état de la nacelle avant utilisation",
	  "Port du harnais relié au point d’ancrage",
	  "Communication permanente entre conducteur et intervenant",
	  "Déplacement lent et maîtrisé",
	  "Interdiction de se pencher ou sortir du panier",
	  "Arrêt immédiat en cas de doute ou anomalie"] },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: [
	  "Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: [
	  "Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"],
	  mesures: [
	  "Check final du poste",
	  "Rangement complet du matériel",
	  "Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"] },    ],
  }, 
  {
    id: "obj8",
    objectif: "Raccordement",
    operations: [

	/*1*/ 
	{ label: "Déplacement et accès au tunnel",
	risques: [
	"Chute de plain-pied",
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances",
	"Mauvaise visibilité"],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)",
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"] },
      /*3*/
	  { label: "Travaux de Déroulage / raccordement / FO-Alim", 
	  risques: [
	  "Coupures, piqûres (fibres optiques)", "Erreur de raccordement",
	  "Tension mécanique sur câbles",
	  "Postures contraignantes prolongées"],
	  mesures: [
	  "Port des gants et lunettes obligatoires",
	  "Respect des schémas et repérages",
	  "Pas de traction excessive sur les câbles",
	  "Nettoyage immédiat des déchets FO",
	  "Pauses régulières si travail prolongé"]
	  },
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"],
	  mesures: [
	  "Annonce claire des déplacements", 
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"]
	  },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz",
	  "Malaise"], 
	  mesures: [
	  "Détecteur de gaz opérationnel",
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"] },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: [
	  "Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: [
	  "Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"],
	  mesures: [
	  "Check final du poste", 
	  "Rangement complet du matériel",
	  "Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"] },    ],
  },
  {
    id: "obj9",
    objectif: "Teste",
    operations: [

	/*1*/ 
	{ label: "Déplacement et accès au tunnel",
	risques: [
	"Chute de plain-pied",
	"Heurt avec un obstacle ou matériel en place",
	"Fatigue liée aux longues distances",
	"Mauvaise visibilité"],
	mesures: [
	"Port obligatoire des EPI (HV, casque, chaussures de sécurité)",
	"Cheminement autorisé et validé",
	"Charge du matériel adaptée (pas de surcharge)",
	"Éclairage individuel fonctionnel (lampe frontale)",
	"Rester groupé, pas de déplacement isolé"] },
      /*4*/
	  { label: "Coactivité et environnement tunnel", 
	  risques: [
	  "Heurt avec tiers",
	  "Mauvaise communication",
	  "Stress, perte de vigilance"],
	  mesures: [
	  "Annonce claire des déplacements", 
	  "Respect des consignes de coactivité",
	  "Protection auditive si nécessaire",
	  "Communication permanente dans l’équipe",
	  "Arrêt du travail en cas de situation non maîtrisée"] },
      /*5*/
	  { label: "Risques spécifiques tunnel", 
	  risques: [
	  "Manque d’oxygène",
	  "Présence de gaz","Malaise"
	  ], 
	  mesures: [
	  "Détecteur de gaz opérationnel", 
	  "FS tunnel chargé et disponible",
	  "Surveillance mutuelle de l’état de chacun",
	  "Alerte immédiate en cas de symptôme",
	  "Respect strict des consignes site"] },
      /*9*/
	  { label: "Utilisation du SAM", 
	  risques: [
	  "Défaillance ou non-fonctionnement du SAM",
	  "Mauvaise utilisation ou mauvaise interprétation des informations",
	  "Absence de protection collective en cas de situation dégradée",
	  "Retard d’alerte en cas de danger"],
	  mesures: [
	  "Vérification du bon état et du fonctionnement du SAM avant l’entrée en tunnel",
	  "Utilisation du SAM conformément aux consignes du site",
	  "SAM positionné et accessible en permanence",
	  "Vérification régulière pendant le poste",
	  "Arrêt immédiat de l’activité en cas de dysfonctionnement du SAM",
	  "Information immédiate du chef d’équipe et du PCC si nécessaire"] },
      /*10*/
	  { label: "Fin d’intervention et sortie du tunnel", 
	  risques: [
	  "Oubli de matériel",
	  "Fatigue en fin de poste",
	  "Chute lors du repli"],
	  mesures: [
	  "Check final du poste",
	  "Rangement complet du matériel",
	  "Sortie groupée",
	  "Signalement de toute anomalie au chef d’équipe"
	  ] },    ],
  },
  // fin 
];