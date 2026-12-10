Feature: Registro de usuario y compra
  Como visitante de Tienda QA
  Quiero registrarme como nuevo usuario
  Para comprar un producto y recibirlo dentro de 3 días

  Background:
    Given que estoy en la pantalla de inicio de sesión

  @registro @compra3dias
  Scenario: Registrar un nuevo usuario y comprar con entrega dentro de 3 días
    When registro un nuevo usuario de tipo "Cliente"
    And inicio sesión con el nuevo usuario
    Then debería ver el catálogo de productos
    When abro la ficha del producto "PR004"
    Then debería ver la ficha del producto "PR004" con el nombre "Set de ollas Cobre Claro"
    When agrego el producto al carrito
    Then debería ver la confirmación de producto agregado al carrito
    When voy al carrito de compra
    Then debería ver el producto "PR004" en el carrito
    When continúo con el pedido
    And completo los datos de entrega con la dirección "Av. Siempre Viva 742" y la zona "Barrio Cristal"
    And elijo como fecha de entrega dentro de 3 días en el turno "Tarde"
    And confirmo el pedido
    Then debería ver el pedido registrado con la fecha de entrega elegida
