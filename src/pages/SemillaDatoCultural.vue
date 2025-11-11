<template>
  <div class="q-pa-md">

    <div class="row q-pa-md q-gutter-x-md justify-around">
      <q-item class="bg-grey-2 col-11">
        <q-item-section avatar>
          <q-avatar rounded>
            <img src="@/statics/ben.png" />
          </q-avatar>
        </q-item-section>

        <q-item-section>
          <q-item-label class="text-bold">Datos culturales de la semilla de vida</q-item-label>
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
              </div>
            </div>
          </q-menu>
        </q-btn>
      </q-item>
    </div>

    <div class="q-pa-md">
      <q-form
        ref="formulario"
        @submit.prevent.stop="onSubmit"
        @reset.prevent.stop="onReset"
      >
        <div class="row q-gutter-md justify-around">
          <div class="col-xl-5 col-md-5 col-sm-12 col-xs-12 q-col-gutter-y-xs">
            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="child_care" color="white" size="xs" />
              </template>
              CUIDADOS DE LA SEMILLA DE VIDA
            </q-banner>
            <div class="q-col-gutter-x-md"></div>
            <label>Hora de nacimiento de <span class="text-bold">{{semilla.primerNombre + " " +semilla.primerApellido}}</span></label>
            <q-input
              filled
              v-model="datos.horaNacimiento"
              mask="##:## AM"
              lazy-rules
              :rules="[requerido()]"
              readonly
            >
              <template v-slot:append>
                <q-icon name="access_time" class="cursor-pointer">
                  <q-popup-proxy
                    transition-show="scale"
                    transition-hide="scale"
                  >
                    <q-time v-model="datos.horaNacimiento" mask="hh:mm A">
                      <div class="row items-center justify-end">
                        <q-btn
                          v-close-popup
                          label="Cerrar"
                          color="primary"
                          flat
                        />
                      </div>
                    </q-time>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <q-select
              outlined
              :dense="dense"
              v-model="datos.manifNaturaleza"
              :options="manifestaciones"
              label="Manifestación de la naturaleza*"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template
                v-slot:option="{
                  itemProps,
                  itemEvents,
                  opt,
                  selected,
                  toggleOption,
                }"
              >
                <q-item v-bind="itemProps" v-on="itemEvents">
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)" />
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <q-select
              @input="lugarPartoM()"
              outlined
              :dense="dense"
              v-model="datos.lugarParto"
              :options="lugarParto"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              :label="`Lugar de parto*`"
              lazy-rules
              :rules="[select()]"
            ></q-select>
            <q-input
              v-if="datos.lugarParto === lugarPartoUltimo"
              outlined
              :dense="dense"
              v-model="datos.lugarPartoOtro"
              label="¿Cuál?*"
              lazy-rules
              autogrow
              :rules="[requerido(), min(3), soloTexto()]"
            ></q-input>

            <q-select
              outlined
              :dense="dense"
              v-model="datos.quienAtendioParto"
              :options="acomParto"
              label="¿Con quién?*"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template
                v-slot:option="{
                  itemProps,
                  itemEvents,
                  opt,
                  selected,
                  toggleOption,
                }"
              >
                <q-item v-bind="itemProps" v-on="itemEvents">
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)" />
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <q-select
              outlined
              :dense="dense"
              v-model="datos.tipoParto"
              :options="tipoParto"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              :label="`Tipo de parto*`"
              lazy-rules
              :rules="[select()]"
            ></q-select>

            <q-select
              outlined
              :dense="dense"
              v-model="datos.posicionNacimiento"
              :options="posicionNacimiento"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              :label="`Posición de nacimiento*`"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <label>¿Realizó el ritual a {{generoBeneficiario.min}} para salir de la dieta?*</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="datos.realizoRitual"
              >
                <q-radio
                  keep-color
                  v-model="datos.realizoRitual"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="datos.realizoRitual"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <label
              >¿Realizó prácticas prevenir las enfermedades propias?*</label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="datos.pracPrevEnfPropia"
              >
                <q-radio
                  keep-color
                  v-model="datos.pracPrevEnfPropia"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoPracPrevEnfPropia()"
                  keep-color
                  v-model="datos.pracPrevEnfPropia"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <q-select
              v-if="datos.pracPrevEnfPropia === 'si'"
              outlined
              :dense="dense"
              v-model="datos.pracPrevEnfPropiaCuales"
              :options="practicas"
              label="Para cuáles enfermedades*"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template
                v-slot:option="{
                  itemProps,
                  itemEvents,
                  opt,
                  selected,
                  toggleOption,
                }"
              >
                <q-item v-bind="itemProps" v-on="itemEvents">
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)" />
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
          </div>
          <div class="col-xl-5 col-md-5 col-sm-12 col-xs-12 q-col-gutter-y-xs">
            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="child_care" color="white" size="xs" />
              </template>
              NACIMIENTO DE LA SEMILLA DE VIDA
            </q-banner>
            <p class="text-bold">Caracteristicas de nacimiento</p>

            <q-select
              @input="eventoCaracteristicasNac()"
              outlined
              :dense="dense"
              v-model="datos.caractNacimiento"
              :options="caractNacimiento"
              :label="`Caracteristicas de nacimiento de ${generoBeneficiario.min}*`"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template
                v-slot:option="{
                  itemProps,
                  itemEvents,
                  opt,
                  selected,
                  toggleOption,
                }"
              >
                <q-item v-bind="itemProps" v-on="itemEvents">
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)" />
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <q-input
              v-if="noAplica.caractNacimientoOtro"
              outlined
              :dense="dense"
              v-model="datos.caractNacimientoOtro"
              label="Indique otra caracteristica*"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            ></q-input>

            <q-select
              @input="elementoCordonM()"
              outlined
              :dense="dense"
              v-model="datos.elementoCorteCordon"
              :options="elementoCordon"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              :label="`¿Con qué cortó el cordón umbilical?*`"
              lazy-rules
              :rules="[select()]"
            ></q-select>

            <q-input
              v-if="datos.elementoCorteCordon === elementoCordonUltimo"
              outlined
              :dense="dense"
              v-model="datos.elementoCorteCordonOtro"
              label="¿Cuál*"
              lazy-rules
              autogrow
              :rules="[requerido(), min(3), soloTexto()]"
            ></q-input>

            <label>¿Sembró el cordón umbilical?*</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="datos.siembraCordon"
              >
                <q-radio
                  keep-color
                  v-model="datos.siembraCordon"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="datos.siembraCordon"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <label
              >¿Realizó algún ritual para identificar las habilidades de {{generoBeneficiario.min}}?*</label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="datos.ritualIdentificarHab"
              >
                <q-radio
                  keep-color
                  v-model="datos.ritualIdentificarHab"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoRitualIdentificarHab()"
                  keep-color
                  v-model="datos.ritualIdentificarHab"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <q-select
              @input="eventoRitualIdentificarHabCuales()"
              v-if="datos.ritualIdentificarHab === 'si'"
              outlined
              :dense="dense"
              v-model="datos.ritualIdentificarHabCuales"
              :options="ritualFortHabilidades"
              label="¿Cuáles?*"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template
                v-slot:option="{
                  itemProps,
                  itemEvents,
                  opt,
                  selected,
                  toggleOption,
                }"
              >
                <q-item v-bind="itemProps" v-on="itemEvents">
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)" />
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <q-input
              v-if="noAplica.ritualIdentificarHabCualesOtro"
              outlined
              :dense="dense"
              v-model="datos.ritualIdentificarHabCualesOtro"
              label="Indique otra habilidad*"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            ></q-input>

            <div class="q-gutter-sm">
              <label>¿Se identificó don en la semilla?*</label>
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="datos.identificadoDonSemilla"
              >
                <q-radio
                  keep-color
                  v-model="datos.identificadoDonSemilla"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoIdentificadoDonSemilla()"
                  keep-color
                  v-model="datos.identificadoDonSemilla"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <q-select
              v-if="datos.identificadoDonSemilla === 'si'"
              outlined
              :dense="dense"
              v-model="datos.identificadoDonSemillaCuales"
              :options="dones"
              label="¿Cuáles?*"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template
                v-slot:option="{
                  itemProps,
                  itemEvents,
                  opt,
                  selected,
                  toggleOption,
                }"
              >
                <q-item v-bind="itemProps" v-on="itemEvents">
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)" />
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <q-select
              outlined
              :dense="dense"
              v-model="datos.quienOrientoParto"
              :options="quienOriento"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              :label="`¿Quién orientó en el parto?*`"
              lazy-rules
              :rules="[select()]"
            ></q-select>

            <q-select
              outlined
              :dense="dense"
              v-model="datos.ninioAcompEspacios"
              :options="ninioacomEspacios"
              :label="`¿${generoBeneficiario.may} acompaña a los diferentes espacios?*`"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template
                v-slot:option="{
                  itemProps,
                  itemEvents,
                  opt,
                  selected,
                  toggleOption,
                }"
              >
                <q-item v-bind="itemProps" v-on="itemEvents">
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)" />
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
          </div>
        </div>
        <div class="q-pa-md">
          <div class="row justify-center align-items">
            <q-btn
              label="Guardar datos"
              type="submit"
              color="accent"
              class="q-ml-sm"
              icon="cloud_upload"
            ></q-btn>
            <q-btn
              label="Volver"
              color="white"
              text-color="black"
              class="q-ml-sm"
              flat
              align="around"
              icon="fas fa-angle-left"
              @click="volver()"
            ></q-btn>
          </div>
        </div>
      </q-form>
    </div>
  </div>
</template>

<script>
import { api } from "boot/axios";
import moment from "moment";
import { required, email, minLength } from "vuelidate/lib/validators";
import { helpers } from "vuelidate/lib/validators";
import { QSpinnerGears } from "quasar";

export const alphaDiacritic = helpers.regex("alphaDiacritic", /^[a-zA-ZÀ-ž]*$/);
//vuex
import { mapActions, mapMutations, mapState } from "vuex";

//actions
import {
  obtenerDatosLunaBD,
  obtenerDatosSolBD,
  obtenerDatosTipoServicioudsBD,
  obtenerDatosTipoDocumentoBD,
  obtenerDatosParentescoBD,
  obtenerDatosGrupoEtnicoBD,
  buscarBeneficiarioBD,
  guardarCuidadorBD,
  guardarDatoAlimentacionBD,
  guardarNutricionMedidasBD,
  guardarControlSaludBD,
  guardarDiscapacidadBD,
  guardarSemillaBD
} from "../store/Api/actions";

//mutations

export default {
  name: "SemillaDatoCultural",
  props: [
    'semilla',
    'tipoCuidador',
    'datoAlimentacion',
    'nutricionMedidas',
    'controlSalud',
    'discapacidad'
  ],
  created: function () {
    console.log('user data from parent component:')
    console.log(this.semilla) //prints out an empty string
    if(this.semilla.genero !== null){
      this.eventoGeneroBeneficiario()
    }
  },
  data() {
    return {
      dense: true,
      datos: {
        horaNacimiento: null,
        manifNaturaleza: null,
        realizoRitual: null,
        lugarParto: null,
        lugarPartoOtro: null,
        quienAtendioParto: null,
        tipoParto: null,
        posicionNacimiento: null,
        caractNacimiento: null,
        caractNacimientoOtro: null,
        pracPrevEnfPropia: null,
        pracPrevEnfPropiaCuales: null,
        elementoCorteCordon: null,
        elementoCorteCordonOtro: null,
        siembraCordon: null,
        ritualIdentificarHab: null,
        ritualIdentificarHabCuales: null,
        ritualIdentificarHabCualesOtro: null,
        quienOrientoParto: null,
        identificadoDonSemilla: null,
        identificadoDonSemillaCuales: null,
        ninioAcompEspacios: null,
      },
      noAplica: {
        caractNacimientoOtro: false,
        ritualIdentificarHabCualesOtro: false
      },
      beneficiario: {
        nombreUDS: "",
        codigoUDS: "",
        servicioPrestadoUDS: null,
        primerNombre: "",
        segundoNombre: null,
        primerApellido: "",
        segundoApellido: "",
        genero: "",
        tipoDocumentoIdentidad: null,
        identificacion: "",
        grupoEtnico: null,
      },
      generoBeneficiario: {
        may: "La niña o niño",
        min: "la niña o niño",
        f: {
          may: "La niña",
          min: "la niña"
        },
        m: {
          may: "El niño",
          min: "el niño"
        },
      },

      //respuestaCerrada => para inputs select con SI  o NO
      respuestaCerrada: [
        {
          nombre: "Si",
          id: 1,
        },
        {
          nombre: "No",
          id: 2,
        },
      ],
      posicionNacimiento: [
        {
          nombre: "De cabeza",
          id: 1,
        },
        {
          nombre: "Cara o frente",
          id: 2,
        },
        {
          nombre: "De pies",
          id: 3,
        },
        {
          nombre: "Cordón umbilical envuelto en el cuello",
          id: 4,
        },
      ],
      lugarParto: [
        {
          nombre: "Casa",
          id: 1,
        },
        {
          nombre: "Hospital",
          id: 2,
        },
        {
          nombre: "Huerta",
          id: 3,
        },
        {
          nombre: "Camino",
          id: 4,
        },

        {
          nombre: "Otro lugar",
          id: 5,
        },
      ],
      acomParto: [
        {
          nombre: "Partera",
          id: 1,
        },
        {
          nombre: "Sola",
          id: 2,
        },
        {
          nombre: "Familiar",
          id: 3,
        },
        {
          nombre: "Esposo",
          id: 4,
        },
        {
          nombre: "Vecino",
          id: 5,
        },
        {
          nombre: "Médico occidental",
          id: 6,
        },
        {
          nombre: "Enfermera",
          id: 7,
        },
        {
          nombre: "Dinamizador",
          id: 8,
        },
      ],
      tipoParto: [
        {
          nombre: "Natural",
          id: 1,
        },
        {
          nombre: "Cesárea",
          id: 2,
        },
      ],
      quienOriento: [
        {
          nombre: "Mayor espiritual",
          id: 1,
        },
        {
          nombre: "Partera",
          id: 2,
        },
        {
          nombre: "Abuelo",
          id: 3,
        },
        {
          nombre: "Madre",
          id: 4,
        },
      ],
      caractNacimiento: [
        {
          nombre: "Puño abierto",
          id: 1,
        },
        {
          nombre: "Puño cerrado",
          id: 2,
        },
        {
          nombre: "Cordón enredado en el cuello",
          id: 3,
        },
        {
          nombre: "Otro",
          id: 4,
        },
      ],
      elementoCordon: [
        {
          nombre: "Carrizo",
          id: 1,
        },
        {
          nombre: "Tijera",
          id: 2,
        },

        {
          nombre: "Otro",
          id: 3,
        },
      ],
      practicas: [
        {
          nombre: "Mal de ojo",
          id: 1,
        },
        {
          nombre: "Pujo",
          id: 2,
        },
        {
          nombre: "Susto",
          id: 3,
        },
      ],
      ritualFortHabilidades: [
        {
          nombre: "Para que hable rápido",
          id: 1,
        },
        {
          nombre: "Para que camine",
          id: 2,
        },
        {
          nombre: "No se enferme",
          id: 3,
        },
        {
          nombre: "Otro",
          id: 4,
        },
      ],
      manifestaciones: [
        {
          nombre: "Lluvia",
          id: 1,
        },
        {
          nombre: "Trueno",
          id: 2,
        },
        {
          nombre: "Sonido del animal",
          id: 3,
        },
        {
          nombre: "Duende",
          id: 4,
        },
        {
          nombre: "Arco",
          id: 5,
        },
        {
          nombre: "Viento",
          id: 6,
        },
        {
          nombre: "Color de las nubes",
          id: 7,
        },
        {
          nombre: "Nacimiento de un animal",
          id: 8,
        },
      ],
      ninioacomEspacios: [
        {
          nombre: "La huerta",
          id: 1,
        },
        {
          nombre: "Asamblea",
          id: 2,
        },
        {
          nombre: "Minga",
          id: 3,
        },
      ],
      dones: [
        {
          nombre: "Tejedor",
          id: 1,
        },
        {
          nombre: "Pulseador",
          id: 2,
        },
        {
          nombre: "Medico tradicional",
          id: 3,
        },
      ],
      fechaActual: "",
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
    ...mapState("api", ["datosApiLuna"]),
    lugarPartoUltimo() {
      return this.lugarParto[this.lugarParto.length - 1].id;
    },
    elementoCordonUltimo() {
      return this.elementoCordon[this.elementoCordon.length - 1].id;
    },
    acomPartoUltimo() {
      return this.acomParto[this.acomParto.length - 1].id;
    },
  },
  //éste metodo es llamado al inicio -> cuando se carga la página.
  mounted() {
    moment.locale("es");
    this.fechaActual = moment(new Date()).format("LL");
    this.autoLlenadoFormulario()
  },

  //validaciones para campos no obligatorios
  validations: {
    beneficiario: {
      segundoNombre: {
        min: minLength(3),
        text: alphaDiacritic,
      },
      segundoApellido: {
        min: minLength(3),
        text: alphaDiacritic,
      },
    },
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
      "buscarBeneficiarioBD",
      "guardarCuidadorBD",
      'guardarDatoAlimentacionBD',
      "guardarNutricionMedidasBD",
      "guardarControlSaludBD",
      "guardarDiscapacidadBD",
      "guardarSemillaBD"
    ]),
    //mensajeError => para campos no requeridos.
    mensajeError(campo) {
      if (campo === "segundoNombre") {
        if (!this.$v.beneficiario.segundoNombre.text)
          return "EL campo sólo admite texto";
        if (!this.$v.beneficiario.segundoNombre.minLength)
          return "El campo debe tener mínimo 3 letras";
      }

      if (campo === "segundoApellido") {
        if (!this.$v.beneficiario.segundoApellido.text)
          return "EL campo sólo admite texto";
        if (!this.$v.beneficiario.segundoApellido.minLength)
          return "El campo debe tener mínimo 3 letras";
      }
    },

    // validaciones

    //campoVacio => Para campos no requeridos
    campoVacio(val) {
      if (val === null) {
        return "Complete este campo";
      }
    },
    //requerido => Para campos obligatorios
    requerido() {
      return (val) => (val && val.length) || "Complete este campo";
    },
    select() {
      const regex = new RegExp(/^[0-9]*$/);
      return (val) => regex.test(val) || "Complete este campo";
    },
    //min => Para campos con un minimo de caracteres
    min(m) {
      return (val) =>
        val.length >= m || `El campo debe tener mínimo ${m} letras`;
    },
    //soloTexto => Para campos que contenga solo texto
    soloTexto() {
      const regex = new RegExp(
        /^[a-zA-ZÀ-ÿ\u00f1\u00d1]+(\s*[a-zA-ZÀ-ÿ\u00f1\u00d1]*)*[a-zA-ZÀ-ÿ\u00f1\u00d1]+$/
      );
      return (val) => regex.test(val) || "EL campo sólo admite texto";
    },
    //soloNumeros => Para campos que contenta solo numeros
    soloNumeros() {
      const regex = new RegExp(/^[0-9]*$/);
      return (val) => regex.test(val) || "EL campo sólo admite números";
    },
    //onSubmit => al guardar el formulario.
    autoLlenadoFormulario() {

      //Madre
      this.datos.horaNacimiento = "07:15 am"
      this.datos.manifNaturaleza = [2]
      this.datos.realizoRitual = "si"
      this.datos.lugarParto = 1
      this.datos.lugarPartoOtro = 1
      this.datos.quienAtendioParto = [1]
      this.datos.tipoParto = 1
      this.datos.posicionNacimiento = 1
      this.datos.caractNacimiento = [1]

      this.datos.pracPrevEnfPropia = "si"
      this.datos.pracPrevEnfPropiaCuales = [1,2]
      this.datos.elementoCorteCordon = 1
      this.datos.siembraCordon = "si"
      this.datos.ritualIdentificarHab = "si"
      this.datos.ritualIdentificarHabCuales = [1,2]
      this.datos.quienOrientoParto = 1
      this.datos.identificadoDonSemilla = "si"
      this.datos.identificadoDonSemillaCuales = [1,2]
      this.datos.ninioAcompEspacios = [1]
    },
    eventoGeneroBeneficiario() {
      if (this.semilla.genero === "m") {
        this.generoBeneficiario.min = this.generoBeneficiario.m.min;
        this.generoBeneficiario.may = this.generoBeneficiario.m.may;
      } else {
        this.generoBeneficiario.min = this.generoBeneficiario.f.min;
        this.generoBeneficiario.may = this.generoBeneficiario.f.may;
      }
    },
    eventoPracPrevEnfPropia(){
      if(this.datos.pracPrevEnfPropia === "no"){
        this.datos.pracPrevEnfPropiaCuales = null
      }
    },
    eventoRitualIdentificarHab(){
      if(this.datos.ritualIdentificarHab === "no"){
        this.datos.ritualIdentificarHabCuales = null
      }
    },
    eventoIdentificadoDonSemilla(){
      if(this.datos.identificadoDonSemilla === "no"){
        this.datos.identificadoDonSemillaCuales = null
      }
    },
    eventoCaracteristicasNac(){
      if (this.datos.caractNacimiento.includes(4)){
        this.noAplica.caractNacimientoOtro = true
      }else{
       this.noAplica.caractNacimientoOtro = false
        this.datos.caractNacimientoOtro = null
      }
    },
    eventoRitualIdentificarHabCuales(){
      if (this.datos.ritualIdentificarHabCuales.includes(4)){
        this.noAplica.ritualIdentificarHabCualesOtro = true
      }else{
        this.noAplica.ritualIdentificarHabCualesOtro = false
        this.datos.ritualIdentificarHabCualesOtro = null
      }
    },
    async onSubmit() {
      //this.dialogPorDefecto();

      this.$q.dialog({
        title: 'Confirma el envio del formulario',
        message: '¿Está seguro de guardar este registro?',
        ok: {
          push: true,
          label: "Guardar",
          color: "positive"
        },
        cancel: "Cancelar",
        persistent: true
      }).onOk(() => {
        this.guardarSemillaConDatosCulturales()
      })


    },
    async guardarSemillaConDatosCulturales(){
      if (this.isOnline) {

        let semilla = JSON.parse(JSON.stringify(this.semilla));

        let bdc = JSON.parse(JSON.stringify(this.datos));

        bdc.caractNacimiento = JSON.stringify(bdc.caractNacimiento);

        bdc.manifNaturaleza = JSON.stringify(
          bdc.manifNaturaleza
        );
        bdc.ninioAcompEspacios = JSON.stringify(
          bdc.ninioAcompEspacios
        );
        bdc.quienAtendioParto = JSON.stringify(
          bdc.quienAtendioParto
        );

        bdc.pracPrevEnfPropiaCuales = JSON.stringify(
          bdc.pracPrevEnfPropiaCuales
        );
        bdc.ritualIdentificarHabCuales = JSON.stringify(
          bdc.ritualIdentificarHabCuales
        );
        bdc.identificadoDonSemillaCuales = JSON.stringify(
          bdc.identificadoDonSemillaCuales
        );

        //convertidos a entero estos campos
        bdc.lugarParto = parseInt(bdc.lugarParto);
        bdc.tipoParto = parseInt(bdc.tipoParto);
        bdc.posicionNacimiento = parseInt(bdc.posicionNacimiento);
        bdc.elementoCorteCordon = parseInt(bdc.elementoCorteCordon);
        bdc.quienOrientoParto = parseInt(bdc.quienOrientoParto);

        console.log(bdc)

        let datoCulturalResponse = await this.saveBdc(bdc);
        console.log("dato cultural id =>", datoCulturalResponse.data);
        if(datoCulturalResponse.data !== null){
          semilla.cuidado_cultural_id = datoCulturalResponse.data.id
        }


        semilla.unidad_servicio_id = 1
        semilla.territorio_id = 1
        semilla.entidad_contratante_id = 1

        semilla.tipo_documento_id = parseInt(semilla.tipo_documento_id);
        semilla.unidad_servicio_id = parseInt(semilla.unidad_servicio_id);
        semilla.grupo_etnico_id = parseInt(semilla.grupo_etnico_id);
        semilla.territorio_id = parseInt(semilla.territorio_id);
        semilla.pueblo_indigena_id = parseInt(semilla.pueblo_indigena_id);


        semilla.nutricion_medidas_id = parseInt(semilla.nutricion_medidas_id);
        semilla.discapacidad_id = parseInt(semilla.discapacidad_id);
        semilla.cuidado_cultural_id = parseInt(semilla.cuidado_cultural_id);
        semilla.entidad_contratante_id = parseInt(semilla.entidad_contratante_id)
        semilla.nivelDominioLengua = JSON.stringify(semilla.nivelDominioLengua)

        //Tipo Cuidador
        let dataTipoCuidador = await this.guardarCuidadorBD(this.tipoCuidador)
        if (dataTipoCuidador !== null) {
          semilla.tipo_cuidador_id = parseInt(dataTipoCuidador.data.id)
        } else {
          alert("Hubo un error al guardar los datos del acudiente.")
        }
        console.log(this.datoAlimentacion)
        //Dato Alimentación
        this.datoAlimentacion.alimentosPredominan = JSON.stringify(this.datoAlimentacion.alimentosPredominan)
        let dataAlimentacion = await this.guardarDatoAlimentacionBD(this.datoAlimentacion)

        console.log(dataAlimentacion)
        if (dataAlimentacion !== null) {
          this.nutricionMedidas.dato_alimentacion_id = parseInt(dataAlimentacion.data.id)
        } else {
          alert("Hubo un error al guardar los datos de alimentación.")
        }

        //Nutricion y Medidas
        let dataNutricionMedidas = await this.guardarNutricionMedidasBD(this.nutricionMedidas)
        if (dataNutricionMedidas !== null) {
          semilla.nutricion_medidas_id = parseInt(dataNutricionMedidas.data.id)
          this.controlSalud.nutricion_medidas_id = parseInt(dataNutricionMedidas.data.id)
        } else {
          alert("Hubo un error al guardar los datos del nutrición y medidas.")
        }

        //Control Salud
        let controlSalud = await this.guardarControlSaludBD(this.controlSalud)
        if (controlSalud !== null) {
          semilla.control_salud_id  = parseInt(controlSalud.data.id)
        } else {
          alert("Hubo un error al guardar los datos de control salud.")
        }
        //Discapacidad
        if (this.discapacidad !== null) {
          console.log("discapacidad")
          this.discapacidad.tipoDiscapacidad = JSON.stringify(this.discapacidad.tipoDiscapacidad)
          let discapacidad = await this.guardarDiscapacidadBD(this.discapacidad)
          if (discapacidad !== null) {
            semilla.discapacidad_id = parseInt(discapacidad.data.id)
          } else {
            alert("Hubo un error al guardar los datos de control salud.")
          }
        }

        //Semilla
        let {data} = await this.guardarSemillaBD(semilla)
        console.log("semilla id =>", data);

      } else {
        console.log("error concepcion semilla");
      }
    },
    saveBdc(json) {
      return api.post("/cuidadocultural", json);
    },
    //onReset => resetea el formulario
    onReset() {
      this.beneficiario.nombreUDS = null;
      this.beneficiario.fechaNacimiento = null;
      this.$refs.formulario.value.resetValidation();
    },
    optionsFn(date) {
      return (
        date >= "1000/02/03" && date <= moment(new Date()).format("YYYY/MM/DD")
      );
    },
    //estos metodos son para borrar el campo que se habilita si se selecciona un difente a <otro>
    lugarPartoM() {
      if (this.datos.lugarParto !== this.lugarPartoUltimo) {
        this.datos.lugarPartoOtro = null;
      }
    },
    elementoCordonM() {
      if (this.datos.elementoCorteCordon !== this.elementoCordonUltimo) {
        this.datos.elementoCorteCordonOtro = null;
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
            this.$router.replace({ path: "madre-gestante" });
          }, 350);
        }
      }, 500);
    },
    volver(){
      this.$emit('dataStep', 1);
    }
  },
};
</script>
