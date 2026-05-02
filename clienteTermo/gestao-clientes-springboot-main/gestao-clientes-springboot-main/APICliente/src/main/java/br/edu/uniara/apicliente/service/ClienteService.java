package br.edu.uniara.apicliente.service;

import br.edu.uniara.apicliente.model.Cliente;
import br.edu.uniara.apicliente.repository.ClienteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;

    public ClienteService(ClienteRepository clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    public Cliente inserir(Cliente cliente) {
        return clienteRepository.save(cliente);
    }

    public List<Cliente> consultarTodos() {
        return clienteRepository.findAll();
    }
}
