# Questions :

1. Ajouter un fichier sonar-project.properties

Ce fichier permet de configurer l'analyse du projet avec SonarQube. Il contient le nom du projet, les fichiers à analyser et les paramètres de l'analyse.

2. Ajouter un fichier .gitlab-ci.yml

Ce fichier permet de définir les étapes du pipeline CI/CD.

Les stages sont :
- install : installer les dépendances.
- test : exécuter les tests.
- sonarqube : analyser la qualité du code.
- build : construire l'application.
- deploy : déployer l'application.

3. Ajouter un fichier Dockerfile

Le Dockerfile permet de construire une image Docker de l'application. Il contient les instructions nécessaires pour installer, construire et exécuter l'application.

4. Peut-on remplacer GitLab CI par Jenkins ? Expliquer d'abord le rôle de Jenkins

Jenkins est un outil open source qui permet d'automatiser les tâches comme les tests, le build et le déploiement.

Oui, on peut remplacer GitLab CI par Jenkins. On utilise un fichier Jenkinsfile à la place de .gitlab-ci.yml.

5. C'est quoi le rôle de Kubernetes ? Quelle est la relation avec Dockerfile ?

Kubernetes est un outil qui permet de gérer les conteneurs. Il permet de les démarrer, les arrêter, les redémarrer en cas de problème et gérer leur nombre.

La relation est :

Dockerfile → Image Docker → Docker Hub → Kubernetes → Conteneurs.

Kubernetes utilise l'image Docker pour créer les conteneurs. Il n'utilise pas directement le Dockerfile.

6. Quel est l'équivalent du GitLab Runner dans Jenkins ?

L'équivalent du GitLab Runner dans Jenkins est Jenkins Agent (Node).

Le Controller organise le pipeline et l'Agent exécute les différentes étapes après un Push ou une Merge Request.

7. Donner les commandes Docker les plus utilisées et expliquer Image, Conteneur et Docker Hub

Les commandes Docker les plus utilisées :

- `docker --version` : afficher la version de Docker.
- `docker pull` : télécharger une image.
- `docker images` : afficher les images.
- `docker build -t nom .` : construire une image.
- `docker run -d -p 8080:80 nom` : lancer un conteneur.
- `docker ps` : afficher les conteneurs actifs.
- `docker ps -a` : afficher tous les conteneurs.
- `docker stop nom` : arrêter un conteneur.
- `docker start nom` : démarrer un conteneur.
- `docker rm nom` : supprimer un conteneur.
- `docker rmi nom` : supprimer une image.
- `docker push` : envoyer une image vers Docker Hub.

Définitions :

- Image : c'est un modèle qui contient l'application et ses dépendances.
- Conteneur : c'est une instance d'une image qui permet d'exécuter l'application.
- Docker Hub : c'est une plateforme en ligne qui permet de stocker et partager les images Docker.