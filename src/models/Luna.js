export default class Luna {

    constructor(nombreNasa, nombreEsp, inicio, fin, habilidades, debilidades )
    {
        this.nombreNasa = nombreNasa;
        this.nombreEsp = nombreEsp;
        this.inicio = inicio;
        this.fin = fin;
        this.habilidades = habilidades;
        this.debilidades = debilidades;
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
