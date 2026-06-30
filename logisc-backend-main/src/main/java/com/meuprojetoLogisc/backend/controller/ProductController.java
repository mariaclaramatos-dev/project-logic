package com.meuprojetoLogisc.backend.controller;

import com.meuprojetoLogisc.backend.entity.Product;
import com.meuprojetoLogisc.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*")
public class ProductController {

    @Autowired
    private ProductRepository repository;

    @GetMapping
    public List<Product> listarTodos() {
        return repository.findAll();
    }

    @PostMapping
    public Product salvarProduto(@RequestBody @NonNull Product produtoNovo) {
        return repository.save(produtoNovo);
    }
}