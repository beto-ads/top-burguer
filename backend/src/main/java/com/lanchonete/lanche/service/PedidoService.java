package com.lanchonete.lanche.service;

import com.lanchonete.lanche.model.*;
import com.lanchonete.lanche.repository.PedidosRepository;
import com.lanchonete.lanche.repository.ProdutoRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class PedidoService {
    private final PedidosRepository pedidosRepository;
    private final ProdutoRepository produtoRepository;
    public PedidoService(PedidosRepository pedidosRepository, ProdutoRepository produtoRepository){
        this.pedidosRepository = pedidosRepository;
        this.produtoRepository = produtoRepository;
    }

    public Pedidos gerenciarPedidos(List<ItemPedidos> itemPedidos, String nomeCliente, String enderecoCliente){
       Pedidos pedidos = new Pedidos();

       if (nomeCliente == null || nomeCliente.isBlank()){
          throw new IllegalArgumentException("O campo nome não poder ser vazio");
       }
        pedidos.setNomeCliente(nomeCliente);
        pedidos.setEnderecoCliente(enderecoCliente);

        for (ItemPedidos item: itemPedidos){
            pedidos.adicionarItems(item);
        }

        return pedidosRepository.save(pedidos);
    }

    public List<Pedidos> listarPedidos(){
        return pedidosRepository.findAll();
    }

    public Pedidos atualizarPedido(Long id, List<ItemPedidos> novosItens){

        Pedidos pedidoExistente = pedidosRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Pedido não encontrado"));
        pedidoExistente.getItems().clear();

        List<ItemPedidos> listaDeItensAtualizada = new ArrayList<>();

        for (ItemPedidos itemPedidoAtualizado : novosItens ){

            Produtos buscarProdutoNoBanco = produtoRepository.findByNomeProduto(itemPedidoAtualizado.nomeItems())
                            .orElseThrow(() -> new IllegalArgumentException("Produto " + itemPedidoAtualizado.nomeItems() + " não cadastrado no cardápio"));

            ItemPedidos itemSeguro = new ItemPedidos(buscarProdutoNoBanco.getNomeProduto(),
                    buscarProdutoNoBanco.getPrecoProduto(),
                    itemPedidoAtualizado.quantidade(),
                    itemPedidoAtualizado.observacao());

            listaDeItensAtualizada.add(itemSeguro);

        }
        pedidoExistente.setItems(listaDeItensAtualizada);
        return pedidosRepository.save(pedidoExistente);
    }

    public void deletar(Long id){
        Pedidos procurarParaDeletar = pedidosRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Nenhum pedido encontrado"));
        pedidosRepository.deleteById(id);
    }
}
