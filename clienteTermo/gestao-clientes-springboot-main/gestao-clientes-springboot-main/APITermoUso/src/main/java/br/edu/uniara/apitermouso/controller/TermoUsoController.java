package br.edu.uniara.apitermouso.controller;

import br.edu.uniara.apitermouso.model.TermoUso;
import br.edu.uniara.apitermouso.service.TermoUsoService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/termos-uso")
@CrossOrigin(origins = "*")
public class TermoUsoController {

    private final TermoUsoService termoUsoService;

    public TermoUsoController(TermoUsoService termoUsoService) {
        this.termoUsoService = termoUsoService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TermoUso inserir(@RequestBody TermoUso termoUso) {
        return termoUsoService.inserir(termoUso);
    }

    @GetMapping
    public List<TermoUso> consultarTodos() {
        return termoUsoService.consultarTodos();
    }
}
