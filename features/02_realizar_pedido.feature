Feature: Compra y confirmación de pedido con 5 días de entrega

  Background:
    Given la aplicación Tienda QA está abierta en la pantalla de inicio de sesión

  @pedido
  Scenario: Ingresar a la aplicación, agregar un producto al carrito y confirmar el pedido con 5 días de entrega
    When inicio sesión con el usuario "cnueva" y la contraseña "Tienda123!"
    And abro la ficha del producto "Lámpara de mesa Brisa"
    And agrego el producto al carrito
    And voy al carrito de compras
    And continúo con el pedido
    And confirmo el pedido con 5 días de entrega
    Then el pedido debería quedar confirmado en mis pedidos
