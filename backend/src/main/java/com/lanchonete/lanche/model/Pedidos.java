package com.lanchonete.lanche.model;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "pedidos")
public class Pedidos{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @ElementCollection
    @CollectionTable(name = "pedido_itens", joinColumns = @JoinColumn(name = "pedido_id"))
    private List<ItemPedidos> items;

    @Column(nullable = false)
    private String nomeCliente;
    private String enderecoCliente;
    private LocalDateTime dataHora;

    public Pedidos() {
        this.items = new ArrayList<>();
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public List<ItemPedidos> getItems() {
        return this.items;
    }

    public void setItems(List<ItemPedidos> items) {
        this.items = items;
    }

    public String getNomeCliente() {
        return nomeCliente;
    }

    public void setNomeCliente(String nomeCliente) {
        this.nomeCliente = nomeCliente;
    }

    public String getEnderecoCliente() {
        return enderecoCliente;
    }

    public void setEnderecoCliente(String enderecoCliente) {
        this.enderecoCliente = enderecoCliente;
    }

    public LocalDateTime getDataHora() {
        return dataHora;
    }

    @PrePersist
    public void registrarDataHora(){
        this.dataHora = LocalDateTime.now();
    }

    public void adicionarItems(ItemPedidos items) {

        if (items.nomeItems() == null || items.nomeItems().isBlank()) {
            throw new IllegalArgumentException("OBRIGATÓRIO PREENCHER NOME DO PRODUTO");
        }
        if (items.valorItems() <= 0) {
            throw new IllegalArgumentException("VALOR DO PRDOUTO DEVE SER MAIOR QUE 0");
        }

        this.items.add(items);
    }

    public double getTotal(){
        double total = 0.0;
        for (int i = 0; i < items.size(); i++){
            double subtotal = items.get(i).valorItems() * items.get(i).quantidade();
            total += subtotal;
        }
        return total;
    }

    @Override
    public String toString() {
        return " Produto: " + items;
    }
}



