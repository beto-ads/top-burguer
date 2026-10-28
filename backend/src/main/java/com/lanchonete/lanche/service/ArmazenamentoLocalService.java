package com.lanchonete.lanche.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class ArmazenamentoLocalService implements ArmazenamentoService{

    @Value("${app.upload.dir}")
    private String diretorioUpload;

    public String salvar(MultipartFile arquivo){
        try{
            Path pastaDestino = Paths.get(diretorioUpload);
            Files.createDirectories(pastaDestino);

            String nomeOriginal = arquivo.getOriginalFilename();
            String extensao = nomeOriginal.substring(nomeOriginal.lastIndexOf('.'));
            String nomeArquivo = UUID.randomUUID() + extensao;

            Path caminhoCompleto = pastaDestino.resolve(nomeArquivo);
            Files.copy(arquivo.getInputStream(), caminhoCompleto);

            return  nomeArquivo;
        } catch (IOException erro) {
            throw new RuntimeException("Erro ao salvar o arquivo" + erro.getMessage());
        }
    }
}
