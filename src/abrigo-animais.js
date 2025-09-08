class AbrigoAnimais {
  constructor() {
    this.animaisEPreferencias = {
      Rex: { especie: "cao", brinquedosFavoritos: ["RATO", "BOLA"] },
      Mimi: { especie: "gato", brinquedosFavoritos: ["BOLA", "LASER"] },
      Fofo: { especie: "gato", brinquedosFavoritos: ["BOLA", "RATO"] },
      Zero: { especie: "gato", brinquedosFavoritos: ["RATO", "BOLA"] },
      Bola: { especie: "cão", brinquedosFavoritos: ["CAIXA", "NOVELO"] },
      Bebe: { especie: "cão", brinquedosFavoritos: ["LASER", "RATO", "BOLA"] },
      Loco: { especie: "jabuti", brinquedosFavoritos: ["SKATE", "RATO"] },
    };
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    const pessoa1 = {
      brinquedosOferecidos: brinquedosPessoa1.split(','),
      contadorDeAnimais: 0,
    };
    const pessoa2 = {
      brinquedosOferecidos: brinquedosPessoa2.split(','),
      contadorDeAnimais: 0,
    };
    
    const ordemAnimaisList = ordemAnimais.split(',');
    const listaDeDonosAnimaisParaRetorno = [];

    let retorno = {};

    for (const animalNome of ordemAnimaisList) {
      if (!(animalNome in this.animaisEPreferencias)) {
        // Agora, este 'return' vai parar a função encontraPessoas inteira
        // e retornar o objeto de erro imediatamente.
        return { erro: "Animal inválido", lista: null };
      }
      
      if (animalNome === "Loco") {
        this.validaLocoParaPessoa(pessoa1, pessoa2, animalNome, listaDeDonosAnimaisParaRetorno);
      } else {
        this.validaAnimalParaPessoa(pessoa1, pessoa2, animalNome, listaDeDonosAnimaisParaRetorno);
      }
    }

    retorno = {
      lista: [...listaDeDonosAnimaisParaRetorno].sort(),
      erro: null
    }
    
    return retorno;
  }

  validaLocoParaPessoa(pessoa1, pessoa2, animalNome, listaDeDonos) {
    const loco = this.animaisEPreferencias[animalNome];

    const pessoa1TemBrinquedos = this.verificarBrinquedosSemOrdem(pessoa1.brinquedosOferecidos, loco.brinquedosFavoritos);
    const pessoa1PodeAdotar = pessoa1TemBrinquedos && pessoa1.contadorDeAnimais > 0 && pessoa1.contadorDeAnimais < 3;

    const pessoa2TemBrinquedos = this.verificarBrinquedosSemOrdem(pessoa2.brinquedosOferecidos, loco.brinquedosFavoritos);
    const pessoa2PodeAdotar = pessoa2TemBrinquedos && pessoa2.contadorDeAnimais > 0 && pessoa2.contadorDeAnimais < 3;
    if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
      listaDeDonos.push(`${animalNome} - abrigo`);
    } else if (pessoa1PodeAdotar) {
      listaDeDonos.push(`${animalNome} - pessoa 1`);
      pessoa1.contadorDeAnimais++;
    } else if (pessoa2PodeAdotar) {
      listaDeDonos.push(`${animalNome} - pessoa 2`);
      pessoa2.contadorDeAnimais++;
    } else {
      listaDeDonos.push(`${animalNome} - abrigo`);
    }
  }

  verificarBrinquedosSemOrdem(brinquedosOferecidos, brinquedosFavoritos) {
    return brinquedosFavoritos.every(brinquedoFavorito =>
      brinquedosOferecidos.includes(brinquedoFavorito)
    );
  }

  validaAnimalParaPessoa(pessoa1, pessoa2, animalNome, listaDeDonos) {
    const animal = this.animaisEPreferencias[animalNome];

    const pessoa1PodeAdotar = this.verificaBrinquedosNaOrdem(pessoa1, animal.brinquedosFavoritos);
    const pessoa2PodeAdotar = this.verificaBrinquedosNaOrdem(pessoa2, animal.brinquedosFavoritos);
    if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
      listaDeDonos.push(`${animalNome} - abrigo`);
    } else if (pessoa1PodeAdotar) {
      listaDeDonos.push(`${animalNome} - pessoa 1`);
      pessoa1.contadorDeAnimais++;
      if (animal.especie === "gato") {
        this.retirarBrinquedosDoGato(pessoa1, animal);
      }
    } else if (pessoa2PodeAdotar) {
      listaDeDonos.push(`${animalNome} - pessoa 2`);
      pessoa2.contadorDeAnimais++;
      if (animal.especie === "gato") {
        this.retirarBrinquedosDoGato(pessoa2, animal);
      }
    } else {
      listaDeDonos.push(`${animalNome} - abrigo`);
    }
  }
  
  verificaBrinquedosNaOrdem(pessoa, brinquedosFavoritosDoAnimal) {
    if (pessoa.contadorDeAnimais >= 3) {
      return false;
    }

    let indiceFavorito = 0;
    for (const brinquedoOferecido of pessoa.brinquedosOferecidos) {
      if (indiceFavorito < brinquedosFavoritosDoAnimal.length && brinquedoOferecido === brinquedosFavoritosDoAnimal[indiceFavorito]) {
        indiceFavorito++;
      }
    }

    return indiceFavorito === brinquedosFavoritosDoAnimal.length;
  }

  retirarBrinquedosDoGato(pessoa, animal) {
    pessoa.brinquedosOferecidos = pessoa.brinquedosOferecidos.filter(brinquedo => 
      !animal.brinquedosFavoritos.includes(brinquedo)
    );
  }
}
export { AbrigoAnimais as AbrigoAnimais };