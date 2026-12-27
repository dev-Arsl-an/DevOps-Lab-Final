
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f inventory-container || true
                    docker run -d --name inventory-container --restart unless-stopped -p 3000:3000 inventory-api
                    docker ps
                '''
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the failed stage.'
        }
    }
}
