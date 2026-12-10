
import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Query,
  BadRequestException,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';

import { ConvidadosService } from './convidados.service';
import { ConvidadoDoc } from './convidado.doc';

import {
  convidadoSchema,
  atualizarConvidadoSchema,
} from './convidados.schema';

@ApiTags('convidados')
@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  @Get()
  @ApiOperation({ summary: 'Lista convidados' })
  listar(@Query('nome') nome?: string) {
    const convidados = this.service.listar();

    return nome
      ? convidados.filter((c) =>
          c.nome?.toLowerCase().includes(nome.toLowerCase()),
        )
      : convidados;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca convidado por ID' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.buscar(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cadastra convidado' })
  @ApiResponse({ status: 201, description: 'Criado' })
  @ApiBody({ type: ConvidadoDoc })
  criar(@Body() dados: any) {
    const resultado = convidadoSchema.safeParse(dados);

    if (!resultado.success) {
      throw new BadRequestException(
        resultado.error.issues.map((erro) => ({
          campo: erro.path.join('.'),
          mensagem: erro.message,
        })),
      );
    }

    return this.service.criar(resultado.data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualiza convidado' })
  @ApiBody({ type: ConvidadoDoc })
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: any,
  ) {
    const resultado = convidadoSchema.safeParse(dados);

    if (!resultado.success) {
      throw new BadRequestException(
        resultado.error.issues.map((erro) => ({
          campo: erro.path.join('.'),
          mensagem: erro.message,
        })),
      );
    }

    return this.service.atualizar(id, resultado.data);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza parcialmente convidado' })
  @ApiBody({ type: ConvidadoDoc })
  atualizarParcial(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: any,
  ) {
    const resultado = atualizarConvidadoSchema.safeParse(dados);

    if (!resultado.success) {
      throw new BadRequestException(
        resultado.error.issues.map((erro) => ({
          campo: erro.path.join('.'),
          mensagem: erro.message,
        })),
      );
    }

    return this.service.atualizar(id, resultado.data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove convidado' })
  remover(@Param('id', ParseIntPipe) id: number) {
    return this.service.remover(id);
  }
}
