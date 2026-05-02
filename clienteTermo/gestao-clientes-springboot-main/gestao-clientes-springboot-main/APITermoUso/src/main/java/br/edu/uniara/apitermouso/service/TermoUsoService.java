package br.edu.uniara.apitermouso.service;

import br.edu.uniara.apitermouso.model.TermoUso;
import br.edu.uniara.apitermouso.repository.TermoUsoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TermoUsoService {

    private final TermoUsoRepository termoUsoRepository;

    public TermoUsoService(TermoUsoRepository termoUsoRepository) {
        this.termoUsoRepository = termoUsoRepository;
    }

    public TermoUso inserir(TermoUso termoUso) {
        return termoUsoRepository.save(termoUso);
    }

    public List<TermoUso> consultarTodos() {
        return termoUsoRepository.findAll();
    }
}
