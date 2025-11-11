import { api } from "boot/axios";

export function obtenerDatosLunaBD (context) {
  return api.get('/luna')
}
export function obtenerDatosSolBD (context) {
  return api.get('/sol')
}
export function obtenerDatosTipoServicioudsBD (context) {
  return api.get('/tipoServiciouds')
}
export function obtenerDatosTipoDocumentoBD (context) {
  return api.get('/tipodocumento')
}
export function obtenerDatosParentescoBD (context) {
  return api.get('/parentesco')
}
export function obtenerDatosGrupoEtnicoBD (context) {
    return api.get('/grupoetnico')
}
export function obtenerDatosPueblosBD (context) {
  return api.get('/pueblos')
}
export function buscarBeneficiarioBD (context, data) {
  return api.post('/buscarbeneficiario', data)
}
export function buscarMadreGestanteBD (context, data) {
  return api.post('/buscarmadregestante', data)
}
//guardar concepcion_semilla
export function guardarConcepcionSemillaBD (context, data) {
  return api.post('/concepcionsemilla', data)
}
export function guardarCuidadorBD (context, data) {
  return api.post('/cuidador', data)
}
export function guardarDatoAlimentacionBD (context, data) {
  return api.post('/datoalimentacion', data)
}
export function guardarNutricionMedidasBD (context, data) {
  return api.post('/nutricionmedidas', data)
}

export function guardarDiscapacidadBD (context, data) {
  return api.post('/discapacidad', data)
}
export function guardarControlSaludBD (context, data) {
  return api.post('/controlsalud', data)
}
export function guardarMadreGestanteBD (context, data) {
  return api.post('/madregestante', data)
}
export function guardarSemillaBD (context, data) {
  return api.post('/semilla', data)
}
export function buscarBeneficiarioTA (context, data) {
  return api.post('/buscartransitoarmonico', data)
}
export function buscartodosTA (context, data) {
  return api.post('/buscartodosta', data)
}
