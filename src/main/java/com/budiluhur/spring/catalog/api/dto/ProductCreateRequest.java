
package com.budiluhur.spring.catalog.api.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ProductCreateRequest {

    // Validasi ID produk
    @NotBlank(message = "ID produk wajib diisi")
    private String id;

    // Validasi nama produk
    @NotBlank(message = "Nama produk tidak boleh kosong")
    private String name;

    // Validasi harga produk
    @NotNull(message = "Harga produk wajib diisi")
    @Min(value = 1000, message = "Harga minimal Rp 1.000")
    private Double price;

    // Getter dan Setter ID
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    // Getter dan Setter Nama
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    // Getter dan Setter Harga
    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }
}
