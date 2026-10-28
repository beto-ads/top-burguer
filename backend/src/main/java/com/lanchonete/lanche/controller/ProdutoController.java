package com.lanchonete.lanche.controller;

import com.lanchonete.lanche.model.Produtos;
import com.lanchonete.lanche.repository.ProdutoRepository;
import com.lanchonete.lanche.service.ArmazenamentoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*")
public class ProdutoController {
    private final ProdutoRepository produtoRepository;
    private final ArmazenamentoService armazenamentoService;
    public ProdutoController(ProdutoRepository produtoRepository, ArmazenamentoService armazenamentoService) {
        this.produtoRepository = produtoRepository;
        this.armazenamentoService = armazenamentoService;
    }

    @PostMapping
    public ResponseEntity<Produtos> cadastarProduto(@RequestBody Produtos produtos){
        Produtos produtosSalvos = produtoRepository.save(produtos);

        return ResponseEntity.status(HttpStatus.CREATED).body(produtosSalvos);
    }

    public record ImagemResponse(String nomeArquivo){}

    @PostMapping("/upload")
    public ImagemResponse uploadImagem(@RequestParam("arquivo")MultipartFile arquivo){
        String nomeArquivo = armazenamentoService.salvar(arquivo);
        return new  ImagemResponse(nomeArquivo);
    }

    @GetMapping
    public ResponseEntity<List<Produtos>> listarProdutoCadastrado(){
        List<Produtos> produtos = produtoRepository.findAll();

        return ResponseEntity.ok(produtos);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Produtos> atualizarProduto(@PathVariable Long id, @RequestBody Produtos produtosAtualizado){
        return produtoRepository.findById(id).map(produtosExistente ->{

            produtosExistente.setNomeProduto(produtosAtualizado.getNomeProduto());
            produtosExistente.setPrecoProduto(produtosAtualizado.getPrecoProduto());
            produtosExistente.setDescricaoProduto(produtosAtualizado.getDescricaoProduto());
            produtosExistente.setCategoriaProduto(produtosAtualizado.getCategoriaProduto());
            produtosExistente.setImagemProduto(produtosAtualizado.getImagemProduto());

            Produtos produtosSalvo = produtoRepository.save(produtosExistente);

            return ResponseEntity.ok(produtosSalvo);

        })
        .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarProduto(@PathVariable Long id){
        if (!produtoRepository.existsById(id)){
            return ResponseEntity.notFound().build();
        }

        produtoRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
