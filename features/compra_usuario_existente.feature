Feature: Compra con un usuario existente
  Como cliente registrado de Tienda QA
  Quiero comprar un producto desde su ficha
  Para recibirlo dentro de 5 días

  Background:
    Given que estoy en la pantalla de inicio de sesión

  @compra @compra5dias
  Scenario: Comprar un producto con entrega dentro de 5 días
    Given inicio sesión con el usuario "cnueva" y la contraseña "Tienda123!"
    And debería ver el catálogo de productos
    When abro la ficha del producto "PR003"
    Then debería ver la ficha del producto "PR003" con el nombre "Lámpara de mesa Brisa"
    When agrego el producto al carrito
    Then debería ver la confirmación de producto agregado al carrito
    When voy al carrito de compra
    Then debería ver el producto "PR003" en el carrito
    When continúo con el pedido
    And completo los datos de entrega con la dirección "Calle Falsa 123" y la zona "Villa Aurora"
    And elijo como fecha de entrega dentro de 5 días en el turno "Mañana"
    And confirmo el pedido
    Then debería ver el pedido registrado con la fecha de entrega elegida
