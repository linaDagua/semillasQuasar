<template>
  <div class="q-pa-md">
    <div class="q-gutter-y-md">
      <q-stepper
        v-model="step"
        ref="stepper"
        color="primary"
        animated
        keep-alive
      >
        <q-step
          :name="1"
          title="Semilla de vida"
          icon="settings"
          :done="step > 1"
        >
          <Semilla
            v-on:dataTipoCuidador="dataTipoCuidador"
            v-on:dataDatoAlimentacion="dataDatoAlimentacion"
            v-on:dataNutricionMedidas="dataNutricionMedidas"
            v-on:dataControlSalud="dataControlSalud"
            v-on:dataDiscapacidad="dataDiscapacidad"
            v-on:dataSemilla="dataSemilla"
            v-on:dataStep="dataStep"/>
        </q-step>

        <q-step
          :name="2"
          title="Cuidados culturales"
          icon="create_new_folder"
          :done="step > 2"
        >
          <SemillaDatoCultural
            :tipoCuidador="tipoCuidador"
            :datoAlimentacion="datoAlimentacion"
            :nutricionMedidas="nutricionMedidas"
            :controlSalud="controlSalud"
            :discapacidad="discapacidad"
            :semilla="semilla"
            v-on:dataStep="dataStep"
          />
        </q-step>


      </q-stepper>

    </div>
  </div>
</template>
<script>

import Semilla from "./Semilla.vue";
import SemillaDatoCultural from "./SemillaDatoCultural.vue";
import DatosSeguimientoSemilla from "./DatosSeguimientoSemilla.vue";

export default {
  nombre: "TabsSemilla",
  components: {
    Semilla,
    SemillaDatoCultural,
    DatosSeguimientoSemilla
  },
  methods: {
    dataTipoCuidador(data) {
      this.tipoCuidador = data
    },
    dataDatoAlimentacion(data) {
      this.datoAlimentacion = data
    },
    dataNutricionMedidas(data) {
      this.nutricionMedidas = data
    },
    dataControlSalud(data) {
      this.controlSalud = data
    },
    dataDiscapacidad(data) {
      if(data !== null){
        this.discapacidad = data
      }
    },
    dataSemilla(data) {
      this.semilla = data
    },
    dataStep(data) {
      this.step = data
    }
  },
  data() {
    return {
      dense: true,
      step: 1,
      tab: "Semilla",

      tipoCuidador: null,
      datoAlimentacion: null,
      nutricionMedidas: null,
      controlSalud: null,
      discapacidad: null,
      semilla: null

    }

  }
}
</script>
