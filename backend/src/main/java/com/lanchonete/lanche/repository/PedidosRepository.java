package com.lanchonete.lanche.repository;

import com.lanchonete.lanche.model.Pedidos;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PedidosRepository extends JpaRepository<Pedidos, Long> {
}
