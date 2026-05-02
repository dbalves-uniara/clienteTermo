package br.edu.uniara.apicliente.controller;

import br.edu.uniara.apicliente.model.Cliente;
import br.edu.uniara.apicliente.service.ClienteService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/clientes")
@CrossOrigin(origins = "*")
public class ClienteController {

    private final ClienteService clienteService;

    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Cliente inserir(@RequestBody Cliente cliente) {
        return clienteService.inserir(cliente);
    }

    @GetMapping
    public List<Cliente> consultarTodos() {
        return clienteService.consultarTodos();
    }
}
