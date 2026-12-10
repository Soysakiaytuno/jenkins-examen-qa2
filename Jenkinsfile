pipeline {
    agent any

    environment {
        // Configurar estas credenciales en Jenkins -> Manage Jenkins -> Credentials
        BROWSERSTACK_USERNAME   = credentials('browserstack-username')
        BROWSERSTACK_ACCESS_KEY = credentials('browserstack-access-key')
        BROWSERSTACK_APP_ID     = credentials('browserstack-app-id')
        BROWSERSTACK_DEVICE     = 'Google Pixel 8'
        BROWSERSTACK_OS_VERSION = '14.0'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Clonando repositorio jenkins-examen-qa2...'
                git branch: 'main', url: 'https://github.com/Soysakiaytuno/jenkins-examen-qa2.git'
            }
        }

        stage('Instalar Dependencias') {
            steps {
                echo 'Instalando dependencias de Node.js...'
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                    } else {
                        bat 'npm ci'
                    }
                }
            }
        }

        stage('Ejecutar Pruebas Móviles en BrowserStack') {
            steps {
                echo 'Ejecutando suite Cucumber + Appium en BrowserStack...'
                script {
                    if (isUnix()) {
                        sh 'npm run clean:allure && npm run wdio:bs'
                    } else {
                        bat 'npm run clean:allure && npm run wdio:bs'
                    }
                }
            }
        }
    }

    post {
        always {
            echo 'Generando y publicando reporte Allure...'
            script {
                if (isUnix()) {
                    sh 'npm run allure:generate || true'
                } else {
                    bat 'npm run allure:generate || exit /b 0'
                }
            }

            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'allure-report',
                reportFiles: 'index.html',
                reportName: 'Reporte Allure - Tienda QA Movil'
            ])

            cleanWs()
        }
        success {
            echo '¡Todas las pruebas móviles en BrowserStack pasaron exitosamente!'
        }
        failure {
            echo 'Falló alguna prueba móvil o etapa del pipeline.'
        }
    }
}
