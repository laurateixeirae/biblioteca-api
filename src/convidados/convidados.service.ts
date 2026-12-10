
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ConvidadosService {
  private convidados: any[] = [];
  private idAtual = 1;

  listar() {
    return this.convidados;
  }

  buscar(id: number) {
    const convidado = this.convidados.find((c) => c.id === id);

    if (!convidado) {
      throw new NotFoundException('Convidado não encontrado');
    }

    return convidado;
  }

  criar(dados: any) {
    const convidado = { id: this.idAtual++, ...dados };
    this.convidados.push(convidado);
    return convidado;
  }

  atualizar(id: number, dados: any) {
    const convidado = this.buscar(id);
    Object.assign(convidado, dados);
    return convidado;
  }

  remover(id: number) {
    this.buscar(id);
    this.convidados = this.convidados.filter((c) => c.id !== id);
  }
}
