package com.lanchonete.lanche.repository;

import com.lanchonete.lanche.model.Produtos;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProdutoRepository extends JpaRepository<Produtos, Long> {
    Optional<Produtos> findByNomeProduto(String produto);
}
