<template>
  <div class="q-pa-md">
    <q-item class="bg-grey-2">
      <q-item-section avatar>
        <q-avatar rounded>
          <img src="@/statics/ben.png"/>
        </q-avatar>
      </q-item-section>

      <q-item-section>
        <q-item-label class="text-bold"> Datos culturales del beneficiario</q-item-label>
        <q-item-label class="gray">
          Fecha de diligenciamiento: {{ fechaActual }}
        </q-item-label>
      </q-item-section>
      <q-btn round color="primary" icon="settings" size="md" flat>
        <q-menu>
          <div class="row no-wrap q-pa-md">
            <div class="column">
              <div class="text-h6 q-mb-md">Ajustes</div>
              <q-toggle v-model="dense" label="Campos pequeños"/>
            </div>

          </div>
        </q-menu>
      </q-btn>
    </q-item>

    <div class="q-pa-md">
      <q-form ref="formulario" @submit.prevent.stop="onSubmit" @reset.prevent.stop="onReset">
        <div class="row q-gutter-md justify-around">
          <div class="col-xl-5 col-md-5 col-sm-6 col-xs-12 q-col-gutter-y-xs">


            <q-banner rounded inline-actions class="text-white bg-green">
              <template>
                <q-icon name="child_care" color="white" size="xs"/>
              </template>
              INFORMACIÓN DEL USUARIO (NIÑA/NIÑO)
            </q-banner>
            <q-input
              outlined :dense="dense"
              v-model="beneficiario.primerNombre"
              label="Primer nombre*"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            ></q-input>
            <q-input
              outlined :dense="dense"
              v-model="beneficiario.segundoNombre"
              label="Segundo nombre"
              @blur="$v.beneficiario.segundoNombre.$touch"
              :error="$v.beneficiario.segundoNombre.$error"
              :error-message="mensajeError('segundoNombre')"
            ></q-input>
            <q-input
              outlined :dense="dense"
              v-model="beneficiario.primerApellido"
              label="Primer apellido*"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            ></q-input>
            <q-input
              outlined :dense="dense"
              v-model="beneficiario.segundoApellido"
              label="Segundo apellido"
              @blur="$v.beneficiario.segundoApellido.$touch"
              :error="$v.beneficiario.segundoApellido.$error"
              :error-message="mensajeError('segundoApellido')"
            ></q-input>

            <label>Género*</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="beneficiario.genero"
              >
                <q-radio keep-color
                         @input="eventoGeneroBeneficiario()"
                         v-model="beneficiario.genero"
                         val="m"
                         label="Niño"
                         color="blue"
                         lazy-rules
                />
                <q-radio keep-color
                         @input="eventoGeneroBeneficiario()"
                         v-model="beneficiario.genero"
                         val="f"
                         label="Niña"
                         color="pink"
                         lazy-rules
                />
              </q-field>
            </div>

            <q-select
              outlined
              :dense="dense"
              v-model="beneficiario.grupoEtnico"
              :options="options"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              :label="`Grupo étnico con el que se autoreconoce  ${generoBeneficiario.min}*`"
              lazy-rules
              :rules="[campoVacio()]"
            >
            </q-select>
            <div class="contenedorPGrupoEtnico">
              <label
              >Indique a que comunidad, resguardo o territorio colectivo
                pertenece*
              </label>
              <q-input
                outlined
                :dense="dense"
                type="text"
                v-model="beneficiario.familiaResguardo"
                placeholder="Resguardo al que pertenece"
                lazy-rules
                :rules="[
                  requerido(), min(3),soloTexto()
                ]"
              >
              </q-input>
            </div>
            <div class="contenedorPGrupoEtnico" v-if="beneficiario.grupoEtnico === 3">
              <q-select
                outlined
                :dense="dense"
                emit-value
                map-options
                v-model="beneficiario.hablaLenguaNativa"
                :options="respuestaCerrada"
                label="¿El beneficiario habla la lengua nativa del grupo étnico al
                  que pertenece?*"
                lazy-rules
                :rules="[campoVacio()]"
              >
              </q-select>
              <q-select
                v-if="beneficiario.hablaLenguaNativa === 'Si'"
                outlined :dense="dense"
                v-model="beneficiario.discapacidades"
                :options="opcionesDominioIdioma"
                label="Dominio del idioma"
                multiple
                emit-value
                map-options

              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.label"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

            </div>

          </div>
          <div class="col-xl-5 col-md-5 col-sm-6 col-xs-12 q-col-gutter-y-xs">
            <q-banner rounded inline-actions class="text-white bg-blue">
              <template>
                <q-icon name="child_care" color="white" size="xs"/>
              </template>
              DATOS GENERALES
            </q-banner>
            <p class="text-bold">
              Datos de contacto del Adulto Responsable o Acudiente
            </p>
            <q-input
              outlined :dense="dense"
              v-model="beneficiario.darNombreCompleto"
              label="Nombres y apellidos*"
              lazy-rules
              :rules="[requerido(), min(3),soloTexto()]"
            ></q-input>
            <q-select
              outlined
              :dense="dense"
              v-model="beneficiario.darParentesco"
              :options="options"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Parentesco*"
              lazy-rules
              :rules="[campoVacio()]"
            >
            </q-select>
            <q-input
              outlined :dense="dense"
              type="number"
              v-model="beneficiario.darNumeroContacto"
              label="Numero de contacto en caso de emergencia*"
              lazy-rules
              :rules="[requerido(),soloNumeros(), min(3)]"
            ></q-input>
          </div>
        </div>
        <div class="q-pa-md">
          <div class="row justify-center align-items">
            <q-btn label="Guardar datos" type="submit" color="accent" class="q-ml-sm"></q-btn>
            <q-btn
              label="Borrar los datos"
              type="reset"
              color="negative"
              class="q-ml-sm"
            ></q-btn>
          </div>
        </div>
      </q-form>
    </div>
  </div>
</template>
<style scoped>
span#imagenFaseLuna {
  font-size: 1.8em;
}

.textoAuxiliarCampo {
  font-size: 14px;
}

/*.form-group label {
  font-weight: 500;
}*/
@media only screen and (max-width: 600px) {
  .col-sm.formButtons button {
    width: 100%;
    margin: auto;
    margin-bottom: 5px;
  }
}
</style>
<script>
import moment from "moment";
import {required, email, minLength} from "vuelidate/lib/validators";
import {helpers} from 'vuelidate/lib/validators'

export const alphaDiacritic = helpers.regex('alphaDiacritic', /^[a-zA-ZÀ-ž]*$/);
//vuex
import {mapActions, mapMutations, mapState} from 'vuex'

//actions
import {
  obtenerDatosLunaBD,
  obtenerDatosSolBD,
  obtenerDatosTipoServicioudsBD,
  obtenerDatosTipoDocumentoBD,
  obtenerDatosParentescoBD,
  obtenerDatosGrupoEtnicoBD, buscarBeneficiarioBD,
} from "../store/Api/actions";

//mutations


export default {
  name: "beneficiario",
  data() {
    return {
      dense: true,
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

      grupoEtnico: [],
      parentesco: [],

      cuentaConDiagnosticoMedico: false,
      //respuestaCerrada => para inputs select con SI  o NO
      respuestaCerrada: [
        {
          label: 'Si',
          value: 1
        },
        {
          label: 'No',
          value: 2
        }],
      options: [
        'Negro', 'Afrocolombiano', 'Indigena'
      ],
      fechaActual: "",
      errors: null,
      date: new Date(),
      myLocale: {
        /* starting with Sunday */
        days: "Domingo_Lunes_Martes_Miércoles_Jueves_Viernes_Sábado".split("_"),
        daysShort: "Dom_Lun_Mar_Mié_Jue_Vie_Sáb".split("_"),
        months: "Enero_Febrero_Marzo_Abril_Mayo_Junio_Julio_Agosto_Septiembre_Octubre_Noviembre_Diciembre".split(
          "_"
        ),
        monthsShort: "Ene_Feb_Mar_Abr_May_Jun_Jul_Ago_Sep_Oct_Nov_Dic".split(
          "_"
        ),
        firstDayOfWeek: 1
      }
    };
  },
  computed: {
    ...mapState('app', ['isOnline']),
    ...mapState('api',
      [
        'datosApiLuna',
      ]),

  },
  //éste metodo es llamado al inicio -> cuando se carga la página.
  mounted() {
    moment.locale('es');
    this.fechaActual = moment(new Date()).format('LL');
  },

  //validaciones para campos no obligatorios
  validations: {

    beneficiario: {
      segundoNombre: {
        min: minLength(3),
        text: alphaDiacritic
      },
      segundoApellido: {
        min: minLength(3),
        text: alphaDiacritic
      }
    }
  },
  methods: {
    ...mapMutations('api',
      [
        'setApiSol',
        'setApiLuna',
        'setApiTipoServiciouds',
        'setApiTipoDocumento',
        'setApiParentescos',
        'setApiGruposEtnicos',
      ]),
    ...mapActions('api',
      [
        'obtenerDatosLunaBD',
        'obtenerDatosSolBD',
        'obtenerDatosTipoServicioudsBD',
        'obtenerDatosTipoDocumentoBD',
        'obtenerDatosParentescoBD',
        'obtenerDatosGrupoEtnicoBD',
        'buscarBeneficiarioBD',
      ]),
    //mensajeError => para campos no requeridos.
    mensajeError(campo) {
      if (campo === 'segundoNombre') {
        if (!this.$v.beneficiario.segundoNombre.text) return 'EL campo sólo admite texto'
        if (!this.$v.beneficiario.segundoNombre.minLength) return 'El campo debe tener mínimo 3 letras'
      }

      if (campo === 'segundoApellido') {
        if (!this.$v.beneficiario.segundoApellido.text) return 'EL campo sólo admite texto'
        if (!this.$v.beneficiario.segundoApellido.minLength) return 'El campo debe tener mínimo 3 letras'
      }
    },

    // validaciones

    //campoVacio => Para campos no requeridos
    campoVacio(val) {
      if (val === null) {
        return 'Complete este campo'
      }
    },
    //requerido => Para campos obligatorios
    requerido() {
      return val => (val && val.length) || 'Complete este campo';
    },
    //min => Para campos con un minimo de caracteres
    min(m) {
      return val => (val.length >= m) || `El campo debe tener mínimo ${(m)} letras`
    },
    //soloTexto => Para campos que contenga solo texto
    soloTexto() {
      const regex = new RegExp(/^[a-zA-ZÀ-ÿ\u00f1\u00d1]+(\s*[a-zA-ZÀ-ÿ\u00f1\u00d1]*)*[a-zA-ZÀ-ÿ\u00f1\u00d1]+$/)
      return val => (regex.test(val)) || 'EL campo sólo admite texto'
    },
    //soloNumeros => Para campos que contenta solo numeros
    soloNumeros() {
      const regex = new RegExp(/^[0-9]*$/)
      return val => (regex.test(val)) || 'EL campo sólo admite números'
    },
    //onSubmit => al guardar el formulario.
    onSubmit() {
      //primero valida los campos
      this.$refs.formulario.validate();

      if (this.$refs.name.hasError || this.$refs.country.hasError) {
        this.formHasError = true;
      } else {
        this.$q.notify({
          icon: "done",
          color: "positive",
          message: "Submitted"
        });
      }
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


  }
};
</script>
