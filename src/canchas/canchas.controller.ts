import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { CanchasService } from './canchas.service';

@Controller('canchas')
export class CanchasController {
  constructor(private readonly canchasService: CanchasService) {}

  // Convierte y valida que el ID de la ruta sea un número entero positivo (si no, 400)
  private validarIdNumerico(idParam: string): number {
    const id = Number(idParam);
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException(`El id "${idParam}" debe ser numérico`);
    }
    return id;
  }

  /**
   * Método: GET
   * Ruta: /canchas (opcional ?deporte=futbol|voley|basquet)
   * Códigos posibles: 200 OK
   */
  @Get()
  listar(@Query('deporte') deporte?: string) {
    return this.canchasService.listarCanchas(deporte);
  }

  /**
   * Método: GET
   * Ruta: /canchas/:id
   * Códigos posibles: 200 OK | 400 Bad Request (id no numérico) | 404 Not Found (cancha no existe)
   */
  @Get(':id')
  obtenerUna(@Param('id') idParam: string) {
    const id = this.validarIdNumerico(idParam);
    return this.canchasService.obtenerCanchaPorId(id);
  }

  /**
   * Método: GET
   * Ruta: /canchas/:id/reservas (opcional ?fecha=AAAA-MM-DD)
   * Códigos posibles: 200 OK | 400 Bad Request | 404 Not Found
   */
  @Get(':id/reservas')
  listarReservas(
    @Param('id') idParam: string,
    @Query('fecha') fecha?: string,
  ) {
    const id = this.validarIdNumerico(idParam);
    return this.canchasService.obtenerReservasDeCancha(id, fecha);
  }

  /**
   * Método: POST
   * Ruta: /canchas/:id/reservas
   * Códigos posibles: 201 Created (con cabecera Location) | 400 Bad Request | 404 Not Found | 409 Conflict (horario ocupado)
   */
  @Post(':id/reservas')
  @HttpCode(HttpStatus.CREATED)
  async crearReserva(
    @Param('id') idParam: string,
    @Body()
    body: {
      cliente: string;
      fecha: string;
      horaInicio: number;
      duracion: number;
    },
    @Res({ passthrough: true }) res: Response,
  ) {
    const canchaId = this.validarIdNumerico(idParam);
    const nuevaReserva = await this.canchasService.crearReserva(canchaId, body);
    res.setHeader('Location', `/reservas/${nuevaReserva.id}`);
    return nuevaReserva;
  }
}