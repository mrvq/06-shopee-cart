//quais ações meu carrinho pode fazer?

import item from "./item";

//casos de uso do carrinho de compras
// -> adicionar item
// -> remover item
// -> listar itens
// -> calcular total
// -> calcular subtotal de cada item

async function addItem(userCart, item) {
  userCart.push(item);
  return userCart;
}

async function deleteItem(userCart, name) {
  const itemIndex = userCart.findIndex((item) => item.id === name);
  if (itemIndex !== -1) {
    userCart.splice(itemIndex, 1);
  }
  return userCart;
}
//diminuir quantidade de um item
async function removerItems(userCart, index) {
  userCart.splice(index, 1);
  return userCart;
}

//calcular o total do carrinho
async function calculateTotal(userCart) {
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(result);
}
