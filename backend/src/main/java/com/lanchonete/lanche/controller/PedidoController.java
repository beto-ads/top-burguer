package com.lanchonete.lanche.controller;


import com.lanchonete.lanche.model.Pedidos;
import com.lanchonete.lanche.service.PedidoService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RequestMapping("/pedidos")
@CrossOrigin(origins = "*")
@RestController
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService){
        this.pedidoService = pedidoService;
    }

    public record PedidoResponse(Long id, String totalProdutos, double valorTotal){}


    @PostMapping
    public PedidoResponse enviarPedidos(@RequestBody PedidoRequest dados){
        Pedidos pedidos = pedidoService.gerenciarPedidos(dados.itemPedidos(), dados.nomeCliente(), dados.enderecoCliente()) ;
        return new PedidoResponse(pedidos.getId(), pedidos.toString(), pedidos.getTotal());
    }

    @GetMapping
    public List<Pedidos> buscarPedidos(){
        return pedidoService.listarPedidos();
    }

    // @PathVariable( Variavel do caminho da URL)
    @PutMapping("/{id}")
    public ResponseEntity<PedidoResponse> atualizarPedido(@PathVariable Long id, @RequestBody PedidoRequest dados){
        Pedidos pedidos = pedidoService.atualizarPedido(id, dados.itemPedidos());
        PedidoResponse resposta = new PedidoResponse(
                pedidos.getId(),
                pedidos.toString(),
                pedidos.getTotal()       );
       // Devolve o status HTTP 200 OK com o corpo do JSON de resposta
        return ResponseEntity.ok(resposta);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarPedido(@PathVariable Long id){
        pedidoService.deletar(id);
        return ResponseEntity.noContent().build();
    }
}
