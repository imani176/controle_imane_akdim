# Contrôle - Imane Akdim

## Lancer le projet
    npm install
    npm run dev     (application)
    npm test        (tests)

Remarque : si l'API de l'énoncé ne répond pas, l'application lit les données de test (public/programme.json).

## Questions 1 à 3
1. sonar-project.properties : configuration de l'analyse SonarQube.
2. .gitlab-ci.yml : stages install, test, sonarqube, build, deploy.
3. Dockerfile : construit l'image de l'application (Node pour le build, Nginx pour l'affichage).

## 4. Peut-on remplacer GitLab CI par Jenkins ?
Jenkins est un serveur d'automatisation open source (CI/CD). Il exécute automatiquement
les tests, le build et le déploiement quand le code change.
Oui, on peut le remplacer : le fichier .gitlab-ci.yml devient un fichier Jenkinsfile
(voir le Jenkinsfile du projet). Le code peut rester sur GitLab.

## 5. Rôle de Kubernetes et relation avec le Dockerfile
Kubernetes gère les conteneurs sur un ou plusieurs serveurs : il les déploie, les redémarre
en cas de panne, augmente leur nombre selon la charge et répartit le trafic.
Relation : Dockerfile -> (docker build) -> image -> (docker push) -> Docker Hub
-> Kubernetes télécharge l'image et lance les conteneurs.
Kubernetes n'utilise pas directement le Dockerfile, il utilise l'image.

## 6. Équivalent du GitLab Runner dans Jenkins
C'est l'agent Jenkins (node). Le contrôleur Jenkins organise le pipeline et l'agent exécute
les stages. Après un push ou une merge request, GitLab prévient Jenkins avec un webhook
(il faut le configurer).

## 7. Docker
- Image : modèle en lecture seule qui contient l'application et ses dépendances.
- Conteneur : une instance en cours d'exécution (ou arrêtée) d'une image.
- Docker Hub : registre en ligne pour stocker et partager des images.

| Commande | Rôle |
|---|---|
| docker build -t nom . | Créer une image depuis le Dockerfile |
| docker images | Lister les images |
| docker run -d -p 8080:80 nom | Lancer un conteneur |
| docker ps / docker ps -a | Lister les conteneurs actifs / tous |
| docker stop ID / docker start ID | Arrêter / redémarrer |
| docker logs ID | Voir les journaux |
| docker exec -it ID sh | Entrer dans un conteneur |
| docker rm ID / docker rmi nom | Supprimer un conteneur / une image |
| docker login | Se connecter à Docker Hub |
| docker pull nom | Télécharger une image |
| docker push utilisateur/nom | Envoyer une image |
