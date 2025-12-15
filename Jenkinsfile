pipeline {
    agent any   // Runs on any available Jenkins agent

    stages {
        stage('Build') {
            steps {
                echo 'Building the project...'
                sh 'ls -la'   // Linux/macOS
                // For Windows use:
                // bat 'dir'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests...'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying...'
            }
        }
    }
}
