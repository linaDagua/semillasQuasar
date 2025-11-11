<template>
  <div>
    <div class="row justify-center q-pa-md">
      <div class="col-5 text-center self-center">
        <h2>Buscar por identificación</h2>
        <q-input
          rounded
          outlined
          :loading="busqueda.buscarPersona"
          v-model="identificacion"
          class="input self-center"
          placeholder="Identificación de la semilla"
        >
          <template v-slot:append>
            <q-icon
              v-if="identificacion !== null"
              name="search"
              @click="buscarPorIdentificacion()"
              class="cursor-pointer"
            ></q-icon>
          </template>
        </q-input>
        <div
          class="row"
          id="buttonPdf"
          v-show="transitoarmonico.identificacion !== null"
        >
          <br />
          <div class="col">
            <q-btn
              :loading="responseBDOnSave.loading"
              color="red"
              icon-right="download"
              label="Descargar pdf"
              @click="generateReport"
            />
          </div>
        </div>
      </div>
    </div>

    <div ref="printMe" id="printPage" v-show="true">
      <div id="wrapWatermark">
        <img src="@/statics/app-logo.png" width="200" />
      </div>
      <div class="row">
        <div class="col-8">
          <div class="row header">
            <div class="col-2 q-pa-lg q-gutter-lg">
              <img
                src="@/statics/semillas/cric.jpg"
                style="height: 65px; max-width: 75px"
              />
            </div>
            <div class="col-6 q-pa-lg">
              <span class="headerMessage"
                >BAC UKWE KHABUWE’SX SA’T TAMA KIWE CABILDO INDÍGENA RESGUARDO
                JAMBALÓ CAUCA* COLOMBIA Car. 5 No. 5 – 68 NIT 8170031360
                thegnaskiwejambalo20@gmail.com
              </span>
            </div>
            <div class="col-2 q-pa-lg">
              <img
                src="@/statics/semillas/icbf.png"
                style="height: 65px; max-width: 75px"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="row" id="formPage">
        <div class="q-pa-md col-8">
          <img :src="output" />
          <q-item class="bg-white">
            <q-item-section>
              <q-item-label class="text-bold">
                Módulo: Observador de la semilla de vida</q-item-label
              >
              <q-item-label class="gray">
                Fecha de diligenciamiento: {{ fechaActual }}
              </q-item-label>
            </q-item-section>
          </q-item>
          <q-form
            @submit.prevent.stop="onSubmit"
            spellcheck="true"
            autocorrect="true"
            autocapitalize="true"
            autocomplete="true"
          >
            <div class="row">
              <div class="col">
                <div class="row">
                  <div class="col-3">
                    <div class="q-pa-sm">
                      <p class="field">Identificación</p>
                      <div class="customInput">
                        <span>{{transitoarmonico.identificacion}}</span>
                      </div>
                      
                    </div>
                  </div>
                  <div class="col-5">
                    <div class="q-pa-sm">
    
                      <p class="field">Nombres y apellidos</p>
                      <div class="customInput">
                        <span>{{transitoarmonico.nombreCompleto | capitalising}}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="row wrapBirthday">
                  <div class="col-3">
                    <div class="q-pa-sm">
                      <p class="field">Fecha de nacimiento</p>
                      <div class="customInput">
                        <span>{{transitoarmonico.fechaNacimiento}}</span>
                      </div>
                      <p
                        v-if="
                          fechaNacimientoValida &&
                          transitoarmonico.nombreCompleto
                        "
                      >
                        La edad de
                        <span class="text-bold">
                          {{ transitoarmonico.nombreCompleto | capitalising }}
                        </span>
                        es <br />
                        <span class="text-bold" text-color="primary">{{
                          edadBeneficiario
                        }}</span>
                      </p>
                      <p v-else-if="fechaNacimientoValida">
                        La edad es:
                        <span class="text-bold" text-color="primary">{{
                          edadBeneficiario
                        }}</span>
                      </p>
                    </div>
                  </div>

                  <div class="col-3">
                    <div class="q-pa-sm">
                      <p class="field">Fecha ingreso al programa</p>
                      <div class="customInput">
                        <span>{{transitoarmonico.fechaIngreso}}</span>
                      </div>
                    </div>
                  </div>
                  <div class="col-1">
                    <div class="wrapPhoto">
                <div class="sectionPhoto"></div>
              </div>
                  </div>
                </div>
              </div>
             
            </div>

            <div class="q-pa-sm customRows">
              <div class="row">
                <div class="col-10">
                  <div class="col text-center">
                    <!--                     <q-chip
                      color="positive"
                      size="16px"
                      text-color="white"
                      icon="description"
                      >Descripción cultural de la semilla de vida</q-chip
                    > -->
                  </div>
                </div>
              </div>
              <br />
              <div class="row">
                <div class="col-5">
                  <div class="q-pa-sm">
                    <p class="field">Época de nacimiento y características</p>
                    <div class="textarea culture">
                      <span class="textarea_text">
                        {{ transitoarmonico.epocaCaracteristicas }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="col-5">
                  <div class="q-pa-sm">
                    <p class="field">Luna de nacimiento y características</p>
                    <div class="textarea culture">
                      <span class="textarea_text">
                        {{ transitoarmonico.lunaCaracteristicas }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="q-pa-sm customRows" id="donesYHabilidades">
              <div class="row">
                <div class="col-5">
                  <div class="q-pa-sm">
                    <p class="field">Relación con el entorno</p>
                    <div class="textarea">
                      <span class="textarea_text">
                        {{ transitoarmonico.relacionConEntorno }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="col-5">
                  <div class="q-pa-sm">
                    <p class="field">Relación con la familia y comunidad</p>
                    <div class="textarea">
                      <span class="textarea_text">
                        {{ transitoarmonico.relacionConFamilia }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="row">
                <div class="col-5">
                  <div class="q-pa-sm">
                    <p class="field">
                      Fortalecimiento de habilidades de la semilla de vida
                    </p>
                    <div class="textarea">
                      <span class="textarea_text">
                        {{ transitoarmonico.habilidadesSemilla }}
                      </span>
                    </div>
                  </div>
                </div>

                <div class="col-5">
                  <div class="q-pa-sm">
                    <p class="field">Observaciones técnicas</p>
                    <div class="textarea">
                      <span class="textarea_text">
                        {{ transitoarmonico.observaciones }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <template v-if="transitoarmonico.dinamizadores.length > 0">
              <div class="row signatures">
                <div
                  v-for="(dinamizador, index) in transitoarmonico.dinamizadores"
                  class="col-5"
                >
                  <div class="text-center">
                    <p class="text-bold signatgure">
                      {{ dinamizador.nombre | capitalising }}
                    </p>
                    <span class="signaturePosition">{{
                      dinamizador.cargo
                    }}</span>
                  </div>
                  <!--  <q-chip
                v-model="dinamizador.model"
                clickable
                icon="person"
                removable
                @remove="eliminarDinamizadorDeLista(dinamizador, index)"
              >
                {{ dinamizador.nombre | capitalising }} -
                {{ dinamizador.cargo.nombre }}
              </q-chip> -->
                </div>
              </div>
              <!--        <q-btn color="blue" @click="dialogDinamizadores = true">
            Dinamizadores
            <q-badge
              color="red"
              rounded
              floating
              :label="transitoarmonico.dinamizadores.length"
            />
          </q-btn> -->

              <!-- <label class="text-bold">: </label> -->
              <!-- <q-badge rounded color="red" :label="dinamizadores.length" /> -->
            </template>
          </q-form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
#wrapWatermark {
  /* the image you want to 'watermark' */
  height: 200px; /* or whatever, equal to the image you want 'watermarked' */
  width: 200px; /* as above */
  background-position: 0 0;
  background-repeat: no-repeat;
  position: absolute;
  top: 800px; /* or whatever */
  left: 250px;
}

#wrapWatermark img {
  /* the actual 'watermark' */
  position: absolute;
  opacity: 0.2; /* Firefox, Chrome, Safari, Opera, IE >= 9 (preview) */
  filter: alpha(opacity=80); /* for <= IE 8 */
}
div#buttonPdf {
  margin-top: 2em;
}
.row.header {
  margin-left: 4em;
}
.headerMessage {
  display: block;
  text-align: center;
}
div#formPage {
  margin-top: -3.5em;
}
.row.wrapBirthday {
    position: relative;
    top: -1.5em;
}
.q-pa-sm.customRows {
  padding: 0;
  position: relative;
    top: -8.5em;
}
.field {
  margin: 0 0 5px;
  font-weight: bold;
  letter-spacing: 0px;
}
.customInput {

    height: 2.4em;
    border-radius: 4px;
}
.customInput span {
    margin-top: 4px;
    position: relative;
    padding: 0px;
    top: -5px;
}
.wrapPhoto {
    border: 1px solid rgb(136, 135, 135);
    height: 10em;
    width: 10em;
    position: relative;
    top: -8em;
    left: 10em;
    border-radius: 4px;
}
.textarea {
  border-radius: 4px;
  border: 1px solid rgb(136, 135, 135);
  padding: 5px;
  max-height: 115px;
  min-height: 115px;
  word-wrap: break-word;
}
.textarea.culture {
  max-height: 200px;
  min-height: 200px;
}
img.fotoBen {
  max-width: 100%;
  max-height: 150px;
  min-height: 150px;
  min-width: 150px;
  min-width: 150px;
}
.row.signatures {
    position: relative;
    top: -7em;
    width: 100%;
    margin: auto;
    left: 2em;
}
.signatgure {
  border-top: 1px solid black;
  padding: 0;
  margin: 2em;
  width: 70%;
  text-align: center;
}
.signaturePosition[data-v-5f2e5ddd] {
    text-align: center;
    padding: 0;
    margin: 0;
    width: 85%;
    display: block;
    position: relative;
    top: -2em;
}
</style>

<script>
import { api } from "boot/axios";
import { Moon } from "lunarphase-js";
import Luna from "../models/Luna";
import ApiLuna from "../models/ApiLuna";
import Sol from "../models/Sol";
import moment from "moment";
import { required, email, minLength } from "vuelidate/lib/validators";
import { helpers } from "vuelidate/lib/validators";

export const alphaDiacritic = helpers.regex("alphaDiacritic", /^[a-zA-ZÀ-ž]*$/);

//vuex
import { mapActions, mapMutations, mapState } from "vuex";
import jsPDF from "jspdf";
import Seguimiento from "@/pages/DatosSeguimientoSemilla";
//actions
import {
  obtenerDatosLunaBD,
  obtenerDatosSolBD,
  obtenerDatosTipoServicioudsBD,
  obtenerDatosTipoDocumentoBD,
  obtenerDatosParentescoBD,
  obtenerDatosGrupoEtnicoBD,
  buscartodosTA,
} from "../store/Api/actions";

const columns = [
  {
    name: "nombre",
    align: "left",
    label: "Nombre",
    field: "nombre",
    sortable: true,
  },
  { name: "cargo", align: "left", label: "Cargo", field: "cargo" },
];

const rows = [
  {
    nombre: "Frozen Yogurt",
    cargo: "Docente",
  },
];

export default {
  nombre: "DatossSeguimientoSemilla",
  components: {
    components: {
      Seguimiento,
    },
  },
  data() {
    return {
      identificacion: null,
      output: null,
      transitoarmonico: {
        fotoBase64: null,
        identificacion: null,
        nombreCompleto: null,
        fechaNacimiento: null,
        fechaIngreso: null,
        epocaCaracteristicas: null,
        lunaCaracteristicas: null,
        relacionConEntorno: null,
        relacionConFamilia: null,
        habilidadesSemilla: null,
        observaciones: null,
        dinamizadores: [],
      },
      dinamizadoresLista: [],
      foto: null,
      columns,
      rows,
      dialogDinamizadores: false,
      nombreDinamizador: null,
      cargo: null,
      cargos: [
        {
          nombre: "Apoyo psicosocial",
          id: 0,
        },
        {
          nombre: "Apoyo pedagógico",
          id: 1,
        },
        {
          nombre: "Docente",
          id: 2,
        },
        {
          nombre: "Auxiliar",
          id: 3,
        },
      ],
      responseBDOnSave: {
        loading: false,
        active: true,
        status: null,
        message: null,
      },
      multiple: {
        alimentoPred6mes1anioUltimo: false,
      },
      generoBeneficiario: {
        may: "La niña o niño",
        min: "la niña o niño",
        f: {
          may: "La niña",
          min: "la niña",
        },
        m: {
          may: "El niño",
          min: "el niño",
        },
      },
      busqueda: {
        buscarPersona: false,
        estadoMensaje: false,
        mensajeBuesqueda: null,
        color: null,
      },
      slotDog: null,
      dense: true,
      auto: true,
      beneficiarioEdades: {
        mayor1Anio: false,
        menor4anios: false,
        menor5anios: false,
      },
      edadBeneficiario: 0,

      fechaNacimientoTemporal: "2021/01/01",
      fechaUltimoControlCDTemporal: "2021/01/01",
      fechaNacimientoValida: false,
      fechaActual: "",
      apiLuna: new ApiLuna(),
      luna: new Luna(),
      sol: new Sol(),
      infoNasaLuna: [],
      infoNasaSol: [],
      errors: null,
      date: new Date(),
      myLocale: {
        /* starting with Sunday */
        days: "Domingo_Lunes_Martes_Miércoles_Jueves_Viernes_Sábado".split("_"),
        daysShort: "Dom_Lun_Mar_Mié_Jue_Vie_Sáb".split("_"),
        months:
          "Enero_Febrero_Marzo_Abril_Mayo_Junio_Julio_Agosto_Septiembre_Octubre_Noviembre_Diciembre".split(
            "_"
          ),
        monthsShort: "Ene_Feb_Mar_Abr_May_Jun_Jul_Ago_Sep_Oct_Nov_Dic".split(
          "_"
        ),
        firstDayOfWeek: 1,
      },
    };
  },
  computed: {
    ...mapState("app", ["isOnline"]),
    ...mapState("api", [
      "datosApiLuna",
      "datosApiSol",
      "datosApiTipoServiciouds",
      "datosApiTipoDocumento",
      "datosApiParentesco",
      "datosApiGrupoEtnico",
    ]),
    tipoDocumentoUltimo() {
      return this.tipoDocumento[this.tipoDocumento.length - 1].id;
    },
    alimentoPred6mes1anioUltimo() {
      return this.tiposLeche[this.tiposLeche.length - 1].id;
    },
  },
  mounted() {
    moment.locale("es");

    this.fechaActual = moment(new Date()).format("LL");
    this.obtenerInfoNasaLunaAPI();
    this.obtenerInfoNasaSolAPI();
    //this.llenado();
    //this.generateReport()
  },
  methods: {
    ...mapMutations("api", [
      "setApiSol",
      "setApiLuna",
      "setApiTipoServiciouds",
      "setApiTipoDocumento",
      "setApiParentescos",
      "setApiGruposEtnicos",
    ]),
    ...mapActions("api", [
      "obtenerDatosLunaBD",
      "obtenerDatosSolBD",
      "obtenerDatosTipoServicioudsBD",
      "obtenerDatosTipoDocumentoBD",
      "obtenerDatosParentescoBD",
      "obtenerDatosGrupoEtnicoBD",
      "buscartodosTA",
    ]),
    // validaciones
    campoVacio(val) {
      if (val === null) {
        return "Complete este campo";
      }
    },
    requerido() {
      return (val) => (val && val.length) || "Complete este campo";
    },
    select() {
      const regex = new RegExp(/^[0-9]*$/);
      return (val) => regex.test(val) || "Complete este campo";
    },
    min(m) {
      return (val) =>
        val.length >= m || `El campo debe tener mínimo ${m} letras`;
    },
    soloTexto() {
      const regex = new RegExp(
        /^[a-zA-ZÀ-ÿ\u00f1\u00d1]+(\s*[a-zA-ZÀ-ÿ\u00f1\u00d1]*)*[a-zA-ZÀ-ÿ\u00f1\u00d1]+$/
      );
      return (val) => regex.test(val) || "EL campo sólo admite texto";
    },
    soloNumeros() {
      const regex = new RegExp(/^[0-9]*$/);
      return (val) => regex.test(val) || "EL campo sólo admite números";
    },
    obtenerFechaDeCalendario() {
      let fecha = null;
      if (this.transitoarmonico.fechaNacimiento == null) {
        fecha = this.fechaNacimientoTemporal;
      } else {
        fecha = this.transitoarmonico.fechaNacimiento;
      }
      let fechaCalendario = new Date(fecha);
      this.obtenerDatosLunaSol(fechaCalendario);
      //obtener los meses que tiene el beneficiario
      var mesesBeneficiario = moment().diff(fechaCalendario, "months", false);

      let duration = moment.duration(moment().diff(fechaCalendario));
      const formatDuration = (duration) => {
        let years = duration.years();
        let months = duration.months();
        let days = duration.days();
        let result = "";
        if (years === 1) {
          result += "1 año ";
        } else if (years > 1) {
          result += years + " años ";
        }
        if (months === 1) {
          result += "1 mes ";
        } else if (months > 1) {
          result += months + " meses ";
        }
        if (days === 1) {
          result += "1 dia ";
        } else if (days > 1) {
          result += days + " dias ";
        } else {
          result += 0 + " dias ";
        }
        return result;
      };

      duration.humanize();
      this.edadBeneficiario = formatDuration(duration);
      this.obtenerDatosLunaSol(fechaCalendario);
    },
    obtenerDatosLunaSol(fechaCalendario) {
      let fechaNacimiento = "";
      if (this.transitoarmonico.fechaNacimiento) {
        fechaNacimiento = new Date(this.transitoarmonico.fechaNacimiento);
      } else {
        fechaNacimiento = fechaCalendario;
        this.transitoarmonico.fechaNacimiento =
          moment(fechaNacimiento).format("YYYY/MM/DD");
      }
      if (moment(fechaNacimiento).isValid()) {
        this.fechaNacimientoValida = true;

        //obtener inforación de la luna
        const fase = this.apiLuna.obtenerFaseLunar(
          Moon.lunarPhase(fechaNacimiento)
        );
        const edad = parseInt(Moon.lunarAge(fechaNacimiento));
        const imagen = Moon.lunarPhaseEmoji(fechaNacimiento);
        this.apiLuna = new ApiLuna(fase, edad, imagen);
        const faseLunar = this.luna.obtenerFaseLunar(
          this.infoNasaLuna,
          this.apiLuna.edad
        );
        this.luna = new Luna(
          faseLunar.nombreNasa,
          faseLunar.nombreEsp,
          faseLunar.inicio,
          faseLunar.fin,
          faseLunar.recomendaciones
        );

        //listar información del sol
        let ep = this.sol.obtenerEpocaSolarAsignada(
          this.infoNasaSol,
          this.transitoarmonico.fechaNacimiento
        );

        this.sol = new Sol(
          ep.nombreNasa,
          ep.nombreEsp,
          ep.fecha,
          ep.fechaInicio,
          ep.fechaFin,
          ep.narracion
        );
        this.transitoarmonico.epocaCaracteristicas = this.sol.narracion;
        this.transitoarmonico.lunaCaracteristicas = this.luna.recomendaciones;
      }
    },
    async obtenerInfoNasaSolAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosSolBD();
          this.infoNasaSol = data;
          this.setApiSol(data);
        } catch (e) {
          this.errors = "Error al obtener datos de las fases del sol";
        }
      } else {
        if (this.datosApiSol) {
          this.infoNasaSol = this.datosApiSol;
        }
      }
    },
    async obtenerInfoNasaLunaAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosLunaBD();
          this.infoNasaLuna = data;
          this.setApiLuna(data);
        } catch (e) {
          this.errors = "Error al obtener datos de las fases lunares";
        }
      } else {
        if (this.datosApiLuna) {
          this.infoNasaLuna = this.datosApiLuna;
        }
      }
    },
    async seleccionarFoto() {
      this.$refs.elegirFoto.$el.click();
    },
    async mostrarFoto() {
      const foto = this.foto;
      const toBase64 = (foto) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(foto);
          reader.onload = () => resolve(reader.result);
          reader.onerror = (error) => reject(error);
        });
      this.transitoarmonico.fotoBase64 = await toBase64(foto);
    },
    optionsFn(date) {
      return (
        date >= "1000/02/03" && date <= moment(new Date()).format("YYYY/MM/DD")
      );
    },
    agregarDinamizador() {
      if (this.nombreDinamizador != null && this.cargo != null) {
        const cargoSeleccionado = this.cargos.find(
          ({ id }) => id === this.cargo
        );
        let dinamizador = {
          nombre: this.nombreDinamizador,
          cargo: cargoSeleccionado.nombre,
        };
        this.transitoarmonico.dinamizadores.push(dinamizador);

        const index = this.cargos.findIndex((object) => {
          return object.id === this.cargo;
        });
        this.cargos.splice(index, 1);
        this.cargo = null;

        let nombreCompleto = this.nombreDinamizador.split(" ");
        let dinamizadorLista = {
          nombre: nombreCompleto[0],
          cargo: cargoSeleccionado,
          model: true,
        };
        this.dinamizadoresLista.push(dinamizadorLista);
        this.nombreDinamizador = "";
      } else {
        alert("debes ingresar un dinamizador y seleccionar un cargo");
      }
    },
    eliminarDinamizadores() {
      let cargos = [
        {
          nombre: "Apoyo psicosocial",
          id: 1,
        },
        {
          nombre: "Apoyo pedagógico",
          id: 2,
        },
        {
          nombre: "Docente",
          id: 3,
        },
      ];
      this.cargos = cargos;
      this.transitoarmonico.dinamizadores = [];
      this.dialogDinamizadores = false;
    },
    saveCs(cs) {
      return api.post("/transitoarmonico", cs);
    },
    //onSubmit => al guardar el formulario.
    async onSubmit() {
      if (this.transitoarmonico.dinamizadores.length < 4) {
        let message = "";
        if (4 - this.transitoarmonico.dinamizadores.length == 1) {
          message = `Te falta agregar ${parseInt(
            4 - this.transitoarmonico.dinamizadores.length
          )}  dinamizador`;
        } else {
          message = `Te falta agregar ${parseInt(
            4 - this.transitoarmonico.dinamizadores.length
          )}  dinamizadores`;
        }

        this.$q.notify({
          type: "warning",
          position: "top",
          message: message,
        });
        return false;
      }
      this.responseBDOnSave.loading = true;
      setTimeout(() => {
        this.responseBDOnSave.loading = false;
      }, 3000);

      if (this.isOnline) {
        let ta = JSON.parse(JSON.stringify(this.transitoarmonico));
        ta.identificacion = parseInt(ta.identificacion);
        ta.nombreCompleto = ta.nombreCompleto;
        ta.fechaNacimiento = ta.fechaNacimiento;
        ta.fechaIngreso = ta.fechaIngreso;
        ta.foto = ta.fotoBase64;
        ta.epocaCaracteristicas = ta.epocaCaracteristicas;
        ta.lunaCaracteristicas = ta.lunaCaracteristicas;
        ta.relacionConEntorno = ta.relacionConEntorno;
        ta.relacionConFamilia = ta.relacionConFamilia;
        ta.habilidadesSemilla = ta.habilidadesSemilla;
        ta.observaciones = ta.observaciones;
        ta.dinamizadores = JSON.stringify(ta.dinamizadores);

        try {
          let transitoarmonico = await this.saveCs(ta);
          if (transitoarmonico.status == 200) {
            this.$q.notify({
              type: "positive",
              position: "top-right",
              message: "El registro se guardó correctamente",
            });
            setTimeout(() => {
              this.$router.go({ path: "/" });
            }, 5000);
          }
        } catch (error) {
          this.$q.notify({
            type: "negative",
            position: "top-right",
            message:
              "Hubo un proble al guardar el registro, intente nuevamente o contacte al administrador",
          });
        }
      } else {
        alert("error al guardar, conectese a internet e intente nuevamente");
      }
    },
    dialogPorDefecto() {
      const dialog = this.$q.dialog({
        message: "Guardando... 0%",
        progress: true, // we enable default settings
        persistent: true, // we want the user to not be able to close it
        ok: false, // we want the user to not be able to close it
      });

      // we simulate some progress here...
      let percentage = 0;
      const interval = setInterval(() => {
        percentage = Math.min(100, percentage + Math.floor(Math.random() * 22));

        // we update the dialog
        dialog.update({
          message: `Guardando... ${percentage}%`,
        });

        // if we are done, we're gonna close it
        if (percentage === 100) {
          clearInterval(interval);
          setTimeout(() => {
            dialog.hide();
            this.responseBDOnSave.active = true;
          }, 500);
        }
      }, 500);
    },
    async buscarPorIdentificacion() {
      this.busqueda.buscarPersona = true;
      this.busqueda.estadoMensaje = true;
      //this.busqueda.mensajeBuesqueda ="Buscando la identificación en base de datos";
      try {
        const { data } = await this.buscartodosTA({
          identificacion: this.identificacion,
        });

        if (data.status === 200) {
          const ta = data.data;
          this.transitoarmonico.identificacion = ta.identificacion;
          this.transitoarmonico.nombreCompleto = ta.nombreCompleto;
          this.transitoarmonico.fechaNacimiento = ta.fechaNacimiento;
          this.transitoarmonico.fechaIngreso = ta.fechaIngreso;
          this.transitoarmonico.foto = ta.foto;
          this.transitoarmonico.epocaCaracteristicas = ta.epocaCaracteristicas;
          this.transitoarmonico.lunaCaracteristicas = ta.lunaCaracteristicas;
          this.transitoarmonico.relacionConEntorno = ta.relacionConEntorno;
          this.transitoarmonico.relacionConFamilia = ta.relacionConFamilia;
          this.transitoarmonico.habilidadesSemilla = ta.habilidadesSemilla;
          this.transitoarmonico.observaciones = ta.observaciones;
          this.transitoarmonico.dinamizadores = JSON.parse(ta.dinamizadores);
          this.$q.notify({
            type: "positive",
            timeout: 1500,
            position: "top-right",
            message: data.msg,
          });
        } else if (data.status === 201) {
          this.busqueda.color = "red";
          this.busqueda.mensajeBuesqueda = data.msg;
          this.$q.notify({
            type: "negative",
            timeout: 2200,
            position: "top-right",
            message: data.msg,
          });
        }
        this.busqueda.buscarPersona = false;
        this.identificacion = null;
      } catch (error) {
        this.busqueda.color = "red";
        this.busqueda.mensajeBuesqueda =
          "No es posible conectarse al servidor en este momento";
        this.$q.notify({
          type: "negative",
          position: "top-right",
          message: "No es posible conectarse al servidor en este momento",
        });
      }
      this.busqueda.mensajeBuesqueda = null;
      this.busqueda.color = null;
    },
    llenado() {
      const ta = this.transitoarmonico;
      ta.identificacion = this.$faker().random.number({
        min: 10000,
        max: 99999999,
      });
      ta.nombreCompleto = "Esleyder Ordoñez Ordoñez";
      ta.fechaNacimiento = "1994/11/26";
      ta.fechaIngreso = "2022/11/26";
      ta.foto = null;
      ta.epocaCaracteristicas =
        "La Primera época solar se caracteriza por tener los días más cortos que el resto del año. Durante éste periodo la luna suele tener más fuerza que el sol. Es el momento del año donde se realiza el ritual mayor del fuego Ipxh Fxizenxi, así mismo, se deben realizar los rituales de recogida de luciérnagas.";
      ta.lunaCaracteristicas =
        "La Primera época solar se caracteriza por tener los días más cortos que el resto del año. Durante éste periodo la luna suele tener más fuerza que el sol. Es el momento del año donde se realiza el ritual mayor del fuego Ipxh Fxizenxi, así mismo, se deben realizar los rituales de recogida de luciérnagas.";
      ta.relacionConEntorno =
        "El niño no presenta razgos que permitan evaluar la calidada de alimentación que en la familia se consume";
      ta.relacionConFamilia =
        "La Primera época solar se caracteriza por tener los días más cortos que el resto del año. Durante éste periodo la luna suele tener más fuerza que el sol. Es el momento del año donde se realiza el ritual";
      ta.habilidadesSemilla =
        "Se presentó una clara actividad en el niño que demuesta las habilidades dadas por la madre tierra";
      ta.observaciones =
        "El niño no presenta razgos que permitan evaluar la calidada de alimentación que en la familia se consume";
    },

    onReset() {
      const ta = this.transitoarmonico;
      ta.identificacion = null;
      ta.nombreCompleto = null;
      ta.fechaNacimiento = null;
      ta.fechaIngreso = null;
      ta.foto = null;
      ta.epocaCaracteristicas = null;
      ta.lunaCaracteristicas = null;
      ta.relacionConEntorno = null;
      ta.relacionConFamilia = null;
      ta.habilidadesSemilla = null;
      ta.observaciones = null;
      ta.dinamizadores = [];
      this.nombreDinamizador = null;
      this.cargo = null;
    },
    eliminarDinamizadorDeLista(dinamizador, index) {
      console.log(this.transitoarmonico.dinamizadores[index]);
      this.transitoarmonico.dinamizadores.splice(index, 1);
      console.log(this.transitoarmonico.dinamizadores.length);
      console.log("d", dinamizador);
      this.cargos.push(dinamizador.cargo);
      console.log(this.cargos);
    },
    async generateReport() {
      this.responseBDOnSave.loading = true;
      var doc = new jsPDF({
        orientation: "p",
        unit: "px",
        format: "letter",
        hotfixes: ["px_scaling"],
      });
      const el = this.$refs.printMe;
      this.$html2canvas(el, {
        quality: 4,
        scale: 3,
        width: doc.internal.pageSize.getWidth(),
        height: doc.internal.pageSize.getHeight(),
        onclone: function (clonedDoc) {
          clonedDoc.getElementById("printPage").style.display = "block";
        },
      }).then((canvas) => {
        const img = canvas.toDataURL("image/png");
        doc.addImage(img, "PNG", 0, 0, 870, 1050, "", "FAST");
        console.log(doc)
        doc.save(`doc_${this.transitoarmonico.identificacion}.pdf`);
        this.onReset();
        this.responseBDOnSave.loading = false;
      });
    },
  },

  filters: {
    capitalising: function (data) {
      var capitalized = [];
      console.log("data,", data);
      if(data){
      data.split(" ").forEach((word) => {
        capitalized.push(
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        );
      });
      return capitalized.join(" ");
    }
    },
  },
};
</script>
