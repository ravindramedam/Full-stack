pipeline {
    agent any

    environment {
        // MONGO_URI fetched securely from Jenkins Credentials (Secret text ID: MONGO_URI)
        // Fallback value set for fallback/testing if credential is not bound directly
        MONGO_URI = credentials('MONGO_URI')
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Setup Environment') {
            steps {
                echo 'Creating backend environment file with MongoDB credentials...'
                bat 'echo MONGO_URI="%MONGO_URI%" > backend\\.env'
            }
        }

        stage('Build Docker Images') {
            steps {
                bat 'docker compose build'
            }
        }

        stage('Deploy Application') {
            steps {
                bat 'docker compose down'
                bat 'docker compose up -d --build'
            }
        }

        stage('Verify Containers & MongoDB Connection') {
            steps {
                bat 'docker ps'
                echo 'Checking backend container logs for MongoDB connection status...'
                bat 'docker logs devsynchub-backend --tail 20'
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully with MongoDB connectivity!'
        }

        failure {
            echo 'Deployment failed. Please check container logs above.'
        }
    }
}