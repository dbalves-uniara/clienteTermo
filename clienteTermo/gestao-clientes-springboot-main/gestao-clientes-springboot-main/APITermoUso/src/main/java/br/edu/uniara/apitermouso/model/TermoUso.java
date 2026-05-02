package br.edu.uniara.apitermouso.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Document(collection = "termos_uso")
public class TermoUso {

    @Id
    private String id;
    private String descricao;
    private LocalDate data;
    private boolean status;

    public TermoUso() {
    }

    public TermoUso(String id, String descricao, LocalDate data, boolean status) {
        this.id = id;
        this.descricao = descricao;
        this.data = data;
        this.status = status;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public LocalDate getData() {
        return data;
    }

    public void setData(LocalDate data) {
        this.data = data;
    }

    public boolean isStatus() {
        return status;
    }

    public void setStatus(boolean status) {
        this.status = status;
    }
}
