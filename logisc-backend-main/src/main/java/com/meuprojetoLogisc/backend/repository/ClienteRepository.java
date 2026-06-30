package com.meuprojetoLogisc.backend.repository;

import com.meuprojetoLogisc.backend.entity.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {}