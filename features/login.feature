Feature: Inicio de sesión en Tienda QA
  Como cliente de Tienda QA
  Quiero iniciar sesión con mi usuario
  Para acceder al catálogo de la aplicación

  Background:
    Given que estoy en la pantalla de inicio de sesión

  @login @loginExitoso
  Scenario: Iniciar sesión con un usuario válido
    When inicio sesión con el usuario "cnueva" y la contraseña "Tienda123!"
    Then debería ver el catálogo de productos
