package com.meuprojetoLogisc.backend.controller;

import com.meuprojetoLogisc.backend.entity.User;
import com.meuprojetoLogisc.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.lang.NonNull;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository repository;

    @GetMapping
    public List<User> listarTodos() {
        return repository.findAll();
    }

    @PostMapping
    public @NonNull User salvarUsuario(@RequestBody @NonNull User novoUsuario) {
        return repository.save(novoUsuario);
    }
}