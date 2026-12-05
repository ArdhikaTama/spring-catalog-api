
package com.budiluhur.spring.catalog.api.controller;

import com.budiluhur.spring.catalog.api.dto.ProductCreateRequest;
import com.budiluhur.spring.catalog.api.model.Product;
import com.budiluhur.spring.catalog.api.service.ProductService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    // Constructor Injection
    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // Mengambil seluruh data produk
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {

        List<Product> products = productService.getAllProducts();

        return ResponseEntity.ok(products);
    }

    // Mengambil produk berdasarkan ID
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(
            @PathVariable String id) {

        Product product = productService.getProductById(id);

        return ResponseEntity.ok(product);
    }

    // Menambahkan produk baru dengan validasi input
    @PostMapping
    public ResponseEntity<Product> createProduct(
            @Valid @RequestBody ProductCreateRequest request) {

        Product product = productService.createProduct(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(product);
    }
}
