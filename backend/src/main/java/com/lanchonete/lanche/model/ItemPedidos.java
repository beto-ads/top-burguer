package com.lanchonete.lanche.model;

import jakarta.persistence.Embeddable;

@Embeddable
public record ItemPedidos(String nomeItems, double valorItems, int quantidade, String observacao) {
}
