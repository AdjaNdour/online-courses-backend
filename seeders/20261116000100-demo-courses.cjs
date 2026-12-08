'use strict'

const courseId = 'c0000000-0000-4000-8000-000000000001'
const secondCourseId = 'c0000000-0000-4000-8000-000000000002'
const thirdCourseId = 'c0000000-0000-4000-8000-000000000003'
const teacherId = '10000000-0000-4000-8000-000000000002'

module.exports = {
  async up(queryInterface) {
    const now = new Date()
    await queryInterface.bulkInsert('courses', [
      {
        id: courseId,
        teacher_id: teacherId,
        title: 'Développer une API avec TypeScript',
        description: 'Un parcours pratique pour créer une API Node.js structurée et typée.',
        photo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
        category: 'dev',
        status: 'PUBLISHED',
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: secondCourseId,
        teacher_id: teacherId,
        title: 'Maîtriser les bases de JavaScript',
        description: 'Un cours pratique sur les fondamentaux du langage JavaScript.',
        photo: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
        category: 'dev',
        status: 'PUBLISHED',
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: thirdCourseId,
        teacher_id: teacherId,
        title: 'Découvrir les bases de données SQL',
        description: 'Apprendre à modéliser les données et écrire des requêtes SQL.',
        photo: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80',
        category: 'data',
        status: 'PUBLISHED',
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
    ])

    await queryInterface.bulkInsert('modules', [
      {
        id: 'a0000000-0000-4000-8000-000000000001',
        course_id: courseId,
        title: 'Les bases de TypeScript',
        description: 'Découvrir les types et les outils essentiels de TypeScript.',
        position: 1,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000002',
        course_id: courseId,
        title: 'Construire une API avec Express',
        description: 'Organiser et sécuriser une API REST avec Express.',
        position: 2,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000003',
        course_id: secondCourseId,
        title: 'Syntaxe et variables',
        description: 'Découvrir les variables, les valeurs et les opérateurs.',
        position: 1,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000004',
        course_id: secondCourseId,
        title: 'Fonctions et tableaux',
        description: 'Organiser le code avec des fonctions et manipuler des tableaux.',
        position: 2,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000005',
        course_id: thirdCourseId,
        title: 'Modéliser une base de données',
        description: 'Comprendre les tables, les colonnes et les relations.',
        position: 1,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
      {
        id: 'a0000000-0000-4000-8000-000000000006',
        course_id: thirdCourseId,
        title: 'Interroger les données',
        description: 'Sélectionner, filtrer et trier des données avec SQL.',
        position: 2,
        created_at: now,
        updated_at: now,
        delete_at: null,
      },
    ])

    await queryInterface.bulkInsert('lessons', [
      {
        id: 'b0000000-0000-4000-8000-000000000001',
        module_id: 'a0000000-0000-4000-8000-000000000001',
        title: 'Types, variables et fonctions',
        content: `Objectif : choisir des types qui rendent une fonction prévisible.

TypeScript vérifie les valeurs avant l’exécution. Les types primitifs courants sont string, number et boolean ; un tableau s’écrit par exemple string[]. Une fonction peut déclarer le type de ses paramètres et de sa valeur de retour : function doubler(valeur: number): number.

Exemple : une fonction calculerTotal(prix: number, quantite: number): number retourne prix * quantite. Un appel avec "3" au lieu de 3 est alors signalé par l’éditeur.

On peut aussi préciser qu’une fonction ne retourne rien avec void, ou représenter plusieurs résultats possibles avec une union, comme string | null. Évitez any, qui désactive la vérification à l’endroit où il est utilisé ; unknown oblige au contraire à vérifier la valeur avant de s’en servir. Les types ne valident pas automatiquement les données reçues depuis le réseau : ces données doivent être vérifiées à l’exécution.

Pour progresser, partez d’une petite fonction de calcul, ajoutez des paramètres typés, puis décrivez les cas où elle ne peut pas produire de résultat. Faites exprimer ces cas dans le type de retour et traitez-les à l’appel. Compilez le projet après chaque changement : une erreur de type est une information à corriger, pas un avertissement à masquer avec une conversion forcée.

À pratiquer : écrivez une fonction qui reçoit un prix et une quantité, puis retourne le total. Essayez ensuite de lui transmettre une chaîne pour observer l’erreur détectée.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000002',
        module_id: 'a0000000-0000-4000-8000-000000000001',
        title: 'Interfaces et types composés',
        content: `Objectif : décrire la forme d’un objet partagé dans l’application.

Une interface nommée clarifie les propriétés attendues : interface Utilisateur { id: string; nom: string; actif: boolean }. Les propriétés optionnelles s’écrivent avec ?, par exemple avatar?: string. Pour des variantes simples, un alias peut composer des unions : type Etat = "brouillon" | "publie".

Exemple : une fonction afficherProfil(utilisateur: Utilisateur) sait qu’elle reçoit toujours un identifiant, un nom et un état actif.

Une union discriminée permet de modéliser plusieurs états sans champs ambigus. Par exemple, un résultat peut être { statut: "succes", valeur: Produit } ou { statut: "erreur", message: string }. Dans un switch sur statut, TypeScript réduit automatiquement le type disponible dans chaque branche. Cette approche rend les états impossibles à confondre et évite les combinaisons incohérentes, comme une erreur sans message.

Les interfaces décrivent souvent la forme d’un objet métier, alors que les types alias conviennent bien aux unions, intersections ou types primitifs renommés. Utilisez des propriétés readonly lorsque l’objet ne doit pas être modifié après sa création. Gardez à l’esprit qu’un type supprimé à la compilation ne vérifie rien au moment de recevoir du JSON : convertissez et validez les réponses externes avant de les traiter comme un Produit.

À pratiquer : définissez un type Produit avec id, nom et prix, puis une fonction qui reçoit un Produit et retourne son prix formaté.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000003',
        module_id: 'a0000000-0000-4000-8000-000000000002',
        title: 'Routes et contrôleurs',
        content: `Objectif : garder les routes Express courtes et la logique métier testable.

Une route associe une méthode et un chemin à une action HTTP. Le routeur déclare l’URL, le contrôleur lit la requête et prépare la réponse ; le service applique les règles métier. Le dépôt, lorsqu’il existe, isole l’accès aux données.

Exemple : GET /api/products/:id appelle un contrôleur qui valide l’identifiant, demande le produit au service puis retourne 200 ou 404. La route ne devrait pas contenir directement une requête SQL.

Gardez le contrôleur comme adaptateur HTTP : il extrait les paramètres, appelle le service et traduit le résultat métier en code de statut et réponse JSON. Le service reste réutilisable depuis une tâche planifiée ou un autre contrôleur. Le routeur peut appliquer des middlewares communs comme l’authentification et la validation. Une telle séparation facilite les tests unitaires du métier et les tests d’intégration de l’API.

Prenez une requête de lecture comme exemple : la route déclare GET /products/:id, le middleware valide l’identifiant, le contrôleur appelle le service, puis le service demande l’enregistrement au dépôt. Si rien n’est trouvé, le service remonte une erreur métier identifiable ; le contrôleur ou le gestionnaire commun la transforme en 404. Gardez les réponses HTTP hors du dépôt pour que celui-ci reste indépendant d’Express.

À pratiquer : dessinez le chemin d’une requête de création d’article et attribuez à la route, au contrôleur et au service une responsabilité précise.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000004',
        module_id: 'a0000000-0000-4000-8000-000000000002',
        title: 'Validation des entrées',
        content: `Objectif : refuser les données invalides avant qu’elles atteignent la logique métier.

Validez séparément les paramètres de route, les paramètres de recherche et le corps JSON. Vérifiez le type, la présence, la longueur et les contraintes métier utiles. Une validation échouée doit produire une réponse 400 compréhensible, sans enregistrer de données partielles.

Exemple : pour créer un cours, le titre peut être obligatoire et limité à 255 caractères ; le statut doit appartenir aux valeurs autorisées.

Traitez la validation comme une frontière : les types TypeScript décrivent le code compilé, mais ne contrôlent pas le JSON reçu à l’exécution. Un schéma peut analyser et normaliser l’entrée avant de la transmettre au service. Retournez les erreurs de champs sans exposer la valeur de secrets. Les règles de base de données restent indispensables pour protéger contre les doublons et les requêtes simultanées.

Séparez les schémas de création et de mise à jour si les champs autorisés diffèrent. Par exemple, un client ne devrait pas pouvoir changer teacher_id en ajoutant ce champ au JSON s’il n’en a pas le droit. Testez également un corps vide et un type JSON invalide. Une bonne validation donne des erreurs précises tout en gardant la règle métier d’autorisation dans une couche distincte.

À pratiquer : écrivez les règles de validation d’un formulaire d’inscription, puis testez un champ manquant, un e-mail mal formé et une valeur valide.`,
        position: 2,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000005',
        module_id: 'a0000000-0000-4000-8000-000000000003',
        title: 'Déclarer des variables',
        content: `Objectif : déclarer des valeurs avec une portée prévisible.

Utilisez const par défaut lorsque la variable ne sera pas réaffectée. let convient lorsqu’une valeur doit évoluer. Évitez var dans le nouveau code : sa portée de fonction et son hoisting rendent certains comportements moins évidents. Une constante objet peut toujours être modifiée en interne ; const interdit seulement de réaffecter la référence.

Exemple : const nom = "Awa" ; let tentatives = 0 ; tentatives += 1.

Les variables déclarées avec let et const ont une portée de bloc : elles ne sont visibles que dans le bloc où elles sont déclarées. Cela limite les collisions et aide à comprendre le cycle de vie d’une valeur. Déclarez une variable près de son premier usage et donnez-lui un nom qui exprime sa signification. Une variable appelée x peut convenir pour une coordonnée mathématique locale, mais pas pour un état métier durable.

Le choix entre const et let concerne la réaffectation, pas l’immutabilité profonde. Un objet déclaré avec const peut avoir ses propriétés modifiées ; pour éviter les mutations accidentelles, adoptez une convention explicite et créez de nouvelles valeurs quand l’objet représente un état partagé. Évitez aussi de réutiliser le même nom pour des notions différentes au fil d’une fonction.

À pratiquer : repérez dans un petit script les variables réaffectées et remplacez les autres déclarations par const.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000006',
        module_id: 'a0000000-0000-4000-8000-000000000004',
        title: 'Écrire une fonction',
        content: `Objectif : extraire une opération claire et réutilisable.

Une fonction reçoit des paramètres, exécute une tâche et peut retourner un résultat. Donnez-lui un nom qui exprime son action et évitez de mélanger calcul, accès réseau et affichage dans une même fonction. Une fonction fléchée est pratique pour les callbacks, tandis qu’une déclaration classique est utile pour une fonction nommée.

Exemple : function calculerRemise(prix, taux) { return prix * (1 - taux); }.

Une fonction courte se teste plus facilement et se réutilise sans surprise. Gardez les effets secondaires — écrire dans la base, modifier l’écran ou appeler un service — distincts des calculs purs lorsque cela simplifie la logique. Pour une opération asynchrone, déclarez explicitement async et traitez l’échec avec try/catch ou en laissant l’erreur remonter vers un gestionnaire adapté.

Un bon test couvre des entrées représentatives et les limites de la règle. Pour calculer une remise, vérifiez un taux nul, un taux normal et les bornes que le domaine autorise. Le nom de la fonction doit décrire son intention et ses paramètres doivent éviter les abréviations obscures. Si la fonction nécessite trop d’arguments, remplacez-les par un objet de paramètres documenté.

À pratiquer : écrivez une fonction qui convertit des minutes en secondes, puis vérifiez son résultat avec plusieurs valeurs.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000007',
        module_id: 'a0000000-0000-4000-8000-000000000005',
        title: 'Créer des tables reliées',
        content: `Objectif : représenter des entités et leurs liens dans un schéma relationnel.

Chaque table décrit un type d’entité ; chaque ligne représente un enregistrement. Une clé primaire identifie une ligne sans ambiguïté. Une clé étrangère relie une ligne à une clé primaire d’une autre table. Une relation un-à-plusieurs se modélise généralement en plaçant la clé étrangère du côté « plusieurs ».

Exemple : une table cours possède un id ; une table modules contient course_id qui référence ce cours. Un module ne peut ainsi pointer vers un cours inexistant si la contrainte est activée.

Les colonnes doivent représenter des valeurs atomiques et cohérentes. Évitez de stocker dans une seule colonne une liste d’identifiants séparés par des virgules : cela rend les recherches et les contraintes difficiles. Pour une relation plusieurs-à-plusieurs, une table de jonction peut aussi porter des informations propres à l’association, comme la date d’inscription ou l’état de progression.

Avant d’ajouter une table, décrivez les principales lectures et écritures de l’application. Cela aide à choisir les colonnes, les index et les relations sans optimiser prématurément. Réfléchissez à la suppression logique ou physique et au comportement des données liées. Enfin, gardez les noms de colonnes cohérents avec les conventions du projet et documentez les valeurs qui ont un sens particulier.

À pratiquer : modélisez cours, modules et leçons, puis indiquez les clés primaires et étrangères nécessaires.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
      {
        id: 'b0000000-0000-4000-8000-000000000008',
        module_id: 'a0000000-0000-4000-8000-000000000006',
        title: 'Écrire une requête SELECT',
        content: `Objectif : lire uniquement les colonnes et les lignes utiles.

SELECT choisit les colonnes, FROM indique la table et WHERE filtre les enregistrements. Utilisez des paramètres liés dans le code applicatif plutôt que de concaténer une valeur utilisateur dans une chaîne SQL.

Exemple : SELECT id, title FROM courses WHERE status = 'PUBLISHED'; retourne les cours publiés. Ajouter un filtre par catégorie réduit le résultat aux cours recherchés.

Énumérez les colonnes plutôt que d’utiliser SELECT * dans les requêtes applicatives : cela réduit le transfert, clarifie le contrat et évite de renvoyer accidentellement des champs sensibles. Les valeurs d’un filtre doivent être liées par le pilote SQL, jamais concaténées dans la requête. Si une requête devient lente, examinez son plan et vérifiez que les colonnes filtrées ou jointes disposent des index adaptés.

Pour construire une requête, écrivez d’abord le résultat attendu en langage courant, puis traduisez-le en colonnes, table et filtres. Testez-la avec des lignes correspondant aux cas normaux et aux absences de données. Le code applicatif doit gérer un résultat vide comme un cas normal, et non supposer qu’une ligne existe toujours. Sur des données sensibles, sélectionnez uniquement les colonnes autorisées à être renvoyées.

À pratiquer : écrivez une requête qui sélectionne les leçons d’un module donné et ne retourne que leur titre et leur position.`,
        position: 1,
        created_at: now,
        updated_at: now,
        deleted_at: null,
      },
    ])
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('lessons', {
      id: [
        'b0000000-0000-4000-8000-000000000001',
        'b0000000-0000-4000-8000-000000000002',
        'b0000000-0000-4000-8000-000000000003',
        'b0000000-0000-4000-8000-000000000004',
        'b0000000-0000-4000-8000-000000000005',
        'b0000000-0000-4000-8000-000000000006',
        'b0000000-0000-4000-8000-000000000007',
        'b0000000-0000-4000-8000-000000000008',
      ],
    })
    await queryInterface.bulkDelete('modules', {
      id: [
        'a0000000-0000-4000-8000-000000000001',
        'a0000000-0000-4000-8000-000000000002',
        'a0000000-0000-4000-8000-000000000003',
        'a0000000-0000-4000-8000-000000000004',
        'a0000000-0000-4000-8000-000000000005',
        'a0000000-0000-4000-8000-000000000006',
      ],
    })
    await queryInterface.bulkDelete('courses', {
      id: [courseId, secondCourseId, thirdCourseId],
    })
  },
}
