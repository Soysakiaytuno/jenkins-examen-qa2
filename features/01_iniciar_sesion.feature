Feature: Inicio de sesión en la aplicación Tienda QA

  @login
  Scenario: Iniciar sesión con un usuario válido para acceder a la aplicación
    Given la aplicación Tienda QA está abierta en la pantalla de inicio de sesión
    When inicio sesión con el usuario "cnueva" y la contraseña "Tienda123!"
    Then debería acceder correctamente a la aplicación
