package com.meuprojetoLogisc.backend.controller;

import com.meuprojetoLogisc.backend.entity.Venda;
import com.meuprojetoLogisc.backend.entity.Product; 
import com.meuprojetoLogisc.backend.repository.VendaRepository;
import com.meuprojetoLogisc.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/vendas")
@CrossOrigin(origins = "*")
public class VendaController {

    @Autowired
    private VendaRepository vendaRepository;

    @Autowired
    private ProductRepository ProductRepository;

    @GetMapping
    public List<Venda> listarTodas() { 
        return vendaRepository.findAll(); 
    }

    @PostMapping
    public Venda salvarVenda(@RequestBody Venda novaVenda) {
        // Busca o produto pelo nome
        Product produto = ProductRepository.findAll().stream()
                .filter(p -> p.getNome().equalsIgnoreCase(novaVenda.getProduto()))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Produto não encontrado no estoque"));

        // Valida estoque
        if (produto.getQuantidade() < novaVenda.getQuantidade()) {
            throw new RuntimeException("Estoque insuficiente!");
        }

        // Subtrai do estoque
        produto.setQuantidade(produto.getQuantidade() - novaVenda.getQuantidade());
        ProductRepository.save(produto);

        // Salva a venda
        return vendaRepository.save(novaVenda);
    }
}