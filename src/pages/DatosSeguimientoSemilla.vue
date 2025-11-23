<template>
   <div class="row justify-center">
    <div class="col-8 q-pa-md" ref="printMe">
      <div class="col10">
        <img :src="output">
        <q-item class="bg-grey-2">

          <q-item-section>
            <q-item-label class="text-bold">
              Módulo: Observador de la semilla de vida</q-item-label
            >
            <q-item-label class="gray">
              Fecha de diligenciamiento: {{ fechaActual }}
            </q-item-label>
          </q-item-section>
          <q-btn round color="primary" icon="settings" size="md" flat>
            <q-menu>
              <div class="row no-wrap q-pa-md">
                <div class="column">
                  <div class="text-h6 q-mb-md">Ajustes</div>
                  <q-toggle v-model="dense" label="Campos pequeños" />
                  <q-btn label="Generar reporte" />
                </div>
              </div>
            </q-menu>
          </q-btn>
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
                <div class="col">
                  <div class="q-pa-sm">
                    <p class="field">Identificación*</p>
                    <q-input
                      v-model="transitoarmonico.identificacion"
                      :loading="busqueda.buscandogestante"
                      :color="busqueda.color"
                      bottom-slots
                      outlined
                      :dense="dense"
                      lazy-rules
                      :rules="[requerido(), min(3), soloNumeros()]"
                      @change="buscarPorIdentificacion()"
                    >
                      <template v-slot:hint v-if="busqueda.estadoMensaje">
                        {{ busqueda.mensajeBuesqueda }}
                      </template>
                    </q-input>
                  </div>
                </div>
                <div class="col">
                  <div class="q-pa-sm">
                    <p class="field">Nombres y apellidos*</p>
                    <q-input
                      v-model="transitoarmonico.nombreCompleto"
                      outlined
                      :dense="dense"
                      spellcheck="true"
                      lazy-rules
                      :rules="[requerido(), min(3), soloTexto()]"
                    ></q-input>
                  </div>
                </div>
              </div>
              <div class="row">
                <div class="col">
                  <div class="q-pa-sm">
                    <p class="field">Fecha de nacimiento*</p>
                    <q-input
                      ref="fechaNacimiento"
                      outlined
                      :dense="dense"
                      v-model="transitoarmonico.fechaNacimiento"
                      mask="date"
                      :rules="['date']"
                      placeholder="AAAA/MM/DD"
                      @change="obtenerFechaDeCalendario()"
                    >
                      <template v-slot:append>
                        <q-icon name="event" class="cursor-pointer">
                          <q-popup-proxy>
                            <q-date
                              v-model="transitoarmonico.fechaNacimiento"
                              today-btn
                              :locale="myLocale"
                              :options="optionsFn"
                            >
                              <div class="row items-center justify-end q-gutter-sm">
                                <q-btn
                                  label="Aceptar"
                                  color="primary"
                                  @click="obtenerFechaDeCalendario()"
                                  flat
                                  v-close-popup
                                />
                              </div>
                            </q-date>
                          </q-popup-proxy>
                        </q-icon>
                      </template>
                    </q-input>
                    <p v-if="fechaNacimientoValida">
                      La edad es:
                      <span class="text-bold" text-color="primary">{{
                        edadBeneficiario
                      }}</span>
                    </p>
                  </div>
                </div>

                <div class="col">
                  <div class="q-pa-sm">
                    <p class="field">Fecha ingreso al programa*</p>
                    <q-input
                      :dense="dense"
                      outlined
                      v-model="transitoarmonico.fechaIngreso"
                      mask="date"
                      :rules="['date']"
                      placeholder="AAAA/MM/DD"
                    >
                      <template v-slot:append>
                        <q-icon name="event" class="cursor-pointer">
                          <q-popup-proxy>
                            <q-date
                              v-model="transitoarmonico.fechaIngreso"
                              today-btn
                              :locale="myLocale"
                              :options="optionsFn"
                            >
                              <div class="row items-center justify-end q-gutter-sm">
                                <q-btn
                                  label="Aceptar"
                                  color="primary"
                                  @click="obtenerFechaDeCalendario()"
                                  flat
                                  v-close-popup
                                />
                              </div>
                            </q-date>
                          </q-popup-proxy>
                        </q-icon>
                      </template>
                    </q-input>
                  </div>
                </div>
              </div>
            </div>
 <!--        <div class="col-2">
          <div class="q-pa-sm">
            <div class="column items-start">
              <div class="col">
                <q-card class="my-card">
                  <q-file
                    v-model="foto"
                    label="Fotografía de la semilla"
                    accept="image/png, image/jpeg"
                    ref="elegirFoto"
                    style="display: none"
                    @input="mostrarFoto"
                  >
                  </q-file>

                  <template v-slot:append>
                    <q-icon
                      v-if="foto !== null"
                      name="close"
                      @click.stop="foto = null"
                      class="cursor-pointer"
                    />
                    <q-icon name="create_new_folder" @click.stop />
                  </template>
                  <template v-if="transitoarmonico.fotoBase64">
                    <img :src="transitoarmonico.fotoBase64" class="fotoBen" />
                  </template>
                  <template v-else>
                    <img src="@/statics/semillas/semilla.jpg" class="fotoBen" />
                  </template>

                  <q-card-actions>
                    <q-btn @click="seleccionarFoto" class="full-width"
                      >Buscar imagen</q-btn
                    >
                  </q-card-actions>
                </q-card>
              </div>
            </div>
          </div>
        </div> -->
          </div>

          <div class="q-pa-sm" v-show="fechaNacimientoValida">
            <div class="row">
              <div class="col-12">
                <div class="col text-center">
                  <q-chip
                    color="positive"
                    size="16px"
                    text-color="white"
                    icon="description"
                    >Descripción cultural de la semilla de vida</q-chip
                  >
                </div>
              </div>
            </div>
            <br />
            <div class="row">
              <div class="col-6">
                <div class="q-pa-sm">
                  <p class="field">
                    Época de nacimiento y características
                    <q-icon color="amber" name="light_mode" />
                  </p>

                  <q-input
                    v-model="transitoarmonico.epocaCaracteristicas"
                    filled
                    type="textarea"
                    autogrow
                    readonly
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="q-pa-sm">
                  <p class="field">
                    Luna de nacimiento y características
                    <q-icon color="indigo" name="dark_mode" />
                  </p>
                  <q-input
                    v-model="transitoarmonico.lunaCaracteristicas"
                    filled
                    type="textarea"
                    autogrow
                    readonly
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="q-pa-sm">
            <div class="row">
              <div class="col-12 text-center">
                <q-chip
                  color="positive"
                  size="16px"
                  icon="accessibility"
                  text-color="white"
                  >Dones y habilidades de la semilla de vida</q-chip
                >
              </div>
            </div>
            <br />
            <div class="row">
              <div class="col-6">
                <div class="q-pa-sm">
                  <p class="field">
                    Relación con el entorno*
                    <q-btn
                      round
                      dense
                      flat
                      icon="info"
                      size="sm"
                      style="color: #757575"
                    >
                      <q-tooltip>
                        Información de ayuda para el digitador
                      </q-tooltip>
                    </q-btn>
                  </p>
                  <q-input
                    v-model="transitoarmonico.relacionConEntorno"
                    filled
                    lazy-rules
                    :rules="[requerido(), min(3)]"
                    type="textarea"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="q-pa-sm">
                  <p class="field">Relación con la familia y comunidad*</p>
                  <q-input
                    v-model="transitoarmonico.relacionConFamilia"
                    filled
                    lazy-rules
                    :rules="[requerido(), min(3)]"
                    type="textarea"
                  />
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-6">
                <div class="q-pa-sm">
                  <p class="field">
                    Fortalecimiento de habilidades de la semilla de vida*
                  </p>
                  <q-input
                    v-model="transitoarmonico.habilidadesSemilla"
                    filled
                    lazy-rules
                    :rules="[requerido(), min(3)]"
                    type="textarea"
                  />
                </div>
              </div>

              <div class="col-6">
                <div class="q-pa-sm">
                  <p class="field">Observaciones técnicas*</p>
                  <q-input
                    v-model="transitoarmonico.observaciones"
                    filled
                    lazy-rules
                    :rules="[requerido(), min(3)]"
                    type="textarea"
                    counter
                    maxlength="120"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="row" v-if="transitoarmonico.dinamizadores.length < 4">
            <div class="col-6 q-pa-md">
              <div class="">
                <p class="field">Nombre del dinamizador*</p>
              </div>
              <q-input
                outlined
                :dense="dense"
                v-model="nombreDinamizador"
                lazy-rules
                :rules="[requerido(), min(3), soloTexto()]"
              ></q-input>
            </div>
            <div class="col-4 q-pa-md">
              <div>
                <p class="field">Cargo*</p>
              </div>
              <q-select
                :dense="dense"
                filled
                v-model="cargo"
                :options="cargos"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                behavior="menu"
                lazy-rules
                :rules="[select()]"
                label="Seleccione un cargo"
              />
            </div>
            <div class="col-2 q-pa-md">
              <br />

              <q-btn
                round
                color="positive"
                icon="add"
                @click="agregarDinamizador"
              />
            </div>
          </div>

          <template v-if="transitoarmonico.dinamizadores.length == 4">
            <div class="q-pa-md q-gutter-none">
              <span
                class="text-bold"
                v-if="transitoarmonico.dinamizadores.length == 4"
                >Lista de dinamizadores</span
              >
            </div>
          </template>
          <template v-if="transitoarmonico.dinamizadores.length > 0">
            <div class="row">
              <div
                v-for="(dinamizador, index) in dinamizadoresLista"
                class="q-pa-sm q-gutter-xs"
              >
                <q-chip
                  v-model="dinamizador.model"
                  clickable
                  icon="person"
                  removable
                  @remove="eliminarDinamizadorDeLista(dinamizador, index)"
                >
                  {{ dinamizador.nombre | capitalising }} -
                  {{ dinamizador.cargo.nombre }}
                </q-chip>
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
          <div class="row">
            <div class="justify-center">
              <div class="q-pa-md q-gutter-md">
                <q-btn
                  color="positive"
                  label="Guardar registro"
                  type="submit"
                  :loading="responseBDOnSave.loading"
                >
                  <template v-slot:loading>
                    <q-spinner-hourglass class="on-left" />
                    Guardando...
                  </template>
                </q-btn>
                <q-btn
                  color="white"
                  text-color="black"
                  label="Limpiar campos"
                  @click="onReset"
                />
              </div>
            </div>
          </div>
        </q-form>
        <q-dialog v-model="dialogDinamizadores">
          <q-card style="width: 500px; max-width: 80vw">
            <q-card-section>
              <div class="text-h5">Dinamizadores</div>
            </q-card-section>

            <q-card-section class="q-pt-none">
              <q-table
                :data="transitoarmonico.dinamizadores"
                :columns="columns"
                row-key="name"
                hide-bottom
              />
            </q-card-section>

            <q-card-actions align="right">
              <q-btn
                label="Eliminar todos de la lista"
                text-color="red"
                @click="eliminarDinamizadores"
              />
              <q-btn label="Cerrar" text-color="primary" v-close-popup />
            </q-card-actions>
          </q-card>
        </q-dialog>
      </div>
    </div>
  </div>
</template>

<style scoped>
.field {
  margin: 0 0 5px;
  font-weight: bold;
}

img.fotoBen {
  max-width: 100%;
  max-height: 180px;
  min-height: 180px;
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
import jsPDF from 'jspdf'

//actions
import {
  obtenerDatosLunaBD,
  obtenerDatosSolBD,
  obtenerDatosTipoServicioudsBD,
  obtenerDatosTipoDocumentoBD,
  obtenerDatosParentescoBD,
  obtenerDatosGrupoEtnicoBD,
  buscarBeneficiarioTA,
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
  data() {
    return {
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
          nombre: "Auxiliar pedagógico",
          id: 2,
        },
        {
          nombre: "Docente",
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
    this.llenado();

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
      "buscarBeneficiarioTA",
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
      
      console.log("📅 [DatosSeguimientoSemilla] Fecha nacimiento:", this.transitoarmonico.fechaNacimiento);
      console.log("✅ [DatosSeguimientoSemilla] ¿Es válida?", moment(fechaNacimiento).isValid());
      console.log("📋 [BD] Todos los registros Luna:", this.infoNasaLuna);
      console.log("📋 [BD] Todos los registros Sol:", this.infoNasaSol);
      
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
        
        console.log("🌙 [Luna] Datos completos:", faseLunar);
        console.log("🌙 [Luna] nombreNasa:", faseLunar ? faseLunar.nombreNasa : "UNDEFINED");
        console.log("🌙 [Luna] recomendaciones:", faseLunar ? faseLunar.recomendaciones : "UNDEFINED");
        
        this.luna = new Luna(
          faseLunar ? faseLunar.nombreNasa : "N/A",
          faseLunar ? faseLunar.nombreEsp : "N/A",
          faseLunar ? faseLunar.inicio : "N/A",
          faseLunar ? faseLunar.fin : "N/A",
          faseLunar ? faseLunar.recomendaciones : "Sin información disponible"
        );

        //listar información del sol
        let ep = this.sol.obtenerEpocaSolarAsignada(
          this.infoNasaSol,
          this.transitoarmonico.fechaNacimiento
        );

        console.log("☀️ [Sol] Datos completos:", ep);
        console.log("☀️ [Sol] nombreNasa:", ep ? ep.nombreNasa : "UNDEFINED");
        console.log("☀️ [Sol] narracion:", ep ? ep.narracion : "UNDEFINED");

        this.sol = new Sol(
          ep ? ep.nombreNasa : "N/A",
          ep ? ep.nombreEsp : "N/A",
          ep ? ep.fecha : "N/A",
          ep ? ep.fechaInicio : "N/A",
          ep ? ep.fechaFin : "N/A",
          ep ? ep.narracion : "Sin información disponible"
        );
        
        this.transitoarmonico.epocaCaracteristicas = this.sol.narracion || "Sin información disponible";
        this.transitoarmonico.lunaCaracteristicas = this.luna.recomendaciones || "Sin información disponible";
        
        console.log("✨ [Resultado Final]");
        console.log("epocaCaracteristicas:", this.transitoarmonico.epocaCaracteristicas);
        console.log("lunaCaracteristicas:", this.transitoarmonico.lunaCaracteristicas);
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
          id: 0,
        },
        {
          nombre: "Apoyo pedagógico",
          id: 1,
        },
        {
          nombre: "Auxiliar pedagógico",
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
      console.log(this.transitoarmonico.identificacion)
      this.busqueda.estadoMensaje = true;
      //this.busqueda.mensajeBuesqueda ="Buscando la identificación en base de datos";
      try {
        const { data } = await this.buscarBeneficiarioTA({
          identificacion: this.transitoarmonico.identificacion,
        });
        if (data.status === 204) {
          this.busqueda.color = "red";
          this.busqueda.mensajeBuesqueda = data.msg;
          this.$q.notify({
            type: "negative",
            position: "top",
            message: data.msg,
          });
          this.transitoarmonico.identificacion = null;
        }
      } catch (error) {
        this.busqueda.color = "red";
        this.busqueda.mensajeBuesqueda =
          "No es posible verificar duplicidad del documento";
        this.$q.notify({
          type: "negative",
          position: "top",
          message: "Error al conectar con el servidor",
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
      ta.nombreCompleto = "esleyder";
      ta.fechaNacimiento = "1994/11/26";
      ta.fechaIngreso = "1994/11/26";
      ta.foto = null;
      // Eliminar el llenado con "nada" para estos campos
      // ta.epocaCaracteristicas = "nada";
      // ta.lunaCaracteristicas = "nada";
      ta.relacionConEntorno = "nada";
      ta.relacionConFamilia = "nada";
      ta.habilidadesSemilla = "nada";
      ta.observaciones = "nada";
      
      // Llamar automáticamente a obtenerFechaDeCalendario para llenar los campos de época y luna
      this.$nextTick(() => {
        this.obtenerFechaDeCalendario();
      });
    },

    onReset() {
      this.generateReport()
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
    async generateReport () {


    }
  },

  filters: {
    capitalising: function (data) {
      var capitalized = [];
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
