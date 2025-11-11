export default class ApiLuna {

    constructor(fase, edad, imagen)
    {
        this.fase = fase;
        this.edad = edad;
        this.imagen = imagen;
    }
    obtenerFaseLunar(fase) {
        let faseEspaniol = ""
        switch (fase) {
            case "First Quarter":
                faseEspaniol = "Cuarto creciente";
                break;

            case "Full":
                faseEspaniol = "Luna llena";
                break;

              case "Last Quarter":
                faseEspaniol = "Cuarto menguante";
                break;

            case "New":
                faseEspaniol = "Luna nueva";
                break;

            case "Waning Crescent":
                faseEspaniol = "Luna menguante";
                break;

              case "Waning Gibbous":
                faseEspaniol = "Gibosa menguante";
                break;

            case "Waxing Crescent":
                faseEspaniol = "Luna creciente";
                break;

            case "Waxing Gibbous":
                faseEspaniol = "Gibosa Creciente";
                break;
            default:
                console.log("default");
        }
        return faseEspaniol;
    }
}
