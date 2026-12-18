export interface IncidenteHonorario {
monto: string|number;
  id: number;
  numero: number;// 1 al 5
  estado: string | null; // 'apelado' | 'pendiente' | 'firme'
  subestado: string | null;
  fecha: string | null;
  umaSeleccionada: number | null;
  cantidadUMA: number | null;
  montoCalculado: number | null;
  cobrado?: boolean;
  fechaCobro?: string | null;
  fojas: number | null;
}