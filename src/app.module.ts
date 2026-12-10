import { Module } from '@nestjs/common';
import { ConvidadosModule } from './convidados/convidados.module';
import { LivrosModule } from './livros/livros.module';

@Module({
  imports: [ConvidadosModule, LivrosModule],
})
export class AppModule {}