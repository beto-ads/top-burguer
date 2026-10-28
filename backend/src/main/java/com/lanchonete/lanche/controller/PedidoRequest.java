package com.lanchonete.lanche.controller;

import com.lanchonete.lanche.model.ItemPedidos;

import java.util.List;

public record PedidoRequest(List<ItemPedidos> itemPedidos, String nomeCliente, String enderecoCliente) {
}
