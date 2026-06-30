package com.meuprojetoLogisc.backend.repository;

import com.meuprojetoLogisc.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}