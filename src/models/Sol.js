import * as moment from 'moment';

export default class Sol {

    constructor(nombreNasa, nombreEsp, fecha, fechaInicio, fechaFin, narracion)
    {
        this.nombreNasa = nombreNasa;
        this.nombreEsp = nombreEsp;
        this.fecha = fecha;
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.narracion = narracion;
    }

    obtenerEpocaSolarAsignada(epocas, fechaNacimiento) {
        console.log("nacimiento",fechaNacimiento)
        let epocaNoEncontrada = false;

        let epocaSol;

        epocas.forEach(function (e) {

          let fNac = moment(fechaNacimiento).format('YYYY/DD/MM')
          const fNacFull = fechaNacimiento.split("/")
          const birthdayYear = fNacFull[0]

          const startDate = e.fechaInicio.split('/')
          const endDate = e.fechaFin.split('/')

          const startDateMonth = startDate[1]

          let startDateFullString
          let endDateFullString

          if(parseInt(startDateMonth) === 12){
            startDateFullString = moment((parseInt(birthdayYear)-1).toString() + "/" + startDate[1] +"/" + startDate[0]).format('YYYY/MM/DD')
            endDateFullString = moment((parseInt(birthdayYear)).toString() + "/" + endDate[1] +"/" + endDate[0]).format('YYYY/MM/DD')
          }else if(parseInt(startDateMonth) === 12){
            startDateFullString = moment((parseInt(birthdayYear)).toString() + "/" + startDate[1] +"/" + startDate[0]).format('YYYY/MM/DD')
            endDateFullString = moment((parseInt(birthdayYear)+1).toString() + "/" + endDate[1] +"/" + endDate[0]).format('YYYY/MM/DD')
          }else{
            startDateFullString = moment((parseInt(birthdayYear)).toString() + "/" + startDate[1] +"/" + startDate[0]).format('YYYY/MM/DD')
            endDateFullString = moment((parseInt(birthdayYear)).toString() + "/" + endDate[1] +"/" + endDate[0]).format('YYYY/MM/DD')
          }

          if(moment(fNac).isBetween(startDateFullString,endDateFullString )){
            epocaNoEncontrada = false
            epocaSol = e
          }
        });
      if(epocaSol === undefined){
        epocaSol = epocas[0]
      }
      console.log("✅ [Sol.obtenerEpocaSolarAsignada] Época encontrada:", epocaSol);
      return epocaSol
    }
}
