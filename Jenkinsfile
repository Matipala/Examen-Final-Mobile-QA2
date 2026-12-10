pipeline {
    agent any
    tools { nodejs 'NodeJS24' }          // Manage Jenkins > Tools > NodeJS (mismo nombre que en clase)
    options { timestamps() }

    stages {
        stage('Validar herramientas') {
            steps {
                sh 'node --version && npm --version'
            }
        }

        stage('Instalar dependencias') {
            steps {
                sh '''
                    if [ -f package-lock.json ]; then npm ci; else npm install; fi
                '''
            }
        }

        stage('Limpiar resultados anteriores') {
            steps {
                sh 'npm run clean:allure'
            }
        }

        stage('Ejecutar pruebas en BrowserStack') {
            steps {
                // Credencial "Username with password" con ID browserstack-qa2
                withCredentials([usernamePassword(credentialsId: 'browserstack-qa2',
                                                  usernameVariable: 'BROWSERSTACK_USERNAME',
                                                  passwordVariable: 'BROWSERSTACK_ACCESS_KEY')]) {
                    // 1) sube el APK y obtiene bs://...  2) corre las pruebas con esa app
                    sh '''
                        export BROWSERSTACK_APP_URL=$(sh scripts/subir-apk-browserstack.sh)
                        npm run test:browserstack
                    '''
                }
            }
        }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {
                    allure([
                        includeProperties: false,
                        jdk: '',
                        commandline: 'Allure',      // Manage Jenkins > Tools > Allure Commandline
                        results: [[path: 'allure-results']]
                    ])
                } else {
                    echo 'No se generaron resultados Allure.'
                }
            }
            archiveArtifacts artifacts: 'allure-results/**', allowEmptyArchive: true
        }
    }
}
