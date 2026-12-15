import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IncidenteHonorario } from 'src/app/models/incidente/incidente.component';

export interface Incidente {
  id?: number;
  expediente_id?: number;
  numero_incidente: number;
  estado?: string | null;
  subestado?: string | null;
  fecha?: string | null;
  uma_seleccionada?: number | null;
  cantidad_uma?: number | null;
  monto?: number;
  cobrado?: boolean;
  fecha_cobro?: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class IncidentesService {
  private apiUrl = environment.apiBase;

  constructor(private http: HttpClient) {}

  getIncidentesPorExpediente(expedienteId: number | string): Observable<IncidenteHonorario[]> {
    return this.http.get<IncidenteHonorario[]>(`${this.apiUrl}/${expedienteId}/incidentes`);
  }

  crearIncidente(expedienteId: number, data: Incidente): Observable<IncidenteHonorario> {
    return this.http.post<IncidenteHonorario>(`${this.apiUrl}/${expedienteId}/incidentes`, data);
  }

  actualizarIncidente(incidenteId: number, data: Partial<Incidente>): Observable<IncidenteHonorario> {
    return this.http.put<IncidenteHonorario>(`${this.apiUrl}/incidentes/${incidenteId}`, data);
  }

  eliminarIncidente(incidenteId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/incidentes/${incidenteId}`);
  }

  restaurarIncidentesPorExpediente(expedienteId: number | string): Observable<any> {
  return this.http.put(`${this.apiUrl}/expedientes/${expedienteId}/incidentes/restaurar`, {});
}
}