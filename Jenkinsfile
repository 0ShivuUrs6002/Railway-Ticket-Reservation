pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                echo 'Downloading Railway Reservation source code'
                checkout scm
            }
        }
        stage('Build') {
            steps {
                echo 'Starting application build'
                sh '''
                    test -f index.html
                    test -f style.css
                    test -f script.js
                    echo Application files verified successfully
                '''
            }
        }
        stage('Test') {
            steps {
                echo 'Testing application files'
                sh '''
                    grep -qi "<html" index.html
                    grep -q "bookingForm" index.html
                    grep -q "addEventListener" script.js
                    echo All basic validation tests passed
                '''
            }
        }
        stage('Package') {
            steps {
                echo 'Creating application package'
                sh '''
                    rm -f railway-reservation.zip
                    zip -q railway-reservation.zip index.html style.css script.js
                    ls -l railway-reservation.zip
                '''
            }
        }
    }
    post {
        success {
            echo 'Railway Reservation Build Successful!'
        }
        failure {
            echo 'Railway Reservation Build Failed!'
        }
    }
}
