Feature: Registro de nuevo usuario y confirmación de pedido con 5 días de entrega

  Background:
    Given la aplicación Tienda QA está abierta en la pantalla de inicio de sesión

  @registroPedido
  Scenario: Crear un nuevo usuario y completar un pedido con 5 días de entrega
    When creo un nuevo usuario en la pantalla de registro
    And inicio sesión con el nuevo usuario creado
    Then el nuevo usuario debería quedar registrado e ingresar a la aplicación
    When abro la ficha del producto "Lámpara de mesa Brisa"
    And agrego el producto al carrito
    And voy al carrito de compras
    And continúo con el pedido
    And confirmo el pedido con 5 días de entrega
    Then el pedido debería quedar confirmado en mis pedidos
