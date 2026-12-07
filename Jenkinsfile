
pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'shayan7773/shayan-portfolio'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Validate Files') {
            steps {
                sh '''
                    test -f index.html
                    test -f styles.css
                    test -f app.js
                    test -f Dockerfile

                    echo "All required files are present."
                '''
            }
        }

        stage('Check Docker Connection') {
            steps {
                sh 'docker version'
            }
        }

        stage('Build and Publish Docker Image') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKERHUB_USERNAME',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x

                        echo "$DOCKERHUB_TOKEN" | docker login \
                            --username "$DOCKERHUB_USERNAME" \
                            --password-stdin

                        docker build \
                            -t ${DOCKER_IMAGE}:jenkins-${BUILD_NUMBER} \
                            -t ${DOCKER_IMAGE}:latest .

                        docker push ${DOCKER_IMAGE}:jenkins-${BUILD_NUMBER}
                        docker push ${DOCKER_IMAGE}:latest

                        docker logout || true
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'Jenkins pipeline completed successfully!'
        }

        failure {
            echo 'Jenkins pipeline failed. Check the console output.'
        }
    }
}
