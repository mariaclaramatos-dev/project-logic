package com.meuprojetoLogisc.backend.controller;

import com.meuprojetoLogisc.backend.entity.Fornecedor;
import com.meuprojetoLogisc.backend.repository.FornecedorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/fornecedores")
@CrossOrigin(origins = "*")
public class FornecedorController {

    @Autowired
    private FornecedorRepository repository;

    @GetMapping
    public List<Fornecedor> listarTodos() { return repository.findAll(); }

    @PostMapping
    public Fornecedor salvarFornecedor(@RequestBody Fornecedor novoFornecedor) {
        return repository.save(Objects.requireNonNull(novoFornecedor));
    }
}