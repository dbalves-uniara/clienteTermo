package br.edu.uniara.apitermouso.repository;

import br.edu.uniara.apitermouso.model.TermoUso;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TermoUsoRepository extends MongoRepository<TermoUso, String> {
}
