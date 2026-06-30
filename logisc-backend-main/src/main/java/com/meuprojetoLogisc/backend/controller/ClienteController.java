package com.meuprojetoLogisc.backend.controller;

import com.meuprojetoLogisc.backend.entity.Cliente;
import com.meuprojetoLogisc.backend.repository.ClienteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/clientes")
@CrossOrigin(origins = "*")
public class ClienteController {

    @Autowired
    private ClienteRepository repository;

    @GetMapping
    public List<Cliente> listarTodos() { return repository.findAll(); }

    @PostMapping
    public Cliente salvarCliente(@RequestBody Cliente novoCliente) {
        return repository.save(Objects.requireNonNull(novoCliente));
    }
}