package com.lanchonete.lanche.service;

import org.springframework.web.multipart.MultipartFile;

public interface ArmazenamentoService {
    String salvar(MultipartFile arquivo);
}
