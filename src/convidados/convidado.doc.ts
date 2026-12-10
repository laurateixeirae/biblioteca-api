import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ConvidadoDoc {
  @ApiProperty({ example: 'Maria Silva', description: 'Nome do convidado' })
  nome: string;

  @ApiProperty({ example: 25, description: 'Idade do convidado' })
  idade: number;

  @ApiProperty({ example: 'maria@email.com', description: 'E-mail do convidado' })
  email: string;

  @ApiPropertyOptional({ example: '51999999999', description: 'Telefone do convidado' })
  telefone?: string;
}