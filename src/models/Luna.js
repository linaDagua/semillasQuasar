export default class Luna {

    constructor(nombreNasa, nombreEsp, inicio, fin, habilidades, debilidades, recomendaciones)
    {
        this.nombreNasa = nombreNasa;
        this.nombreEsp = nombreEsp;
        this.inicio = inicio;
        this.fin = fin;
        this.habilidades = habilidades;
        this.debilidades = debilidades;
        this.recomendaciones = recomendaciones;
    }
    obtenerFaseLunar(fases, edad)
    {
        let faseAsiganda
        fases.forEach(function (f) {
            if(edad >= parseInt(f.inicio) && edad <= parseInt(f.fin)){
                faseAsiganda = f;
            }
        })
        return faseAsiganda
    }
}
