pipeline {
    agent any
    tools { nodejs 'node22' }  
    stages {
        stage('install') {
            steps { sh 'npm ci' }
        }
        stage('test') {
            steps { sh 'npm test' }
        }
        stage('sonarqube') {
            steps {
                
                withSonarQubeEnv('sonar') { sh 'sonar-scanner' }
            }
        }
        stage('build') {
            steps { sh 'npm run build' }
        }
        stage('deploy') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub',
                        usernameVariable: 'USER', passwordVariable: 'TOKEN')]) {
                    sh 'echo "$TOKEN" | docker login -u "$USER" --password-stdin'
                    sh 'docker build -t "$USER/imane-akdim:latest" .'
                    sh 'docker push "$USER/imane-akdim:latest"'
                }
            }
        }
    }
}
