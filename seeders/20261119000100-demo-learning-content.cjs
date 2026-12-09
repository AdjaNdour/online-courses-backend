'use strict'

const bcrypt = require('bcryptjs')

const firstCourseId = 'c0000000-0000-4000-8000-000000000001'
const secondCourseId = 'c0000000-0000-4000-8000-000000000002'
const thirdCourseId = 'c0000000-0000-4000-8000-000000000003'
const fourthCourseId = 'c0000000-0000-4000-8000-000000000004'
const fifthCourseId = 'c0000000-0000-4000-8000-000000000005'
const teacherId = '10000000-0000-4000-8000-000000000002'
const firstLearnerId = '10000000-0000-4000-8000-000000000003'
const secondLearnerId = '10000000-0000-4000-8000-000000000004'
const thirdLearnerId = '10000000-0000-4000-8000-000000000005'
const fourthLearnerId = '10000000-0000-4000-8000-000000000006'
const fifthLearnerId = '10000000-0000-4000-8000-000000000007'
const sixthLearnerId = '10000000-0000-4000-8000-000000000008'

module.exports = {
  async up(queryInterface) {
    const now = new Date()
    const passwordHash = await bcrypt.hash('Password123!', 12)

    await queryInterface.bulkInsert('users', [
      {
        id: secondLearnerId,
        name: 'Apprenante Démo 2',
        email: 'learner2@cours-alygne.test',
        password_hash: passwordHash,
        role: 'learner',
        is_active: true,
        email_verified_at: now,
        auth_version: 1,
        failed_login_attempts: 0,
        locked_until: null,
        last_login_at: null,
        password_changed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: thirdLearnerId,
        name: 'Apprenant Démo 3',
        email: 'learner3@cours-alygne.test',
        password_hash: passwordHash,
        role: 'learner',
        is_active: true,
        email_verified_at: now,
        auth_version: 1,
        failed_login_attempts: 0,
        locked_until: null,
        last_login_at: null,
        password_changed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: fourthLearnerId,
        name: 'Apprenante Démo 4',
        email: 'learner4@cours-alygne.test',
        password_hash: passwordHash,
        role: 'learner',
        is_active: true,
        email_verified_at: now,
        auth_version: 1,
        failed_login_attempts: 0,
        locked_until: null,
        last_login_at: null,
        password_changed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: fifthLearnerId,
        name: 'Apprenant Démo 5',
        email: 'learner5@cours-alygne.test',
        password_hash: passwordHash,
        role: 'learner',
        is_active: true,
        email_verified_at: now,
        auth_version: 1,
        failed_login_attempts: 0,
        locked_until: null,
        last_login_at: null,
        password_changed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: sixthLearnerId,
        name: 'Apprenante Démo 6',
        email: 'learner6@cours-alygne.test',
        password_hash: passwordHash,
        role: 'learner',
        is_active: true,
        email_verified_at: now,
        auth_version: 1,
        failed_login_attempts: 0,
        locked_until: null,
        last_login_at: null,
        password_changed_at: null,
        created_at: now,
        updated_at: now,
      },
    ])

    await queryInterface.bulkInsert('courses', [
      {
        id: fourthCourseId,
        teacher_id: teacherId,
        title: 'Créer des applications web accessibles',
        description: 'Concevoir des interfaces inclusives et accessibles à tous.',
        photo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
        category: 'dev',
        status: 'PUBLISHED',
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: fifthCourseId,
        teacher_id: teacherId,
        title: 'Découvrir les tests automatisés',
        description: 'Tester une application JavaScript avec des tests fiables.',
        photo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        category: 'dev',
        status: 'PUBLISHED',
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
    ])

    await queryInterface.bulkInsert('modules', [
      {
        id: 'a0000000-0000-4000-8000-000000000007',
        course_id: firstCourseId,
        title: 'Structurer le projet',
        description: 'Organiser les fichiers et les responsabilités du projet.',
        position: 3,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000008',
        course_id: secondCourseId,
        title: 'Objets et modules',
        description: 'Structurer le code JavaScript avec des objets et des modules.',
        position: 3,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000009',
        course_id: thirdCourseId,
        title: 'Requêtes et relations',
        description: 'Relier les données et construire des requêtes utiles.',
        position: 3,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000010',
        course_id: fourthCourseId,
        title: 'Principes d’accessibilité',
        description: 'Découvrir les principes fondamentaux de l’accessibilité web.',
        position: 1,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000011',
        course_id: fourthCourseId,
        title: 'Contenus et navigation',
        description: 'Rendre les contenus et la navigation utilisables par tous.',
        position: 2,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000012',
        course_id: fourthCourseId,
        title: 'Vérifier l’accessibilité',
        description: 'Évaluer une interface et corriger les obstacles courants.',
        position: 3,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000013',
        course_id: fifthCourseId,
        title: 'Bases des tests',
        description: 'Comprendre les objectifs et les niveaux de test.',
        position: 1,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000014',
        course_id: fifthCourseId,
        title: 'Tester les fonctions',
        description: 'Écrire des tests unitaires pour les fonctions JavaScript.',
        position: 2,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000015',
        course_id: fifthCourseId,
        title: 'Tester les API',
        description: 'Vérifier les routes et les réponses d’une API.',
        position: 3,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
    ])

    await queryInterface.bulkInsert('lessons', [
      {
        id: 'b0000000-0000-4000-8000-000000000009',
        module_id: 'a0000000-0000-4000-8000-000000000001',
        title: 'Inférer et annoter les types',
        content: `Objectif : annoter le code aux endroits où l’information de type n’est pas évidente.

TypeScript infère souvent le type d’une variable à partir de sa valeur initiale. Une annotation est utile pour les paramètres, les contrats publics et les valeurs déclarées sans initialisation. Évitez les annotations redondantes qui répètent une information déjà claire.

Exemple : const nom = "Awa" est inféré comme string ; pour une fonction, écrivez function saluer(nom: string): string.

L’inférence dépend du contexte. Dans un tableau initialisé avec plusieurs valeurs, TypeScript cherche un type commun ; dans une fonction passée à map, le paramètre peut être inféré depuis le tableau. Une annotation utile exprime l’intention du contrat, par exemple une valeur qui peut être absente avec Produit | undefined. En revanche, typer chaque variable locale à la main alourdit le code sans apporter de sécurité supplémentaire.

Lorsqu’une valeur provient d’un formulaire ou d’un service externe, ne supposez pas que son type annoncé est vrai : les types TypeScript disparaissent à l’exécution. Analysez la donnée avec une validation et traitez l’échec explicitement. Dans un service interne, préférez des types stricts et évitez les conversions non vérifiées comme valeur as Type, qui déplacent le risque sans le résoudre.

À pratiquer : retirez les annotations superflues d’un petit module, puis ajoutez celles qui rendent ses fonctions plus faciles à utiliser.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000010',
        module_id: 'a0000000-0000-4000-8000-000000000002',
        title: 'Gérer les erreurs des routes',
        content: `Objectif : transformer un échec applicatif en réponse HTTP prévisible.

Une route peut échouer parce qu’une ressource n’existe pas, qu’une entrée est invalide ou qu’un service est indisponible. Distinguez ces cas avec des statuts adaptés et un format de réponse commun. Gardez les détails techniques dans les journaux côté serveur.

Exemple : ressource absente → 404 ; données invalides → 400 ; erreur inattendue → 500 avec un message neutre.

Centralisez le format de réponse afin que toutes les routes communiquent de la même façon. Un middleware d’erreur Express reçoit les erreurs remontées par les contrôleurs et les traduit en statut, message public et journal interne. Il faut distinguer les erreurs métier attendues — conflit, absence ou interdiction — des défauts inattendus. Ne retournez jamais une trace d’exécution au client en production.

Une erreur levée dans une fonction asynchrone doit bien atteindre le gestionnaire commun ; vérifiez le mécanisme utilisé par la version d’Express et les wrappers du projet. Évitez les blocs catch qui avalent l’erreur ou retournent une réponse de réussite par défaut. Après avoir défini le format, testez au moins une erreur métier, une validation rejetée et une panne inattendue pour confirmer que chaque route respecte le même contrat.

À pratiquer : ajoutez un gestionnaire central d’erreurs et vérifiez que les erreurs connues et inattendues ne produisent pas le même statut.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000011',
        module_id: 'a0000000-0000-4000-8000-000000000003',
        title: 'Conversions et comparaisons',
        content: `Objectif : éviter les résultats surprenants lors des comparaisons JavaScript.

JavaScript peut convertir implicitement une valeur lors d’une comparaison avec ==. Préférez === et !== pour comparer sans conversion implicite. Number, String et Boolean permettent des conversions explicites, mais vérifiez le résultat : Number("abc") renvoie NaN.

Exemple : "5" === 5 vaut false, tandis que Number("5") === 5 vaut true.

Les chaînes vides, zéro, null, undefined et NaN sont des valeurs falsy, mais elles ne signifient pas la même chose dans une règle métier. Un test if (valeur) peut donc confondre « aucun nombre saisi » et « nombre égal à zéro ». Préférez un contrôle explicite, comme valeur !== undefined, lorsque zéro est une entrée valide. parseInt et parseFloat peuvent aussi accepter un préfixe numérique ; validez le format complet si toute la chaîne doit être un nombre.

Les opérateurs === et !== comparent sans conversion, mais deux objets sont égaux seulement s’ils partagent la même référence, même si leurs propriétés sont identiques. Pour comparer le contenu de structures, choisissez une comparaison adaptée au domaine plutôt qu’une conversion JSON générale qui peut ignorer certaines valeurs. Dans les règles d’accès ou de filtrage, une comparaison stricte réduit les comportements ambigus.

À pratiquer : testez la comparaison de chaînes, nombres, null et valeurs absentes, puis remplacez les conversions implicites par des conversions explicites.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000012',
        module_id: 'a0000000-0000-4000-8000-000000000003',
        title: 'Conditions et boucles',
        content: `Objectif : choisir une structure de contrôle adaptée au problème.

if/else exprime une décision ; switch convient à plusieurs cas discrets. for parcourt une séquence avec un compteur, tandis que for...of parcourt les valeurs d’un tableau. Évitez les boucles infinies et vérifiez que la condition d’arrêt progresse.

Exemple : for (const nom of noms) traite chaque nom sans gérer manuellement un index.

Utilisez break uniquement lorsqu’il est nécessaire de sortir tôt, et continue pour ignorer une itération, mais préférez parfois une méthode de tableau si elle exprime mieux l’intention. Une boucle while est pertinente lorsque le nombre d’itérations dépend d’une condition et n’est pas connu à l’avance ; vérifiez alors que chaque passage modifie une valeur qui permettra de terminer. Les boucles imbriquées peuvent devenir coûteuses lorsque les collections grandissent.

Dans une boucle qui attend une ressource asynchrone, await doit être placé de façon réfléchie : une boucle séquentielle conserve l’ordre mais peut être lente, alors qu’un traitement concurrent peut saturer le service distant. Pour les collections modestes, map puis Promise.all convient parfois ; pour un grand volume, limitez le nombre d’opérations parallèles. La structure de contrôle doit refléter à la fois l’ordre attendu et la capacité du système.

À pratiquer : écrivez une fonction qui parcourt des notes, ignore les valeurs invalides et compte celles qui atteignent la moyenne.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000013',
        module_id: 'a0000000-0000-4000-8000-000000000004',
        title: 'Tableaux et méthodes',
        content: `Objectif : transformer des collections de façon lisible.

map produit un tableau transformé, filter conserve les éléments qui satisfont une condition, et find retourne le premier élément correspondant. reduce rassemble plusieurs valeurs dans un résultat. Ces méthodes ne modifient pas le tableau d’origine.

Exemple : produits.filter((produit) => produit.actif).map((produit) => produit.nom) donne les noms des produits actifs.

Ces méthodes retournent de nouveaux tableaux, mais les objets qu’ils contiennent restent les mêmes références si on les copie sans transformation. Ne modifiez pas un objet partagé depuis un callback : retournez plutôt un nouvel objet avec les champs modifiés. Pour obtenir un seul résultat, reduce doit avoir un accumulateur initial explicite lorsque le tableau peut être vide. Choisissez la méthode selon le résultat souhaité pour rendre la lecture immédiate.

Les transformations peuvent être chaînées, mais une longue série devient difficile à déboguer. Nommez les étapes ou utilisez une variable intermédiaire lorsqu’elle clarifie la règle métier. map conserve le nombre d’éléments, filter le réduit, find s’arrête au premier résultat et some/every répondent à une question booléenne. Choisir la bonne méthode indique au lecteur si l’on construit une collection ou si l’on vérifie une condition.

À pratiquer : à partir d’une liste de cours, produisez la liste des titres publiés puis comptez-les.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000014',
        module_id: 'a0000000-0000-4000-8000-000000000004',
        title: 'Importer et exporter des modules',
        content: `Objectif : séparer le code en fichiers dont les responsabilités sont claires.

Un export nommé permet de partager plusieurs éléments d’un module ; un export par défaut représente généralement sa valeur principale. L’import doit pointer vers le bon chemin et respecter le type d’export. Gardez les dépendances orientées pour éviter les cycles difficiles à comprendre.

Exemple : export function formaterDate(...) s’importe avec import { formaterDate } from "./date.js".

Les exports nommés facilitent le refactoring et permettent d’importer uniquement ce qui est utilisé. Gardez une convention cohérente au sein du projet, et évitez un fichier index qui réexporte trop de modules si cela crée des dépendances circulaires. Un module doit exposer une API volontairement petite : ses détails internes peuvent rester non exportés et être modifiés sans impacter ses consommateurs.

Placez les constantes liées à une fonctionnalité près du module qui les utilise, sauf si elles forment réellement une configuration partagée. Les imports doivent rester explicites pour que les dépendances soient faciles à suivre. Lorsque deux modules s’importent mutuellement, extraire un type ou une fonction commune dans une couche plus basse règle souvent le cycle sans ajouter de dépendance complexe.

À pratiquer : déplacez deux fonctions utilitaires dans un module dédié, exportez-les et utilisez-les dans un autre fichier.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000015',
        module_id: 'a0000000-0000-4000-8000-000000000005',
        title: 'Définir les clés',
        content: `Objectif : identifier les lignes et relier les entités sans ambiguïté.

Une clé primaire est unique et non nulle ; elle peut être un identifiant généré. Une clé étrangère référence une clé primaire dans une autre table. Les contraintes de référence empêchent les relations orphelines et documentent le modèle.

Exemple : modules.course_id référence courses.id ; plusieurs modules peuvent alors appartenir au même cours.

Choisissez une clé stable qui ne dépend pas d’une valeur modifiable comme le nom d’un cours. Une clé étrangère peut être indexée pour accélérer les jointures et les recherches ; elle peut aussi être combinée à une autre colonne dans une contrainte unique. Décidez du comportement en cas de suppression : RESTRICT protège les références, tandis que CASCADE supprime les lignes dépendantes et doit donc correspondre au cycle de vie attendu.

Dans une relation un-à-un, la clé étrangère doit généralement être unique. Dans une relation plusieurs-à-plusieurs, la table de jonction peut imposer une unicité sur la paire de clés. Vérifiez que les types et formats des clés correspondent exactement dans les deux tables. Les choix de clés influencent aussi l’indexation et les migrations : définissez-les avant d’importer des données en production.

À pratiquer : dessinez les tables cours, module et leçon, puis précisez les clés et le comportement souhaité lorsqu’un cours est supprimé.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000016',
        module_id: 'a0000000-0000-4000-8000-000000000005',
        title: 'Contraintes et intégrité',
        content: `Objectif : faire respecter les règles importantes directement par la base de données.

NOT NULL impose une valeur, UNIQUE interdit les doublons, CHECK peut limiter certaines valeurs et les clés étrangères garantissent les références. Les validations de l’application améliorent l’expérience, mais les contraintes SQL protègent aussi contre les écritures concurrentes ou provenant d’autres clients.

Exemple : une contrainte unique sur l’adresse e-mail empêche deux comptes de partager la même adresse.

Une validation dans l’application donne un message utilisateur plus clair, mais seule la contrainte de base protège contre deux requêtes concurrentes qui tentent la même création. Les index uniques doivent donc refléter les règles d’unicité réelles. Prenez aussi en compte NULL : selon le moteur, une contrainte unique peut autoriser plusieurs valeurs NULL. Testez les insertions et mises à jour qui violent chaque contrainte et traduisez les erreurs en réponses applicatives compréhensibles.

Une transaction regroupe plusieurs écritures qui doivent réussir ou échouer ensemble. Elle complète les contraintes : la contrainte garantit la règle même sous concurrence, tandis que la transaction protège la cohérence de l’ensemble des opérations. Dans les migrations, ajoutez des contraintes après avoir contrôlé les données existantes ; sinon, un ancien doublon peut faire échouer la livraison.

À pratiquer : ajoutez une contrainte cohérente au schéma d’inscription et vérifiez le message renvoyé lorsqu’une valeur en conflit est insérée.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000017',
        module_id: 'a0000000-0000-4000-8000-000000000006',
        title: 'Filtrer les résultats',
        content: `Objectif : sélectionner uniquement les enregistrements qui répondent au besoin.

WHERE filtre les lignes ; AND combine des conditions et OR accepte l’une ou l’autre. Utilisez des parenthèses lorsque la priorité entre les conditions n’est pas évidente. Pour une recherche préfixée, LIKE peut être adapté, mais un motif commençant par % peut empêcher l’utilisation d’un index classique.

Exemple : WHERE status = 'PUBLISHED' AND category = 'dev' ne retourne que les cours publiés de développement.

Les valeurs NULL demandent IS NULL ou IS NOT NULL ; une comparaison comme column = NULL ne donne pas le résultat attendu. Les parenthèses rendent la priorité claire lorsque AND et OR sont combinés. Pour une recherche insensible à la casse, utilisez la collation ou la fonction correspondant au moteur de base, en tenant compte de son impact sur les index.

Les paramètres des requêtes doivent être transmis séparément du texte SQL afin d’éviter l’injection et de gérer correctement les caractères particuliers. Pour les filtres facultatifs, construisez une condition seulement lorsque le filtre est présent, sans accepter du SQL arbitraire depuis le client. Si la recherche porte sur plusieurs champs, contrôlez son coût et ajoutez une limite de résultats.

À pratiquer : écrivez un filtre qui sélectionne les cours publiés créés après une date donnée, puis vérifiez les cas limites.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000018',
        module_id: 'a0000000-0000-4000-8000-000000000006',
        title: 'Trier et paginer les résultats',
        content: `Objectif : rendre les résultats ordonnés et parcourables.

ORDER BY définit un ordre explicite ; sans lui, l’ordre des lignes n’est pas garanti. LIMIT limite le nombre de résultats et OFFSET permet une pagination par décalage. Pour de grands volumes, une pagination par curseur est souvent plus stable et efficace.

Exemple : ORDER BY created_at DESC, id DESC LIMIT 20 affiche une page récente avec un second critère déterministe.

OFFSET devient coûteux lorsqu’il faut ignorer un très grand nombre de lignes et peut produire des doublons si les données changent entre deux pages. Une pagination par curseur conserve la dernière valeur triée et demande les résultats suivants à partir de celle-ci. Le tri doit être total et stable : ajoutez un identifiant unique comme dernier critère pour départager les dates identiques. Limitez aussi la taille maximale demandée par le client.

La réponse d’une API paginée devrait indiquer les métadonnées nécessaires au client, comme le nombre de résultats et la page suivante, sans recalculer une pagination différente à chaque écran. Définissez un maximum de résultats par page pour protéger la base contre une requête qui demanderait trop de lignes. Testez le cas d’une dernière page partielle et celui d’une collection vide.

À pratiquer : construisez la deuxième page d’une liste de cours et vérifiez qu’aucune ligne ne se répète entre les pages lorsque plusieurs dates sont identiques.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000019',
        module_id: 'a0000000-0000-4000-8000-000000000007',
        title: 'Découper les responsabilités',
        content: `Objectif : organiser une application pour que chaque partie ait une responsabilité identifiable.

La configuration rassemble les paramètres d’exécution, les routes décrivent les endpoints, les contrôleurs traduisent HTTP et les services portent les règles métier. Cette séparation facilite les tests et empêche les contrôleurs de devenir des blocs monolithiques.

Exemple : un contrôleur de création de cours valide la requête puis appelle CourseService ; le service applique les règles et utilise le dépôt de données.

Cette séparation n’impose pas de multiplier les fichiers sans raison : adaptez le nombre de couches à la taille du domaine. Une route doit rester lisible, le contrôleur ne doit pas embarquer de règle métier complexe, et le service ne devrait pas dépendre directement d’objets Express. Définissez des contrats clairs entre les couches pour pouvoir tester les règles métier sans créer une requête HTTP réelle.

Lorsqu’une fonctionnalité traverse plusieurs couches, transmettez des données explicites plutôt que de faire lire à chaque couche un état global caché. Le dépôt traduit le besoin de persistance en requête de base et retourne des résultats, sans choisir le code HTTP. Si l’application est petite, vous pouvez commencer avec moins de couches puis extraire les responsabilités quand une règle ou un test le justifie.

À pratiquer : prenez une route qui réalise plusieurs tâches et répartissez-la en contrôleur et service sans changer son comportement.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000020',
        module_id: 'a0000000-0000-4000-8000-000000000007',
        title: 'Configurer les environnements',
        content: `Objectif : faire varier les paramètres sans modifier le code entre les environnements.

Les URLs de services, ports et identifiants doivent être lus depuis l’environnement. Gardez un fichier d’exemple sans secret et validez les valeurs au démarrage. Les tests doivent pouvoir fournir une configuration isolée, sans dépendre d’un service de production.

Exemple : DATABASE_URL est obligatoire en production, tandis qu’une base de test dédiée est utilisée pendant les tests.

Ne confondez pas configuration et secret : un port ou un mode d’exécution peut être documenté, mais un mot de passe doit rester dans un gestionnaire de secrets ou un environnement protégé. Utilisez des valeurs différentes pour développement, test et production. Au démarrage, validez aussi les valeurs autorisées, par exemple un port entre 1 et 65535, afin d’éviter des erreurs qui n’apparaîtraient qu’à la première requête.

Pensez aux valeurs de configuration comme à une entrée externe : elles peuvent manquer, être mal formées ou contenir une valeur inattendue. Centralisez leur lecture dans un module typé et exportez une configuration déjà validée. N’écrivez pas la configuration complète dans les journaux si elle contient des informations d’accès ; journalisez uniquement les paramètres non sensibles nécessaires au diagnostic.

À pratiquer : listez les variables requises par l’application et faites échouer clairement le démarrage lorsqu’une valeur obligatoire manque.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000021',
        module_id: 'a0000000-0000-4000-8000-000000000007',
        title: 'Préparer le lancement',
        content: `Objectif : démarrer le service de façon prévisible et détecter tôt les erreurs de configuration.

Avant d’accepter des requêtes, vérifiez les variables obligatoires, établissez la connexion aux dépendances critiques et exposez un contrôle de santé. En production, exécutez le code compilé et gérez proprement l’arrêt pour terminer les requêtes en cours.

Exemple : le processus affiche un message de démarrage avec le port et l’environnement, mais ne journalise jamais les secrets de connexion.

Un endpoint de santé peut distinguer la disponibilité du processus et sa capacité à servir les requêtes. Le contrôle de disponibilité vérifie les dépendances nécessaires, mais doit rester rapide et ne pas lancer de traitements coûteux à chaque appel. À l’arrêt, interceptez le signal du système, arrêtez d’accepter de nouvelles requêtes, terminez les opérations actives et fermez les connexions avant l’expiration du délai prévu.

Une application peut démarrer puis échouer au premier accès à une ressource ; testez donc une requête réelle au-delà du simple message « serveur lancé ». Définissez une durée maximale pour les connexions aux services et une réponse claire en cas de panne. Lors de l’arrêt, assurez-vous que les nouvelles requêtes reçoivent une réponse contrôlée et que le processus finit par s’arrêter même si une dépendance ne répond plus.

À pratiquer : documentez les étapes de démarrage local et testez le comportement lorsque la base de données est indisponible.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000022',
        module_id: 'a0000000-0000-4000-8000-000000000008',
        title: 'Créer des objets',
        content: `Objectif : regrouper des données qui décrivent une même entité.

Un objet associe des propriétés à des valeurs et peut contenir des méthodes. Utilisez des objets pour rendre les paramètres nommés plus clairs plutôt qu’une longue liste d’arguments positionnels. Préférez un type ou une interface pour documenter sa forme dans un projet TypeScript.

Exemple : const cours = { titre: "SQL", publie: true } rend les deux propriétés accessibles par cours.titre et cours.publie.

Les objets sont mutables par défaut : une fonction qui reçoit un objet peut modifier ses propriétés et surprendre son appelant. Lorsque la mutation n’est pas voulue, construisez une copie avec spread, par exemple { ...cours, publie: false }. Pour des objets profondément imbriqués, une copie superficielle ne copie pas les sous-objets ; mettez à jour explicitement le chemin concerné ou utilisez une stratégie d’immutabilité adaptée.

Les propriétés peuvent contenir des fonctions, mais gardez les données sérialisables séparées lorsque l’objet doit être envoyé en JSON ou stocké. Les références aux objets sont partagées : deux variables peuvent pointer vers la même structure, et une mutation sera alors visible depuis les deux. Comprendre cette différence entre valeur primitive et référence évite de nombreux effets de bord difficiles à diagnostiquer.

À pratiquer : créez un objet représentant une tâche avec un titre, un état et une fonction qui indique si elle est terminée.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000023',
        module_id: 'a0000000-0000-4000-8000-000000000008',
        title: 'Déstructurer les données',
        content: `Objectif : récupérer des valeurs sans répéter les accès à une structure.

La déstructuration extrait des propriétés d’un objet ou des éléments d’un tableau. Elle peut renommer une variable et fournir une valeur par défaut. Une valeur par défaut s’applique seulement lorsque la valeur est undefined, pas lorsqu’elle vaut null.

Exemple : const { titre, publie = false } = cours ; lit le titre et fournit false si publie n’existe pas.

La déstructuration imbriquée peut devenir difficile à lire ; extrayez les étapes lorsque les objets sont profonds ou optionnels. Une valeur par défaut peut aussi être fournie pour un paramètre de fonction. Pour les tableaux, l’ordre compte : const [premier, second] = valeurs récupère les deux premières positions. Utilisez ces formes lorsque la source est connue, et conservez un accès explicite si cela améliore la compréhension.

Les propriétés rest permettent de séparer quelques champs du reste d’un objet, par exemple const { motDePasse, ...profilPublic } = utilisateur. Vérifiez toutefois que les champs retirés correspondent bien à tous les éléments sensibles, car une propriété ajoutée plus tard pourrait être copiée par erreur. Pour produire une réponse publique, construisez un objet explicite avec les champs autorisés plutôt que de supprimer uniquement le secret connu.

À pratiquer : extrayez les champs d’un objet utilisateur et renommez email en adresse, puis gérez un champ optionnel.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000024',
        module_id: 'a0000000-0000-4000-8000-000000000008',
        title: 'Réutiliser le code',
        content: `Objectif : partager des fonctions sans copier leur implémentation.

Placez le code réutilisable dans un module avec une interface simple. Un module doit dépendre des abstractions dont il a besoin et éviter d’importer des détails d’affichage ou d’environnement sans nécessité. Les imports circulaires sont un signe qu’il faut revoir les responsabilités.

Exemple : un module de formatage peut exporter formaterPrix et être utilisé dans plusieurs écrans sans connaître React.

La réutilisation ne signifie pas que chaque morceau doit devenir un utilitaire général. Extraire une fonction est utile quand elle a un nom clair, une responsabilité stable et plusieurs usages, ou quand cela simplifie un test. Évitez les abstractions prématurées qui multiplient les options sans besoin concret. Si deux fonctions paraissent similaires mais portent des règles métier différentes, gardez-les distinctes jusqu’à ce qu’un contrat commun soit évident.

Lorsqu’un module est réutilisé, documentez ses entrées, sa sortie et ses erreurs possibles. Les petites fonctions pures sont faciles à tester et peuvent être réutilisées sans partager d’état. Pour un code qui appelle une base ou une API, rendez la dépendance visible et permettez au test de fournir une implémentation contrôlée.

À pratiquer : identifiez une logique dupliquée, extrayez-la dans un fichier utilitaire et écrivez un test qui décrit son résultat attendu.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000025',
        module_id: 'a0000000-0000-4000-8000-000000000009',
        title: 'Relier plusieurs tables',
        content: `Objectif : modéliser les associations et préserver leur intégrité.

Une relation un-à-plusieurs place une clé étrangère dans la table enfant ; une relation plusieurs-à-plusieurs utilise une table de jonction. Choisissez des règles de suppression en cohérence avec le cycle de vie des données : cascade seulement si la suppression des enfants est réellement souhaitée.

Exemple : cours et apprenants peuvent être reliés par inscriptions, qui contient les deux clés étrangères ainsi que la date d’inscription.

La table de jonction peut porter un identifiant propre ou utiliser une clé composée des deux références. Une contrainte unique sur ces références empêche une inscription en double. Choisissez des règles de suppression en fonction des besoins : les inscriptions peuvent être supprimées avec un cours ou conservées pour l’historique. Documentez les relations dans le modèle applicatif pour éviter que le code et le schéma divergent.

Les cardinalités décrivent les règles réelles : une leçon appartient-elle toujours à un module ? Un cours peut-il exister sans module ? Traduisez ces décisions en nullabilité, clés étrangères et associations ORM. Une association mal définie peut produire des données valides techniquement mais incohérentes du point de vue du produit ; faites relire le modèle par des exemples concrets avant d’écrire les migrations.

À pratiquer : modélisez les inscriptions à un cours et identifiez les contraintes qui empêchent un apprenant d’être inscrit deux fois au même cours.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000026',
        module_id: 'a0000000-0000-4000-8000-000000000009',
        title: 'Joindre des résultats',
        content: `Objectif : lire ensemble des informations réparties dans des tables liées.

JOIN associe les lignes selon une condition de relation. INNER JOIN ne garde que les lignes correspondantes ; LEFT JOIN conserve également toutes les lignes de gauche, même sans correspondance. Écrivez la condition ON explicitement pour éviter les associations involontaires.

Exemple : courses JOIN users ON users.id = courses.teacher_id permet d’afficher le nom du professeur avec chaque cours.

Une jointure plusieurs-à-plusieurs passe par la table de liaison et peut produire plusieurs lignes par cours. Si l’objectif est seulement de vérifier l’existence d’une relation, EXISTS peut être plus approprié et éviter les doublons. Sélectionnez les colonnes nécessaires et donnez un alias aux colonnes homonymes, par exemple courses.id et users.id, pour rendre le résultat non ambigu.

Vérifiez le nombre de lignes après chaque jointure : ajouter une relation un-à-plusieurs peut multiplier les résultats et fausser un total calculé dans la même requête. Une jointure LEFT JOIN permet de conserver la ligne principale sans enfant, mais les filtres placés dans WHERE peuvent ensuite supprimer ces lignes et annuler l’effet attendu. Placez les conditions au bon endroit et testez le cas sans correspondance.

À pratiquer : écrivez une requête qui affiche le titre d’un cours et le nombre d’inscriptions, puis vérifiez qu’un cours sans inscrit reste visible si c’est le besoin.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000027',
        module_id: 'a0000000-0000-4000-8000-000000000009',
        title: 'Agrégations simples',
        content: `Objectif : produire une synthèse à partir de plusieurs lignes.

COUNT compte des lignes, SUM additionne une mesure et AVG calcule une moyenne. GROUP BY crée un résultat par groupe ; HAVING filtre ces groupes après l’agrégation, tandis que WHERE filtre les lignes avant. Faites attention aux valeurs NULL et au choix de la colonne comptée.

Exemple : SELECT course_id, COUNT(*) FROM enrollments GROUP BY course_id calcule le nombre d’inscriptions par cours.

Chaque colonne sélectionnée qui n’est pas agrégée doit appartenir au GROUP BY, selon le moteur et son mode de validation. COUNT(*) compte les lignes ; COUNT(colonne) ignore les valeurs NULL. Une jointure avec plusieurs enfants peut multiplier les lignes avant l’agrégation : vérifiez le résultat avec un petit jeu de données et utilisez COUNT(DISTINCT ...) si le besoin porte sur des éléments uniques.

Séparez l’agrégation du détail lorsque la requête devient difficile à vérifier : une sous-requête ou une table dérivée peut clarifier chaque étape. Les fonctions d’agrégation ignorent souvent NULL différemment ; définissez la règle métier, par exemple si une note absente doit être ignorée ou comptée comme zéro. Comparez les résultats à un calcul manuel sur quelques lignes pour valider la logique.

À pratiquer : calculez le nombre de leçons par module et affichez seulement les modules contenant au moins deux leçons.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000028',
        module_id: 'a0000000-0000-4000-8000-000000000010',
        title: 'Comprendre les besoins des utilisateurs',
        content: `Objectif : repérer les situations dans lesquelles une interface peut devenir difficile à utiliser.

Les besoins varient selon les personnes, les appareils et le contexte : navigation au clavier, lecteur d’écran, zoom, contraste renforcé ou connexion lente. L’accessibilité se conçoit dès le début du parcours, et non comme une correction visuelle de dernière minute.

Exemple : un menu accessible doit pouvoir être ouvert, parcouru et refermé au clavier, et son état doit être perceptible.

Interrogez des utilisateurs et observez les tâches réelles : une même personne peut utiliser plusieurs modes d’interaction selon la situation. Un téléphone utilisé en plein soleil, une main momentanément indisponible ou une fatigue visuelle modifient aussi les besoins. Documentez les obstacles par étape du parcours, leur impact et la fréquence à laquelle ils empêchent l’achèvement d’une tâche.

Transformez ces observations en critères vérifiables : toutes les étapes sont-elles accessibles au clavier, le contenu reste-t-il compréhensible avec un zoom important, et les consignes sont-elles disponibles sans dépendre d’un son ou d’une couleur ? Intégrez ces critères dans les maquettes et les tests d’acceptation. Un parcours inclusif sert également aux personnes qui découvrent le produit ou utilisent un appareil inhabituel.

À pratiquer : choisissez un parcours d’inscription et listez les obstacles possibles pour une personne qui n’utilise pas de souris.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000029',
        module_id: 'a0000000-0000-4000-8000-000000000010',
        title: 'Structure sémantique',
        content: `Objectif : donner une structure compréhensible aux personnes et aux technologies d’assistance.

Utilisez les éléments HTML selon leur sens : main pour le contenu principal, nav pour la navigation, button pour une action et a pour un lien. Une hiérarchie cohérente de titres permet de parcourir rapidement une page. Évitez de remplacer les éléments sémantiques par des div cliquables.

Exemple : un bouton « Envoyer » doit être un élément button, car il déclenche une action ; une navigation vers une autre page doit être un lien.

Un document bien structuré permet aux lecteurs d’écran de parcourir les régions, les titres et les listes sans écouter chaque phrase. N’ajoutez pas ARIA lorsqu’un élément HTML natif fournit déjà le rôle et le comportement attendus. Les attributs ARIA peuvent compléter le nom ou l’état d’un composant, mais ils ne lui ajoutent pas automatiquement la gestion du clavier.

Une page devrait généralement posséder un titre principal unique et des titres de section dans un ordre logique. Utilisez les listes pour des éléments réellement regroupés et les tableaux pour des données tabulaires avec leurs en-têtes. Si une interface emploie un composant personnalisé, testez son rôle, son nom accessible, son état et ses commandes clavier : fournir seulement le rôle ne suffit pas à le rendre utilisable.

À pratiquer : remplacez les éléments génériques d’une page par les balises sémantiques appropriées et vérifiez l’ordre des titres.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000030',
        module_id: 'a0000000-0000-4000-8000-000000000010',
        title: 'Contrastes et lisibilité',
        content: `Objectif : rendre le texte perceptible dans des conditions visuelles variées.

Choisissez une taille de texte lisible, une longueur de ligne raisonnable et un contraste suffisant entre texte et arrière-plan. Ne communiquez pas une information uniquement par la couleur ; accompagnez-la d’un libellé, d’une icône ou d’un motif. Vérifiez aussi l’interface avec zoom.

Exemple : une erreur de formulaire peut associer une bordure rouge à un message textuel relié au champ.

Le contraste doit être mesuré entre les couleurs réellement affichées, y compris les états survolé, désactivé et sélectionné. Une police fine ou petite peut être plus difficile à lire, même si le contraste paraît acceptable. Testez le zoom à 200 % et vérifiez que le contenu ne disparaît pas derrière un menu ou ne demande pas de défilement horizontal injustifié.

Considérez les états de focus, d’erreur et de sélection dans les deux thèmes visuels si l’application permet de changer de thème. Les couleurs doivent rester distinctes pour les personnes ayant une perception différente ; un libellé ou une forme peut compléter la couleur. Essayez aussi une luminosité réduite et une fenêtre étroite pour vous assurer que l’information reste lisible et que les contrôles ne se chevauchent pas.

À pratiquer : testez les couleurs principales de votre interface avec un outil de contraste et corrigez les associations insuffisantes.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000031',
        module_id: 'a0000000-0000-4000-8000-000000000011',
        title: 'Rédiger des libellés clairs',
        content: `Objectif : permettre de comprendre le but d’un contrôle sans deviner son fonctionnement.

Un titre doit annoncer le sujet de la section ; un bouton doit décrire son action ; un champ doit avoir une étiquette persistante. Évitez les libellés vagues comme « ici » ou « OK » lorsqu’une action plus précise est possible.

Exemple : « Enregistrer les modifications » décrit mieux l’action qu’un bouton « Valider » isolé.

Un libellé de champ ne doit pas être remplacé par un placeholder, qui disparaît pendant la saisie et peut manquer de contraste. Pour une icône seule, fournissez un nom accessible qui explique l’action. Les titres doivent décrire le contenu qui suit plutôt que servir uniquement à obtenir une taille de police. Relisez aussi les annonces de succès et d’erreur pour vérifier qu’elles indiquent ce qui s’est produit et quelle étape suivre.

Évitez les acronymes non expliqués, les instructions basées sur la position (« cliquez sur le bouton à droite ») et les messages qui blâment l’utilisateur. Un lien doit annoncer sa destination ou son résultat. Un contrôle désactivé doit être clairement distingué et, si nécessaire, accompagné d’une explication indiquant comment le rendre disponible.

À pratiquer : relisez les libellés d’un formulaire sans regarder son contexte et vérifiez que chacun indique clairement la donnée ou l’action concernée.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000032',
        module_id: 'a0000000-0000-4000-8000-000000000011',
        title: 'Naviguer au clavier',
        content: `Objectif : rendre les fonctions principales disponibles sans souris.

Tab et Maj+Tab doivent déplacer le focus dans un ordre logique ; Entrée ou Espace activent les contrôles selon leur nature. Le focus doit rester visible. Ne créez pas de piège clavier dans une fenêtre modale et fournissez une manière claire de la fermer.

Exemple : un lien natif est activable avec Entrée ; un bouton natif répond à Entrée et Espace sans gestionnaire clavier supplémentaire.

Le focus doit suivre le parcours visuel et logique, sans sauts imprévisibles. Ne supprimez pas l’indicateur de focus sauf si vous le remplacez par un style aussi visible. Les dialogues doivent déplacer le focus à l’ouverture, le contenir pendant leur utilisation et le rendre à l’élément déclencheur à la fermeture. Un composant personnalisé doit reproduire les interactions clavier attendues de son équivalent natif.

Un lien « Aller au contenu » permet d’éviter de parcourir à chaque fois le menu complet. Les menus déroulants doivent rester utilisables avec les touches attendues et ne pas intercepter le focus lorsqu’ils sont fermés. Vérifiez le comportement après navigation et lors d’une mise à jour dynamique, afin que le focus ne se perde pas dans un élément qui vient d’être supprimé.

À pratiquer : parcourez votre page uniquement au clavier et notez chaque endroit où le focus disparaît ou reste bloqué.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000033',
        module_id: 'a0000000-0000-4000-8000-000000000011',
        title: 'Formulaires accessibles',
        content: `Objectif : aider chacun à renseigner un formulaire et à corriger ses erreurs.

Associez une étiquette visible à chaque champ. Reliez les consignes et les messages d’erreur au champ concerné, indiquez clairement les champs obligatoires et conservez les valeurs déjà saisies après une erreur. Placez le focus près du premier problème lorsqu’une soumission échoue.

Exemple : aria-describedby peut référencer le texte d’aide et l’erreur, tandis que aria-invalid signale un champ invalide.

Après l’envoi, indiquez clairement si le formulaire a réussi ou échoué et ne comptez pas uniquement sur la couleur ou le déplacement du focus. Les erreurs doivent être associées au champ concerné et expliquer comment le corriger. Préservez les valeurs valides lorsqu’une autre valeur est rejetée. Pour un formulaire long, un résumé des erreurs avec des liens vers les champs peut aider à retrouver rapidement les problèmes.

Les champs complexes doivent annoncer leurs contraintes avant la saisie, par exemple le format attendu ou la longueur maximale. Ne demandez pas deux fois la même information sans raison et ne supprimez pas le contenu valide quand le serveur rejette une autre donnée. Pour un champ obligatoire, indiquez cette exigence dans son étiquette et dans le comportement de validation, pas seulement avec un astérisque sans explication.

À pratiquer : créez un formulaire avec une erreur d’e-mail et vérifiez que le message est annoncé et relié au bon champ.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000034',
        module_id: 'a0000000-0000-4000-8000-000000000012',
        title: 'Effectuer une vérification manuelle',
        content: `Objectif : découvrir les obstacles qu’un contrôle automatisé ne peut pas toujours détecter.

Testez la page au clavier, agrandissez le texte, vérifiez l’ordre de lecture et contrôlez les libellés des commandes. Observez les formulaires, les messages d’état et les dialogues. Répétez les vérifications sur les parcours essentiels, pas seulement sur la page d’accueil.

Exemple : un bouton peut avoir un contraste correct mais un nom accessible absent ; un test manuel avec un lecteur d’écran peut révéler le problème.

Vérifiez aussi les états dynamiques : chargement, erreur, validation, ouverture d’un menu et apparition d’une notification. Un lecteur d’écran doit pouvoir identifier les changements utiles sans être interrompu par des annonces répétées. Les tests manuels ne remplacent pas une validation avec les technologies réellement utilisées, mais ils repèrent rapidement les défauts de structure, de focus et de sens.

Organisez les essais selon les tâches : se connecter, corriger une erreur, naviguer entre les sections et terminer une action. Pour chaque tâche, notez les obstacles, les conditions de test et le résultat attendu. Répétez les vérifications après les changements de composants partagés, car une amélioration locale peut affecter d’autres écrans qui réutilisent le même élément.

À pratiquer : auditez le parcours de connexion avec une checklist et classez les problèmes selon leur impact sur la tâche.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000035',
        module_id: 'a0000000-0000-4000-8000-000000000012',
        title: 'Utiliser des outils de contrôle',
        content: `Objectif : détecter rapidement certaines erreurs répétitives avec des outils.

Les extensions de navigateur et les outils intégrés aux tests peuvent signaler des contrastes faibles, des champs sans étiquette ou des attributs incohérents. Ils ne prouvent pas qu’une interface est entièrement accessible : ils complètent les essais clavier, visuels et avec technologies d’assistance.

Exemple : exécuter un audit sur une page de formulaire, corriger une étiquette manquante, puis refaire le même audit.

Automatisez l’audit dans les tests des pages représentatives et traitez ses résultats comme des signaux à examiner. Un avertissement n’explique pas toujours l’impact utilisateur et un score élevé n’est pas une preuve de conformité. Les outils ne savent pas si un texte alternatif décrit correctement l’image ni si un ordre de focus est logique ; ces décisions nécessitent une revue humaine.

Ajoutez un contrôle automatisé aux étapes de développement où il reste rapide, puis complétez-le par des revues manuelles planifiées. Les règles statiques peuvent détecter une structure incorrecte avant l’exécution, tandis que les outils dans le navigateur évaluent une page rendue. Gardez une trace des défauts connus et de leur résolution pour ne pas ignorer silencieusement les alertes qui se répètent.

À pratiquer : ajoutez un contrôle automatique à votre processus de test et documentez les limites de ses résultats.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000036',
        module_id: 'a0000000-0000-4000-8000-000000000012',
        title: 'Corriger et recontrôler',
        content: `Objectif : corriger les obstacles et confirmer qu’ils ne réapparaissent pas.

Priorisez les problèmes qui empêchent une tâche essentielle, puis ceux qui dégradent fortement sa compréhension. Corrigez la cause dans le composant partagé lorsque c’est possible. Après le changement, refaites le parcours complet et ajoutez un test de non-régression adapté.

Exemple : corriger l’absence de focus visible dans le composant bouton peut résoudre le problème sur plusieurs écrans.

Évitez les corrections locales qui masquent seulement un symptôme, comme ajouter un aria-label générique à un contrôle mal conçu. Corrigez la structure ou le comportement à la source, puis vérifiez les différentes tailles d’écran et les états du composant. Consignez les défauts récurrents dans une checklist de revue de code et partagez les composants corrigés pour éviter leur réintroduction.

Après chaque correction, refaites le scénario qui échouait et vérifiez les fonctions voisines. Un correctif de contraste peut nécessiter un contrôle supplémentaire du focus ; une modification de balisage peut changer le nom annoncé par le lecteur d’écran. Enregistrez une capture ou un test ciblé lorsque cela aide à repérer une régression visuelle ou fonctionnelle à l’avenir.

À pratiquer : prenez un défaut d’accessibilité, décrivez son impact, sa correction et le test qui empêchera sa réapparition.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000037',
        module_id: 'a0000000-0000-4000-8000-000000000013',
        title: 'Choisir quoi tester',
        content: `Objectif : choisir des tests qui protègent le comportement attendu du logiciel.

Commencez par les règles métier, les parcours critiques et les cas qui ont déjà causé des erreurs. Les tests unitaires isolent une fonction ; les tests d’intégration couvrent plusieurs composants ; les tests de bout en bout vérifient un parcours utilisateur complet. Choisissez le niveau le plus simple qui prouve le comportement.

Exemple : un calcul de remise se teste en unité ; la création d’un cours avec sa base se vérifie plutôt en intégration.

La pyramide de tests n’est pas une règle absolue de quantité : choisissez une suite rapide qui donne confiance sans rendre chaque modification lente. Un test de bout en bout coûte plus cher à maintenir, mais il valide un parcours important à travers plusieurs couches. Réservez-le aux scénarios essentiels et couvrez les détails de logique par des tests plus ciblés.

Associez chaque test à un risque précis : erreur de calcul, accès non autorisé, perte de données ou régression d’un parcours. Cette approche évite d’ajouter des tests qui vérifient seulement que le code existe. Lorsque le comportement change volontairement, mettez à jour l’attente et expliquez le changement dans le nom ou le scénario du test.

À pratiquer : pour une fonctionnalité récente, listez ses risques et choisissez un niveau de test pour chacun.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000038',
        module_id: 'a0000000-0000-4000-8000-000000000013',
        title: 'Préparer les cas de test',
        content: `Objectif : rendre chaque test reproductible et précis.

Un cas de test décrit un contexte, une action et un résultat observable. Préparez des données minimales, nommez le comportement attendu et évitez qu’un test dépende de l’ordre d’exécution d’un autre. Un bon nom de test explique la règle métier plutôt que les détails internes.

Exemple : « refuse un cours sans titre » décrit un cas plus utile que « test 1 ».

Un cas de test doit pouvoir être exécuté plusieurs fois avec le même résultat. Préparez son état dans le test lui-même et nettoyez les ressources créées, surtout quand une base ou un fichier est utilisé. Évitez les dépendances à l’heure réelle ou à l’ordre de la suite ; fournissez une horloge contrôlée si le comportement dépend du temps. Cela rend les échecs reproductibles sur chaque machine.

Un test bien préparé sépare les données d’entrée du résultat attendu et rend la différence facile à lire. Utilisez des valeurs représentatives plutôt que des objets gigantesques remplis de champs inutilisés. Pour une règle de validation, construisez un cas valide de référence puis modifiez un seul champ dans chaque cas invalide : l’échec révélera clairement quelle règle est protégée.

À pratiquer : écrivez trois cas pour une fonction de validation : entrée valide, champ manquant et valeur au-delà de la limite.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000039',
        module_id: 'a0000000-0000-4000-8000-000000000013',
        title: 'Lire les résultats',
        content: `Objectif : utiliser les résultats de test pour localiser rapidement une régression.

Un test réussi confirme seulement le comportement qu’il vérifie. Lorsqu’il échoue, lisez d’abord le nom du cas, la différence entre attendu et obtenu, puis remontez à la première assertion pertinente. Distinguez une vraie régression d’un test instable ou d’un environnement mal configuré.

Exemple : si un test attend 201 mais reçoit 400, vérifiez d’abord les données et le schéma de validation avant de modifier le contrôleur.

Lisez le premier échec significatif avant de parcourir toute la sortie : un seul défaut peut provoquer plusieurs assertions secondaires. Reproduisez le test isolément, observez la valeur exacte, puis corrigez la cause plutôt que d’assouplir l’assertion pour faire passer la suite. Après une correction, relancez le test ciblé et le groupe de tests voisin pour détecter les régressions liées.

Une suite qui échoue de façon intermittente manque souvent d’isolation : elle peut dépendre du temps, du réseau, d’un ordre d’exécution ou d’un état partagé. Éliminez cette dépendance au lieu de relancer le test jusqu’à ce qu’il passe. Si l’échec vient d’une vraie variation autorisée, exprimez cette règle dans l’assertion et rendez les données de test déterministes.

À pratiquer : provoquez volontairement un échec simple et expliquez les étapes suivies pour trouver sa cause.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000040',
        module_id: 'a0000000-0000-4000-8000-000000000014',
        title: 'Tester les valeurs limites',
        content: `Objectif : tester les frontières où les erreurs sont fréquentes.

Les limites comprennent les valeurs nulles, vides, minimales, maximales et juste en dehors des bornes. Pour une quantité entière positive, testez 1, 0, une valeur négative et une valeur non numérique. Les cas limites doivent découler des règles réelles, pas d’une liste arbitraire.

Exemple : un titre limité à 255 caractères mérite des tests à 255 et 256 caractères.

Pour une pagination, testez la première page, une page au-delà de la fin et un nombre de résultats nul si ce cas est autorisé. Pour une date, vérifiez les limites de fuseau ou les changements de jour. Les bornes sont souvent la source d’erreurs dites « off-by-one » : exprimez la règle dans le nom du test et vérifiez précisément si la valeur limite est incluse ou exclue.

Une stratégie utile consiste à tester une valeur juste en dessous de la limite, exactement sur la limite, puis juste au-dessus. Vérifiez aussi les valeurs de types différents, par exemple une chaîne numérique lorsqu’un nombre est attendu. Pour une liste, incluez le tableau vide et un élément unique : ces cas révèlent des hypothèses cachées dans les réductions et les accès par index.

À pratiquer : identifiez les bornes d’une fonction de pagination et écrivez un test pour chacune, y compris une page au-delà du dernier résultat.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000041',
        module_id: 'a0000000-0000-4000-8000-000000000014',
        title: 'Isoler les dépendances',
        content: `Objectif : garder un test unitaire centré sur la fonction qu’il vérifie.

Une dépendance externe peut être une horloge, un service réseau ou un dépôt. Injectez la dépendance lorsque c’est utile, puis remplacez-la par un faux contrôlé dans le test. Ne simulez pas tout : les tests d’intégration doivent aussi vérifier que les composants réels communiquent correctement.

Exemple : fournir un dépôt en mémoire permet de tester une règle de service sans démarrer la base de données.

Un faux doit reproduire uniquement le contrat utile à l’essai. Un mock qui retourne toujours une réussite ne vérifie pas le traitement d’une panne ; ajoutez un cas distinct où la dépendance rejette sa promesse. Les tests d’intégration restent nécessaires pour confirmer que le vrai dépôt respecte le contrat. N’écrivez pas de faux très complexe qui copie le comportement interne du composant testé.

Enregistrez les appels seulement lorsque leur nombre ou leurs paramètres font partie du comportement attendu. Sinon, préférez vérifier le résultat visible : une interaction trop forte avec l’implémentation rend le test fragile. Pour une horloge, injectez une valeur fixe ; pour un service distant, retournez une réponse connue et définissez séparément le comportement d’échec et de délai d’attente.

À pratiquer : remplacez un appel réseau dans un test par un faux qui retourne une réponse déterministe, puis vérifiez aussi le cas d’échec.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000042',
        module_id: 'a0000000-0000-4000-8000-000000000014',
        title: 'Maintenir les tests lisibles',
        content: `Objectif : faire des tests une documentation fiable du comportement.

Utilisez des noms explicites, préparez seulement les données nécessaires et gardez une assertion liée à un comportement clair. Évitez les tests qui répètent l’implémentation ligne par ligne : ils deviennent fragiles lors d’un refactoring sans protéger l’utilisateur.

Exemple : préférez vérifier qu’un cours publié apparaît dans le catalogue plutôt que vérifier le nom d’une fonction privée appelée en interne.

Réduisez les données de test au strict nécessaire et utilisez des builders ou fonctions d’aide lorsque plusieurs scénarios partagent une structure. Les helpers doivent rendre le scénario plus clair, pas cacher les valeurs importantes. Si un test devient difficile à comprendre, séparez les comportements distincts en plusieurs cas et gardez les assertions près de l’action qui les justifie.

Évitez les attentes vagues comme « ne plante pas » : vérifiez une sortie, une modification d’état ou une réponse observable. Un test doit échouer lorsque le comportement protégé est cassé et continuer à réussir lorsqu’un détail interne est réorganisé. Supprimez les assertions dupliquées et nommez les cas en langage métier afin que la suite serve aussi de documentation.

À pratiquer : relisez un test ancien, simplifiez ses données et reformulez son nom pour qu’il décrive la règle observée.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000043',
        module_id: 'a0000000-0000-4000-8000-000000000015',
        title: 'Tester les réponses HTTP',
        content: `Objectif : vérifier le contrat public d’une route HTTP.

Un test de route contrôle la méthode, le statut, le format JSON et les effets utiles. Vérifiez également les en-têtes importants et les cas où la ressource n’existe pas. Les tests doivent couvrir le contrat observable, pas dépendre de l’ordre des appels internes.

Exemple : après une création valide, contrôlez le statut 201 et la présence de l’identifiant et du titre retournés.

Vérifiez aussi les erreurs de contrat : 400 pour une entrée invalide, 401 pour une authentification absente, 403 pour une action interdite et 404 pour une ressource absente, selon les règles de l’API. Les codes doivent rester stables et les corps doivent respecter le format commun. Évitez de vérifier chaque détail interne du JSON si le client n’en dépend pas.

Testez également les en-têtes utiles et le comportement de contenu vide, par exemple une réponse 204 sans corps si c’est le contrat choisi. Pour éviter des tests dépendants de données locales, préparez un état de test isolé et supprimez-le ensuite. Un test d’API doit envoyer une vraie requête au routeur et vérifier la réponse à la frontière HTTP, sans remplacer le code de routage par un mock.

À pratiquer : écrivez un test pour une route de détail avec les cas 200 et 404, puis vérifiez la forme commune des réponses.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000044',
        module_id: 'a0000000-0000-4000-8000-000000000015',
        title: 'Tester les validations',
        content: `Objectif : garantir qu’une route refuse les entrées qui violent son schéma.

Testez les champs requis, les mauvais types, les formats invalides et les valeurs hors limites. Vérifiez le statut 400 et le message destiné au client, mais assurez-vous aussi que l’opération n’a pas modifié la base. N’incluez pas de données sensibles dans les erreurs de validation.

Exemple : une création avec un titre vide doit échouer avant l’appel au service qui enregistre le cours.

Construisez une table de cas pour les propriétés importantes : absent, vide, type incorrect, limite incluse et limite dépassée. Vérifiez le message sans rendre le test dépendant d’une formulation accessoire, sauf si ce texte fait partie du contrat produit. Ajoutez un test avec une entrée valide pour éviter qu’un schéma trop strict rejette toutes les demandes.

Pour plusieurs champs, vérifiez qu’une erreur ne masque pas les autres erreurs utiles si le contrat prévoit de les renvoyer ensemble. Assurez-vous que les entrées invalides n’atteignent pas le service ou la base : cela peut se vérifier avec un faux dans un test unitaire et avec l’état final dans un test d’intégration. Gardez une couverture des règles métier, pas uniquement du schéma technique.

À pratiquer : ajoutez des tests de validation pour un paramètre de route et pour le corps JSON de la même API.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000045',
        module_id: 'a0000000-0000-4000-8000-000000000015',
        title: 'Tester les erreurs serveur',
        content: `Objectif : vérifier qu’une panne inattendue reste contrôlée et compréhensible.

Simulez une dépendance qui échoue et vérifiez que la route retourne un statut 5xx cohérent sans exposer de trace technique. Le test doit aussi confirmer que l’erreur est journalisée selon les règles du projet. Les secrets et jetons ne doivent jamais apparaître dans les journaux.

Exemple : si le dépôt échoue pendant une lecture, le client reçoit un message neutre et l’équipe peut retrouver l’événement avec un identifiant de requête.

Vérifiez que l’exception ne révèle ni chemin local, ni requête SQL, ni détail de configuration. Le test peut espionner le logger pour s’assurer que l’erreur est tracée une seule fois au bon niveau. Distinguez une panne attendue — par exemple une absence de ressource — d’une panne inattendue, qui doit être signalée comme erreur sans exposer de détails à l’appelant.

Simulez les erreurs à différents niveaux : une dépendance indisponible, une erreur inattendue dans le service et une réponse invalide d’un fournisseur externe. Le client doit recevoir un format contrôlé dans chaque cas, tandis que les journaux conservent suffisamment de contexte pour investiguer. Vérifiez également qu’aucune réponse partielle de réussite n’est envoyée avant que l’opération ne soit réellement terminée.

À pratiquer : faites échouer un faux dépôt et vérifiez le statut, le format de réponse et l’absence de détails internes.`,
        position: 3,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
    ])

    await queryInterface.bulkInsert('enrollments', [
      {
        id: 'e0000000-0000-4000-8000-000000000002',
        course_id: firstCourseId,
        learner_id: secondLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'e0000000-0000-4000-8000-000000000003',
        course_id: firstCourseId,
        learner_id: thirdLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'e0000000-0000-4000-8000-000000000004',
        course_id: secondCourseId,
        learner_id: firstLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'e0000000-0000-4000-8000-000000000005',
        course_id: secondCourseId,
        learner_id: secondLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'e0000000-0000-4000-8000-000000000006',
        course_id: thirdCourseId,
        learner_id: thirdLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'e0000000-0000-4000-8000-000000000007',
        course_id: thirdCourseId,
        learner_id: fourthLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'e0000000-0000-4000-8000-000000000008',
        course_id: thirdCourseId,
        learner_id: fifthLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'e0000000-0000-4000-8000-000000000009',
        course_id: thirdCourseId,
        learner_id: sixthLearnerId,
        enrolled_at: now,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
    ])

    await queryInterface.bulkInsert('lesson_progress', [
      {
        id: 'e2000000-0000-4000-8000-000000000003',
        enrollment_id: 'e0000000-0000-4000-8000-000000000001',
        lesson_id: 'b0000000-0000-4000-8000-000000000009',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000004',
        enrollment_id: 'e0000000-0000-4000-8000-000000000001',
        lesson_id: 'b0000000-0000-4000-8000-000000000003',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000005',
        enrollment_id: 'e0000000-0000-4000-8000-000000000001',
        lesson_id: 'b0000000-0000-4000-8000-000000000004',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000006',
        enrollment_id: 'e0000000-0000-4000-8000-000000000001',
        lesson_id: 'b0000000-0000-4000-8000-000000000010',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000007',
        enrollment_id: 'e0000000-0000-4000-8000-000000000001',
        lesson_id: 'b0000000-0000-4000-8000-000000000019',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000008',
        enrollment_id: 'e0000000-0000-4000-8000-000000000001',
        lesson_id: 'b0000000-0000-4000-8000-000000000020',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000009',
        enrollment_id: 'e0000000-0000-4000-8000-000000000001',
        lesson_id: 'b0000000-0000-4000-8000-000000000021',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000010',
        enrollment_id: 'e0000000-0000-4000-8000-000000000002',
        lesson_id: 'b0000000-0000-4000-8000-000000000001',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000011',
        enrollment_id: 'e0000000-0000-4000-8000-000000000002',
        lesson_id: 'b0000000-0000-4000-8000-000000000009',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000012',
        enrollment_id: 'e0000000-0000-4000-8000-000000000002',
        lesson_id: 'b0000000-0000-4000-8000-000000000003',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000013',
        enrollment_id: 'e0000000-0000-4000-8000-000000000003',
        lesson_id: 'b0000000-0000-4000-8000-000000000001',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000014',
        enrollment_id: 'e0000000-0000-4000-8000-000000000003',
        lesson_id: 'b0000000-0000-4000-8000-000000000009',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000015',
        enrollment_id: 'e0000000-0000-4000-8000-000000000003',
        lesson_id: 'b0000000-0000-4000-8000-000000000003',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000016',
        enrollment_id: 'e0000000-0000-4000-8000-000000000004',
        lesson_id: 'b0000000-0000-4000-8000-000000000005',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000017',
        enrollment_id: 'e0000000-0000-4000-8000-000000000004',
        lesson_id: 'b0000000-0000-4000-8000-000000000011',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000018',
        enrollment_id: 'e0000000-0000-4000-8000-000000000006',
        lesson_id: 'b0000000-0000-4000-8000-000000000007',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000019',
        enrollment_id: 'e0000000-0000-4000-8000-000000000006',
        lesson_id: 'b0000000-0000-4000-8000-000000000015',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000020',
        enrollment_id: 'e0000000-0000-4000-8000-000000000006',
        lesson_id: 'b0000000-0000-4000-8000-000000000025',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000021',
        enrollment_id: 'e0000000-0000-4000-8000-000000000007',
        lesson_id: 'b0000000-0000-4000-8000-000000000007',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000022',
        enrollment_id: 'e0000000-0000-4000-8000-000000000007',
        lesson_id: 'b0000000-0000-4000-8000-000000000015',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000023',
        enrollment_id: 'e0000000-0000-4000-8000-000000000007',
        lesson_id: 'b0000000-0000-4000-8000-000000000025',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000024',
        enrollment_id: 'e0000000-0000-4000-8000-000000000008',
        lesson_id: 'b0000000-0000-4000-8000-000000000007',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000025',
        enrollment_id: 'e0000000-0000-4000-8000-000000000008',
        lesson_id: 'b0000000-0000-4000-8000-000000000015',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000026',
        enrollment_id: 'e0000000-0000-4000-8000-000000000008',
        lesson_id: 'b0000000-0000-4000-8000-000000000025',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000027',
        enrollment_id: 'e0000000-0000-4000-8000-000000000009',
        lesson_id: 'b0000000-0000-4000-8000-000000000007',
        completed: true,
        completed_at: now,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000028',
        enrollment_id: 'e0000000-0000-4000-8000-000000000009',
        lesson_id: 'b0000000-0000-4000-8000-000000000015',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
      {
        id: 'e2000000-0000-4000-8000-000000000029',
        enrollment_id: 'e0000000-0000-4000-8000-000000000009',
        lesson_id: 'b0000000-0000-4000-8000-000000000025',
        completed: false,
        completed_at: null,
        created_at: now,
        updated_at: now,
      },
    ])
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('lesson_progress', {
      id: [
        'e2000000-0000-4000-8000-000000000003',
        'e2000000-0000-4000-8000-000000000004',
        'e2000000-0000-4000-8000-000000000005',
        'e2000000-0000-4000-8000-000000000006',
        'e2000000-0000-4000-8000-000000000007',
        'e2000000-0000-4000-8000-000000000008',
        'e2000000-0000-4000-8000-000000000009',
        'e2000000-0000-4000-8000-000000000010',
        'e2000000-0000-4000-8000-000000000011',
        'e2000000-0000-4000-8000-000000000012',
        'e2000000-0000-4000-8000-000000000013',
        'e2000000-0000-4000-8000-000000000014',
        'e2000000-0000-4000-8000-000000000015',
        'e2000000-0000-4000-8000-000000000016',
        'e2000000-0000-4000-8000-000000000017',
        'e2000000-0000-4000-8000-000000000018',
        'e2000000-0000-4000-8000-000000000019',
        'e2000000-0000-4000-8000-000000000020',
        'e2000000-0000-4000-8000-000000000021',
        'e2000000-0000-4000-8000-000000000022',
        'e2000000-0000-4000-8000-000000000023',
        'e2000000-0000-4000-8000-000000000024',
        'e2000000-0000-4000-8000-000000000025',
        'e2000000-0000-4000-8000-000000000026',
        'e2000000-0000-4000-8000-000000000027',
        'e2000000-0000-4000-8000-000000000028',
        'e2000000-0000-4000-8000-000000000029',
      ],
    })
    await queryInterface.bulkDelete('enrollments', {
      id: [
        'e0000000-0000-4000-8000-000000000002',
        'e0000000-0000-4000-8000-000000000003',
        'e0000000-0000-4000-8000-000000000004',
        'e0000000-0000-4000-8000-000000000005',
        'e0000000-0000-4000-8000-000000000006',
        'e0000000-0000-4000-8000-000000000007',
        'e0000000-0000-4000-8000-000000000008',
        'e0000000-0000-4000-8000-000000000009',
      ],
    })
    await queryInterface.bulkDelete('lessons', {
      id: [
        'b0000000-0000-4000-8000-000000000009',
        'b0000000-0000-4000-8000-000000000010',
        'b0000000-0000-4000-8000-000000000011',
        'b0000000-0000-4000-8000-000000000012',
        'b0000000-0000-4000-8000-000000000013',
        'b0000000-0000-4000-8000-000000000014',
        'b0000000-0000-4000-8000-000000000015',
        'b0000000-0000-4000-8000-000000000016',
        'b0000000-0000-4000-8000-000000000017',
        'b0000000-0000-4000-8000-000000000018',
        'b0000000-0000-4000-8000-000000000019',
        'b0000000-0000-4000-8000-000000000020',
        'b0000000-0000-4000-8000-000000000021',
        'b0000000-0000-4000-8000-000000000022',
        'b0000000-0000-4000-8000-000000000023',
        'b0000000-0000-4000-8000-000000000024',
        'b0000000-0000-4000-8000-000000000025',
        'b0000000-0000-4000-8000-000000000026',
        'b0000000-0000-4000-8000-000000000027',
        'b0000000-0000-4000-8000-000000000028',
        'b0000000-0000-4000-8000-000000000029',
        'b0000000-0000-4000-8000-000000000030',
        'b0000000-0000-4000-8000-000000000031',
        'b0000000-0000-4000-8000-000000000032',
        'b0000000-0000-4000-8000-000000000033',
        'b0000000-0000-4000-8000-000000000034',
        'b0000000-0000-4000-8000-000000000035',
        'b0000000-0000-4000-8000-000000000036',
        'b0000000-0000-4000-8000-000000000037',
        'b0000000-0000-4000-8000-000000000038',
        'b0000000-0000-4000-8000-000000000039',
        'b0000000-0000-4000-8000-000000000040',
        'b0000000-0000-4000-8000-000000000041',
        'b0000000-0000-4000-8000-000000000042',
        'b0000000-0000-4000-8000-000000000043',
        'b0000000-0000-4000-8000-000000000044',
        'b0000000-0000-4000-8000-000000000045',
      ],
    })
    await queryInterface.bulkDelete('modules', {
      id: [
        'a0000000-0000-4000-8000-000000000007',
        'a0000000-0000-4000-8000-000000000008',
        'a0000000-0000-4000-8000-000000000009',
        'a0000000-0000-4000-8000-000000000010',
        'a0000000-0000-4000-8000-000000000011',
        'a0000000-0000-4000-8000-000000000012',
        'a0000000-0000-4000-8000-000000000013',
        'a0000000-0000-4000-8000-000000000014',
        'a0000000-0000-4000-8000-000000000015',
      ],
    })
    await queryInterface.bulkDelete('courses', {
      id: [fourthCourseId, fifthCourseId],
    })
    await queryInterface.bulkDelete('users', {
      id: [
        secondLearnerId,
        thirdLearnerId,
        fourthLearnerId,
        fifthLearnerId,
        sixthLearnerId,
      ],
    })
  },
}
