'use strict'

const teacherId = '10000000-0000-4000-8000-000000000002'
const learners = [
  '10000000-0000-4000-8000-000000000003',
  '10000000-0000-4000-8000-000000000004',
  '10000000-0000-4000-8000-000000000005',
  '10000000-0000-4000-8000-000000000006',
  '10000000-0000-4000-8000-000000000007',
  '10000000-0000-4000-8000-000000000008',
]

const courses = [
  {
    id: 'c0000000-0000-4000-8000-000000000006',
    title: 'Concevoir des interfaces avec React',
    description: 'Créer des interfaces réactives avec des composants et des hooks.',
    photo: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80',
    category: 'dev',
    modules: [
      {
        id: 'a0000000-0000-4000-8000-000000000016',
        title: 'Composants et propriétés',
        description: 'Structurer une interface avec des composants réutilisables.',
        lessons: [
          [
            'b0000000-0000-4000-8000-000000000046',
            'Créer son premier composant',
            `Objectif : découper une interface en éléments réutilisables.

Un composant React est une fonction qui retourne une description de l’interface. Son nom commence par une majuscule et son JSX doit retourner un seul élément racine. Un composant peut être placé dans un fichier dédié puis importé là où il est utilisé.

Exemple : function Badge() { return <span className="badge">Nouveau</span>; }. La page peut ensuite afficher <Badge /> sans recopier son balisage.

Un composant doit idéalement avoir une responsabilité compréhensible et une interface courte. Si son JSX mélange navigation, calcul métier et plusieurs blocs sans lien, découpez-le en sous-composants nommés. Le rendu peut aussi dépendre de données : map permet de créer une liste d’éléments, à condition de donner une key stable à chaque élément. Évitez les clés basées sur l’index lorsque la liste peut être réordonnée, car React pourrait associer l’état au mauvais élément.

Pour construire une carte réutilisable, commencez par dessiner les éléments communs de deux cartes, puis isolez seulement cette structure partagée. Une clé de liste doit provenir d’un identifiant stable renvoyé par les données, pas d’une valeur aléatoire créée au rendu. Cela permet à React de conserver correctement l’état des champs lorsque l’ordre des éléments change. Vérifiez aussi l’affichage lorsqu’une liste est vide et lorsque son titre est très long.

À pratiquer : créez un composant CarteCours avec un titre et une courte description, puis utilisez-le deux fois dans une page.`,
          ],
          [
            'b0000000-0000-4000-8000-000000000047',
            'Transmettre des propriétés',
            `Objectif : personnaliser un composant sans dupliquer sa structure.

Les propriétés (props) sont les données reçues par un composant parent. Elles sont en lecture seule : pour changer une donnée, le parent doit fournir une nouvelle valeur. Donnez des noms explicites aux props et définissez leur type lorsque TypeScript est utilisé.

Exemple : function Badge({ texte }: { texte: string }) { return <span>{texte}</span>; }. <Badge texte="Débutant" /> et <Badge texte="Avancé" /> réutilisent le même composant.

Les props rendent les dépendances visibles : un composant qui reçoit son titre, son image et une action de clic est plus facile à réutiliser qu’un composant qui lit des valeurs globales cachées. Donnez une valeur par défaut aux props optionnelles si le composant peut fonctionner sans elles, et évitez d’ajouter des props qui ne servent qu’à transmettre une information sur plusieurs niveaux sans raison. Pour les callbacks, nommez la prop selon l’événement attendu, par exemple onSelect.

Une interface TypeScript peut marquer une propriété comme optionnelle, mais le rendu doit alors traiter le cas où elle est absente. Ne confondez pas une prop optionnelle avec une chaîne vide : ces deux situations peuvent avoir un sens différent. Pour les fonctions de rappel, définissez les paramètres et le type de retour afin que le composant parent sache précisément quel événement il recevra.

À pratiquer : ajoutez une prop image optionnelle à CarteCours et affichez une image seulement lorsqu’elle est fournie.`,
          ],
        ],
      },
      {
        id: 'a0000000-0000-4000-8000-000000000017',
        title: 'État et interactions',
        description: 'Gérer les interactions et les mises à jour de l’interface.',
        lessons: [
          [
            'b0000000-0000-4000-8000-000000000048',
            'Gérer un état local',
            `Objectif : mémoriser une valeur qui évolue pendant l’utilisation de l’interface.

useState fournit une valeur et une fonction de mise à jour. Appeler cette fonction planifie un nouveau rendu. Pour calculer la prochaine valeur à partir de l’ancienne, privilégiez la forme fonctionnelle afin d’éviter les mises à jour obsolètes.

Exemple : const [compteur, setCompteur] = useState(0); puis setCompteur((valeur) => valeur + 1). Ne modifiez pas directement un objet ou un tableau stocké dans l’état ; créez une nouvelle référence.

L’état doit représenter une information nécessaire au rendu, et non une valeur que l’on peut recalculer simplement à partir d’autres données. Si deux valeurs doivent toujours changer ensemble, regroupez-les ou calculez-en une à partir de l’autre. Une mise à jour d’objet peut se faire avec setProfil((ancien) => ({ ...ancien, nom: nouveauNom })) afin de conserver les propriétés non modifiées. Les mises à jour d’état sont asynchrones du point de vue du rendu : lisez la valeur mise à jour au rendu suivant.

Lorsque plusieurs mises à jour dépendent l’une de l’autre, utilisez la forme fonctionnelle de setState pour qu’elles s’appliquent à la valeur la plus récente. Si un état contient une liste, créez un nouveau tableau avec map, filter ou spread plutôt que d’appeler push sur le tableau existant. Un état local doit rester proche du composant qui en a besoin ; remontez-le au parent uniquement lorsque plusieurs composants doivent réellement le partager.

À pratiquer : réalisez un bouton qui augmente un compteur et un second qui le remet à zéro.`,
          ],
          [
            'b0000000-0000-4000-8000-000000000049',
            'Réagir aux événements',
            `Objectif : relier une action de l’utilisateur à une mise à jour de l’interface.

React reçoit les événements avec des propriétés comme onClick et onChange. Passez une fonction au gestionnaire : onClick={enregistrer}, et non le résultat de son appel. Pour les formulaires, preventDefault empêche le rechargement de page lorsqu’on traite les données côté client.

Exemple : <button onClick={() => setOuvert(true)}>Afficher</button> modifie l’état au clic ; l’interface se met ensuite à jour selon cet état.

Un gestionnaire peut recevoir un événement et en lire la cible, mais les formulaires gagnent à traiter explicitement submit plutôt qu’à mettre toute la logique sur le bouton. Désactivez une action pendant un envoi pour éviter les doubles soumissions et donnez un retour visible à l’utilisateur. Pour un élément qui réalise une action, utilisez un bouton natif : il apporte clavier, focus et comportement attendu sans code supplémentaire.

Pour un champ contrôlé, la valeur affichée vient de l’état React et onChange met cet état à jour à chaque saisie. Pour les formulaires, validez les valeurs avant l’envoi et gardez une réponse d’erreur proche du champ concerné. N’utilisez pas un gestionnaire de clic sur un élément non interactif pour simuler un bouton : cela rend l’action difficile à utiliser au clavier et avec les technologies d’assistance.

À pratiquer : construisez un formulaire avec un champ contrôlé et affichez sous le champ la valeur saisie.`,
          ],
        ],
      },
    ],
    learnerIds: [learners[0], learners[1], learners[2]],
  },
  {
    id: 'c0000000-0000-4000-8000-000000000007',
    title: 'Déployer une application Node.js',
    description: 'Préparer, configurer et déployer une API Node.js.',
    photo: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80',
    category: 'dev',
    modules: [
      {
        id: 'a0000000-0000-4000-8000-000000000018',
        title: 'Préparer la production',
        description: 'Configurer une application pour un environnement de production.',
        lessons: [
          [
            'b0000000-0000-4000-8000-000000000050',
            'Gérer la configuration',
            `Objectif : séparer les paramètres de l’environnement du code source.

Une application peut nécessiter un port, une URL de base de données ou une clé de service. Lisez ces valeurs depuis l’environnement, validez leur présence au démarrage et documentez leur nom dans un fichier d’exemple. Ne versionnez jamais de secret réel.

Exemple : const port = Number(process.env.PORT ?? 3000); puis vérifiez que le résultat est un nombre valide avant d’ouvrir le serveur.

La configuration doit être lue à un endroit central plutôt qu’éparpillée dans les contrôleurs. Validez le format des nombres, des URLs et des valeurs autorisées dès le démarrage : une erreur claire à ce moment-là est préférable à une panne au milieu d’une requête. Le fichier .env.example indique les variables attendues avec des valeurs fictives, tandis que le vrai .env reste ignoré par Git. Ne placez pas de clé privée ou de mot de passe dans le dépôt.

Si une valeur est requise uniquement dans un environnement, exprimez cette règle dans la validation plutôt que de fournir silencieusement une valeur par défaut dangereuse. Masquez les valeurs sensibles lors du diagnostic de configuration. Faites échouer le démarrage avec le nom de la variable absente, sans afficher sa valeur, et vérifiez les permissions du mécanisme qui fournit les secrets.

À pratiquer : créez une configuration qui exige DATABASE_URL en production et fournit une valeur locale uniquement en développement.`,
          ],
          [
            'b0000000-0000-4000-8000-000000000051',
            'Préparer les scripts de lancement',
            `Objectif : rendre les étapes de développement, de test et de lancement reproductibles.

Les scripts npm centralisent les commandes du projet. Distinguez le lancement de développement, qui peut surveiller les fichiers, du démarrage de production, qui exécute la version compilée. Vérifiez également les commandes de build et de test avant le déploiement.

Exemple : un script build compile TypeScript, puis start exécute le point d’entrée généré dans dist. Le processus de production doit échouer clairement si la compilation ou la configuration est invalide.

Un fichier de verrouillage garantit que l’installation récupère des versions compatibles ; utilisez la commande d’installation prévue pour le déploiement afin de le respecter. Le script de test doit pouvoir s’exécuter sans interaction humaine, et le build doit retourner un code d’échec si une erreur de type ou de compilation survient. Documentez les commandes dans le README pour que l’équipe et l’intégration continue suivent les mêmes étapes.

La chaîne de production peut exécuter lint, tests, compilation puis création de l’image ou de l’archive. Chaque étape doit avoir un résultat explicite : une commande qui masque une erreur par un « succès » ne protège pas la livraison. Gardez les commandes cohérentes entre poste local et intégration continue, et séparez les scripts de migration des scripts de démarrage pour éviter qu’un déploiement applique des changements inattendus.

À pratiquer : ajoutez ou vérifiez des scripts build, start et test, puis exécutez-les dans cet ordre sur une copie de travail.`,
          ],
        ],
      },
      {
        id: 'a0000000-0000-4000-8000-000000000019',
        title: 'Déployer et observer',
        description: 'Mettre en ligne le service et surveiller son fonctionnement.',
        lessons: [
          [
            'b0000000-0000-4000-8000-000000000052',
            'Déployer le service',
            `Objectif : publier une version reproductible et vérifiable de l’API.

Le déploiement suit généralement ces étapes : récupérer le code, installer les dépendances verrouillées, compiler, appliquer les migrations prévues et démarrer le service. Conservez une procédure de retour à la version précédente et séparez les secrets de la configuration versionnée.

Après le démarrage, vérifiez un endpoint de santé et contrôlez que l’application rejoint ses dépendances. Une réponse de santé ne doit pas exposer de détails internes.

Préparez les migrations avant la mise en ligne et assurez-vous qu’elles sont compatibles avec la version déployée pendant la transition. Une stratégie sûre consiste à ajouter d’abord les nouvelles colonnes de façon compatible, déployer le code qui les utilise, puis supprimer les anciens champs lors d’une livraison ultérieure. Surveillez aussi la disponibilité, le taux d’erreur et le temps de réponse après le déploiement.

Avant une livraison, vérifiez que la version compilée démarre avec la configuration cible et que les dépendances externes répondent. Après publication, comparez les indicateurs avec leur niveau habituel et définissez un critère clair de retour arrière. Une migration qui supprime ou transforme des données doit être planifiée et sauvegardée ; ne la lancez pas sans savoir comment restaurer un état cohérent.

À pratiquer : rédigez une checklist de déploiement avec les validations à effectuer avant et après la mise en ligne.`,
          ],
          [
            'b0000000-0000-4000-8000-000000000053',
            'Lire les journaux applicatifs',
            `Objectif : diagnostiquer un incident sans exposer de données sensibles.

Un journal utile comporte un horodatage, un niveau, un message et, si possible, un identifiant de requête. Utilisez info pour les événements attendus, warn pour une situation à surveiller et error pour un échec. N’écrivez jamais de mot de passe, jeton ou donnée personnelle inutile.

Exemple : associer le même requestId au début d’une requête et à son erreur permet de retrouver son parcours dans les journaux.

Un journal structuré en JSON facilite les recherches et les agrégations. Ajoutez le contexte minimal utile : route, durée, statut et identifiant de requête. Une erreur doit inclure son type et son contexte technique côté serveur, mais pas des secrets, des jetons ou le contenu complet d’un formulaire. Réglez le niveau de détail selon l’environnement afin d’éviter des journaux trop bruyants en production.

Associez un identifiant de corrélation à la requête entrante et transmettez-le aux appels internes utiles. Cela permet de suivre une opération entre plusieurs composants sans journaliser toute la charge utile. Choisissez des niveaux et des noms de champs stables pour que les outils puissent filtrer les événements. Vérifiez enfin la politique de rétention afin de ne pas conserver indéfiniment des informations personnelles.

À pratiquer : ajoutez un journal structuré pour une erreur de validation et vérifiez que son contenu reste exploitable sans inclure le corps complet de la requête.`,
          ],
        ],
      },
    ],
    learnerIds: [learners[1], learners[2], learners[3]],
  },
  {
    id: 'c0000000-0000-4000-8000-000000000008',
    title: 'Protéger une API REST',
    description: 'Appliquer les bonnes pratiques de validation et de contrôle d’accès.',
    photo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    category: 'others',
    modules: [
      {
        id: 'a0000000-0000-4000-8000-000000000020',
        title: 'Valider les requêtes',
        description: 'Contrôler les entrées et uniformiser les erreurs.',
        lessons: [
          [
            'b0000000-0000-4000-8000-000000000054',
            'Valider les données reçues',
            `Objectif : définir une frontière de confiance entre le client et l’API.

Ne supposez jamais que les données du navigateur sont valides. Vérifiez les paramètres de route, les filtres de requête et le corps JSON avec un schéma explicite. Contrôlez les types, formats, limites de taille et champs autorisés avant d’appeler le service.

Exemple : une création de cours peut exiger un titre non vide de longueur maximale définie et une catégorie appartenant à la liste prévue.

Validez aussi les propriétés inconnues lorsque le contrat de l’API ne doit accepter qu’une liste précise de champs. Pour une recherche, imposez une taille maximale aux chaînes et un nombre maximal de résultats. Normalisez prudemment les données, par exemple en retirant les espaces autour d’un e-mail, mais ne transformez pas une valeur d’une manière qui en change le sens. La validation ne remplace pas les autorisations : une requête valide peut quand même être interdite.

Une validation doit couvrir les chemins imbriqués et les valeurs nulles, pas seulement vérifier que l’objet reçu existe. Définissez les limites avec le besoin produit : longueur d’un texte, nombre d’éléments d’une liste et plages numériques. Réutilisez un schéma commun quand deux opérations partagent le même contrat, tout en gardant séparés les champs autorisés à la création et à la mise à jour.

À pratiquer : écrivez un schéma pour une requête de création d’article et testez une valeur conforme, un champ manquant et un champ de type incorrect.`,
          ],
          [
            'b0000000-0000-4000-8000-000000000055',
            'Traiter les erreurs de validation',
            `Objectif : retourner une erreur compréhensible sans révéler l’implémentation.

Une entrée invalide doit produire un statut 400 avec un format stable, par exemple un message général accompagné des champs à corriger. Ne renvoyez ni stack trace ni requête SQL au client. Les journaux internes peuvent conserver un contexte utile sans inclure de secret.

Exemple : { message: "Données invalides", details: [{ field: "title", message: "Le titre est requis" }] } aide le formulaire à afficher une erreur précise.

Conservez un format uniforme entre les endpoints pour que le frontend puisse présenter les erreurs sans connaître l’implémentation de chaque route. Les messages destinés à l’utilisateur doivent être directs et ne pas contenir de noms de tables, de chemins internes ou de traces d’exécution. Pour les erreurs inattendues, retournez une réponse générique et consignez un identifiant permettant à l’équipe de retrouver l’incident dans les journaux.

Le client peut alors afficher une erreur globale ou la rattacher à un champ grâce à son nom. Veillez à ne renvoyer que les erreurs pertinentes pour la requête en cours et à ne pas inclure les valeurs saisies dans le message public. Si plusieurs champs sont invalides, retournez une liste stable de détails plutôt qu’un seul message difficile à exploiter.

À pratiquer : choisissez une convention unique d’erreur pour l’API et vérifiez qu’une erreur de validation ne crée aucune ligne en base.`,
          ],
        ],
      },
      {
        id: 'a0000000-0000-4000-8000-000000000021',
        title: 'Gérer les accès',
        description: 'Protéger les routes avec authentification et rôles.',
        lessons: [
          [
            'b0000000-0000-4000-8000-000000000056',
            'Authentifier une requête',
            `Objectif : vérifier l’identité du demandeur avant d’accéder à une ressource privée.

Une authentification valide un justificatif, par exemple un jeton signé transmis dans l’en-tête Authorization. Vérifiez sa signature, son expiration et les attributs nécessaires côté serveur. Un jeton manquant ou invalide doit entraîner une réponse 401 ; ne faites pas confiance à une identité envoyée librement dans le corps.

Après validation du jeton, attachez au contexte de requête seulement l’identité et les informations nécessaires aux vérifications suivantes. Appliquez une durée d’expiration raisonnable et protégez le stockage des jetons côté client. Les endpoints sensibles ne doivent pas être accessibles parce qu’un bouton est caché dans l’interface : chaque appel doit être contrôlé côté serveur.

Un jeton expiré doit être refusé même si l’interface affiche encore une session. Si l’application utilise un mécanisme de renouvellement, protégez-le également contre la réutilisation et invalidez les sessions lors d’une déconnexion selon la politique du produit. Ne placez jamais un jeton dans une URL, car celle-ci peut être conservée dans l’historique, les journaux ou les en-têtes de provenance.

À pratiquer : protégez une route privée avec le middleware d’authentification du projet et testez les cas sans jeton, avec jeton invalide et avec session valide.`,
          ],
          [
            'b0000000-0000-4000-8000-000000000057',
            'Autoriser selon le rôle',
            `Objectif : limiter chaque action aux utilisateurs qui en ont le droit.

L’authentification répond à « qui êtes-vous ? » ; l’autorisation répond à « avez-vous le droit de faire cela ? ». Vérifiez à la fois le rôle et la propriété de la ressource : un professeur ne doit pas modifier le cours d’un autre professeur simplement parce qu’il possède le rôle teacher.

Exemple : un apprenant peut lire et mettre à jour sa propre progression ; un professeur peut gérer le contenu de ses cours.

Vérifiez l’autorisation pour chaque ressource et chaque opération, y compris les lectures : les données privées ne doivent pas être exposées par une route simplement parce qu’elle ne modifie rien. Écrivez les contrôles de propriété au niveau du service ou du middleware adapté, où ils ne peuvent pas être contournés par une autre page. Les rôles doivent venir de la session vérifiée, jamais d’un champ modifiable par le navigateur.

Appliquez le principe du moindre privilège : un utilisateur reçoit uniquement les capacités nécessaires à son travail. Une action interdite doit échouer sans modifier partiellement les données. Les tests doivent couvrir les combinaisons rôle, propriétaire et ressource inexistante, car une vérification qui ne contrôle qu’un seul de ces éléments peut révéler les données d’un autre compte.

À pratiquer : écrivez des tests pour un propriétaire autorisé, un utilisateur du même rôle mais non propriétaire, et un utilisateur sans le rôle requis.`,
          ],
        ],
      },
    ],
    learnerIds: [learners[3], learners[4], learners[5]],
  },
]

module.exports = {
  async up(queryInterface) {
    const now = new Date()
    const courseRows = courses.map(({ modules, learnerIds, ...course }) => ({
      ...course,
      teacher_id: teacherId,
      status: 'PUBLISHED',
      created_at: now,
      updated_at: now,
      delete_at: null,
    }))
    const moduleRows = courses.flatMap((course) =>
      course.modules.map(({ lessons, ...module }, index) => ({
        ...module,
        course_id: course.id,
        position: index + 1,
        created_at: now,
        updated_at: now,
        delete_at: null,
      })),
    )
    const lessonRows = courses.flatMap((course) =>
      course.modules.flatMap((module) =>
        module.lessons.map(([id, title, content], index) => ({
          id,
          module_id: module.id,
          title,
          content,
          position: index + 1,
          created_at: now,
          updated_at: now,
          deleted_at: null,
        })),
      ),
    )
    const enrollmentRows = courses.flatMap((course, courseIndex) =>
      course.learnerIds.map((learnerId, learnerIndex) => ({
        id: `e0000000-0000-4000-8000-${String(courseIndex * 3 + learnerIndex + 10).padStart(12, '0')}`,
        course_id: course.id,
        learner_id: learnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      })),
    )
    let progressIndex = 30
    const progressRows = courses.flatMap((course, courseIndex) =>
      course.learnerIds.flatMap((_, learnerIndex) => {
        const enrollmentId = `e0000000-0000-4000-8000-${String(courseIndex * 3 + learnerIndex + 10).padStart(12, '0')}`
        const lessonIds = course.modules.flatMap((module) =>
          module.lessons.map(([id]) => id),
        )
        return lessonIds.slice(0, 2).map((lessonId, lessonIndex) => {
          const completed = lessonIndex === 0 && learnerIndex % 2 === 0
          const row = {
            id: `e2000000-0000-4000-8000-${String(progressIndex++).padStart(12, '0')}`,
            enrollment_id: enrollmentId,
            lesson_id: lessonId,
            completed,
            completed_at: completed ? now : null,
            created_at: now,
            updated_at: now,
          }
          return row
        })
      }),
    )

    await queryInterface.bulkInsert('courses', courseRows)
    await queryInterface.bulkInsert('modules', moduleRows)
    await queryInterface.bulkInsert('lessons', lessonRows)
    await queryInterface.bulkInsert('enrollments', enrollmentRows)
    await queryInterface.bulkInsert('lesson_progress', progressRows)
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('lesson_progress', {
      id: Array.from({ length: 18 }, (_, index) =>
        `e2000000-0000-4000-8000-${String(index + 30).padStart(12, '0')}`,
      ),
    })
    await queryInterface.bulkDelete('enrollments', {
      id: Array.from({ length: 9 }, (_, index) =>
        `e0000000-0000-4000-8000-${String(index + 10).padStart(12, '0')}`,
      ),
    })
    await queryInterface.bulkDelete('lessons', {
      id: courses.flatMap((course) =>
        course.modules.flatMap((module) => module.lessons.map(([id]) => id)),
      ),
    })
    await queryInterface.bulkDelete('modules', {
      id: courses.flatMap((course) => course.modules.map(({ id }) => id)),
    })
    await queryInterface.bulkDelete('courses', {
      id: courses.map(({ id }) => id),
    })
  },
}
