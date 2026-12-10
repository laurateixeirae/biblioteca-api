
import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { LivrosService } from './livros.service';

@ApiTags('livros')
@Controller('livros')
export class LivrosController {
  constructor(private readonly service: LivrosService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todos os livros' })
  listar() {
    return this.service.listar();
  }
}
