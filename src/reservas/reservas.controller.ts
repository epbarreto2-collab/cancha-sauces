import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
} from '@nestjs/common';
import { ReservasService } from './reservas.service';

@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  private validarIdNumerico(idParam: string): number {
    const id = Number(idParam);
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException(`El id "${idParam}" debe ser numérico`);
    }
    return id;
  }

  /**
   * Método: GET
   * Ruta: /reservas/:id
   * Códigos posibles: 200 OK | 400 Bad Request (id no numérico) | 404 Not Found (reserva no existe)
   */
  @Get(':id')
  obtenerUna(@Param('id') idParam: string) {
    const id = this.validarIdNumerico(idParam);
    return this.reservasService.obtenerReservaPorId(id);
  }

  /**
   * Método: PATCH
   * Ruta: /reservas/:id
   * Códigos posibles: 200 OK | 400 Bad Request | 404 Not Found | 409 Conflict (nuevo horario ocupado)
   */
  @Patch(':id')
  actualizarHora(
    @Param('id') idParam: string,
    @Body() body: { horaInicio: number },
  ) {
    const id = this.validarIdNumerico(idParam);
    return this.reservasService.actualizarHoraInicio(id, body?.horaInicio);
  }

  /**
   * Método: DELETE
   * Ruta: /reservas/:id
   * Códigos posibles: 204 No Content (sin cuerpo) | 400 Bad Request | 404 Not Found
   */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async cancelar(@Param('id') idParam: string) {
    const id = this.validarIdNumerico(idParam);
    await this.reservasService.cancelarReserva(id);
  }
}