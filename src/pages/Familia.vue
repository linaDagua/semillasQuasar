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
          <q-item-label class="text-bold">Familia</q-item-label>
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
      <q-form ref="formulario" @submit.prevent.stop="onSubmit" @reset.prevent.stop="onReset">
        <div class="row q-gutter-md justify-around">
          <div class="col-xl-5 col-md-5 col-sm-12 col-xs-12 q-col-gutter-y-xs">
            <q-banner rounded inline-actions class="text-white bg-accent ">
              <template>
                <q-icon name="woman" color="white" size="xs"/>
              </template>
              MADRE
            </q-banner>

            <q-select
              outlined
              :dense="dense"
              v-model="madre.nivelEscolaridad"
              :options="nivelesEstudio"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Nivel de escolaridad*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <q-select
              outlined
              :dense="dense"
              v-model="madre.ocupacion"
              :options="ocupaciones"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Ocupación*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>

            <q-select
              v-if="padre.nivelEscolaridad === 2 || padre.nivelEscolaridad === 3"
              outlined
              :dense="dense"
              v-model="madre.habEscolaridad"
              :options="habilidadesEscolaridad"
              option-label="nombre"
              multiple
              emit-value
              map-options
              label="conocimiento"
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                <q-item
                  v-bind="itemProps"
                  v-on="itemEvents"
                >
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)"/>
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <q-select
              outlined
              :dense="dense"
              v-model="madre.sitLaboral"
              :options="laboral"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Situación laboral*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <label>¿Aporta al sustento económico?*</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="madre.aportaSustentoEc"
              >
                <q-radio
                  keep-color
                  v-model="madre.aportaSustentoEc"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="madre.aportaSustentoEc"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <q-banner rounded inline-actions class="text-white bg-accent ">
              <template>
                <q-icon name="person" color="white" size="xs"/>
              </template>
              PADRE
            </q-banner>

            <q-input
              ref="fechaNacimiento"
              outlined
              :dense="dense"
              v-model="padre.fechaNacimiento"
              mask="date"
              :rules="['date']"
              label="Fecha de nacimiento*"
              placeholder="YYYY/MM/DD"
              @change="obtenerDatosLunaSol()"
            >
              <template v-slot:append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy>
                    <q-date
                      v-model="fechaNacimientoTemporal"
                      today-btn
                      :locale="myLocale"
                      :options="optionsFn"
                    >
                      <div class="row items-center justify-end q-gutter-sm">
                        <q-btn
                          label="Cancelar"
                          color="primary"
                          flat
                          v-close-popup
                        />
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


            <q-select
              outlined
              :dense="dense"
              v-model="padre.nivelEscolaridad"
              :options="nivelesEstudio"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Nivel de escolaridad*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <q-select
              outlined
              :dense="dense"
              v-model="padre.ocupacion"
              :options="ocupaciones"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Ocupación*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>

            <q-select
              v-if="padre.nivelEscolaridad === 2 || padre.nivelEscolaridad === 3"
              outlined
              :dense="dense"
              v-model="padre.habEscolaridad"
              :options="habilidadesEscolaridad"
              option-label="nombre"
              multiple
              emit-value
              map-options
              label="conocimiento"
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                <q-item
                  v-bind="itemProps"
                  v-on="itemEvents"
                >
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)"/>
                  </q-item-section>
                </q-item>
              </template>
            </q-select>

            <q-select
              outlined
              :dense="dense"
              v-model="padre.sitLaboral"
              :options="laboral"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Situación laboral*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <label>¿Aporta al sustento económico?*</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="padre.aportaSustentoEc"
              >
                <q-radio
                  keep-color
                  v-model="padre.aportaSustentoEc"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="padre.aportaSustentoEc"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <q-banner rounded inline-actions class="text-white bg-accent ">
              <template>
                <q-icon name="cottage" color="white" size="xs"/>
              </template>
              CARACTERISTICAS DE LA VIVIENDA DEL BENEFICIARIO
            </q-banner>
            <q-select
              outlined
              :dense="dense"
              v-model="vivienda.tipoVivienda"
              :options="tiposVivienda"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Tipo de Vivienda*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <q-select
              outlined
              :dense="dense"
              v-model="vivienda.tipoTenenciaViv"
              :options="tiposVivienda"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Tipo de tenencia de la Vivienda*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <label class="text-bold">TIEMPO DE PERMANENCIA DEL NUCLEO FAMILIAR EN EL BARRIO O CORREGIMIENTO
            </label>
            <q-input
              type="number"
              outlined :dense="dense"
              v-model="vivienda.ocupacion"
              label="Años"
              lazy-rules
              :rules="[requerido()]"
            ></q-input>

            <q-select

              outlined
              :dense="dense"
              v-model="vivienda.personasNucleo"
              :options="riesgosVivienda"
              option-label="nombre"
              multiple
              emit-value
              map-options
              label="¿Reconoce los riesgos que puedan afectar su vivienda?"
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                <q-item
                  v-bind="itemProps"
                  v-on="itemEvents"
                >
                  <q-item-section>
                    <q-item-label v-html="opt.nombre"></q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-toggle :value="selected" @input="toggleOption(opt)"/>
                  </q-item-section>
                </q-item>
              </template>
            </q-select>
            <q-input
              type="number"
              outlined :dense="dense"
              v-model="vivienda.personasNucleoNumero"
              label="Número de personas que conforman el nucleo familar y
conviven en la misma vivienda"
              lazy-rules
              :rules="[requerido()]"
            ></q-input>


            <q-banner rounded inline-actions class="text-white bg-accent ">
              <template>
                <q-icon name="house" color="white" size="xs"/>
              </template>
              CONDICIONES DE HABITABILIDAD
            </q-banner>

            <label>¿Las niñas y niños duermen con adultos en la misma habitación?</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="condicionesHab.niniosDuermenConAdHab"
              >
                <q-radio keep-color
                         v-model="condicionesHab.niniosDuermenConAdHab"
                         val="si"
                         label="Si"
                         color="green"
                         lazy-rules
                />
                <q-radio keep-color
                         v-model="condicionesHab.niniosDuermenConAdHab"
                         val="no"
                         label="No"
                         color="red"
                         lazy-rules
                />
              </q-field>
            </div>

            <label>¿Las niñas o niños duermen con adultos en la misma cama?</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="condicionesHab.niniosDuermenConAdCam"
              >
                <q-radio keep-color
                         v-model="condicionesHab.niniosDuermenConAdCam"
                         val="si"
                         label="Si"
                         color="green"
                         lazy-rules
                />
                <q-radio keep-color
                         v-model="condicionesHab.niniosDuermenConAdCam"
                         val="no"
                         label="No"
                         color="red"
                         lazy-rules
                />
              </q-field>
            </div>

            <label>¿La vivienda cuenta con espacios independientes para dormitorio, cocina y baños?</label>
            <div class="q-gutter-sm">

              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="condicionesHab.vivCuentaEspaciosInd"
              >
                <q-radio keep-color
                         v-model="condicionesHab.vivCuentaEspaciosInd"
                         val="si"
                         label="Si"
                         color="green"
                         lazy-rules
                />
                <q-radio keep-color
                         v-model="condicionesHab.vivCuentaEspaciosInd"
                         val="no"
                         label="No"
                         color="red"
                         lazy-rules
                />
              </q-field>
            </div>

            <label>¿La vivienda cuenta con espacios aseados?*
              <q-btn round dense flat icon="info" color="cyan">
                <q-tooltip
                  content-class="bg-red" :offset="[10, 10]">
                  Verificación a traves de visita domiciliaria
                </q-tooltip>
              </q-btn>
            </label>
            <div class="q-gutter-sm">

              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="condicionesHab.vivEspaciosAseados"
              >
                <q-radio keep-color
                         v-model="condicionesHab.vivEspaciosAseados"
                         val="si"
                         label="Si"
                         color="green"
                         lazy-rules
                />
                <q-radio keep-color
                         v-model="condicionesHab.vivEspaciosAseados"
                         val="no"
                         label="No"
                         color="red"
                         lazy-rules
                />

              </q-field>
            </div>


          </div>
          <div class="col-xl-5 col-md-5 col-sm-12 col-xs-12 q-col-gutter-y-xs">

              <label>En el núcleo familiar del beneficiario (Mujer gestante- niñas o niños menores de cinco (5) años):
                <q-btn round dense flat icon="info" color="cyan">
                  <q-tooltip
                    content-class="bg-red" :offset="[10, 10]">
                    Verificación a traves de visita domiciliaria
                  </q-tooltip>
                </q-btn>
              </label>
              <q-select
                outlined
                :dense="dense"
                v-model="condicionesHab.menoresGestanteDuermenEn"
                :options="dondeDuermen"
                option-label="nombre"
                multiple
                label=" Duermen en"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <q-select
                outlined
                :dense="dense"
                v-model="condicionesHab.serviciosDomiciliarios"
                :options="Servicios"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="El núcleo familiar tiene acceso a los siguientes servicios domiciliario"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>


              <q-select
                outlined
                :dense="dense"
                v-model="condicionesHab.obtencionesDeAgua"
                :options="obtencionesDeAgua"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="El agua que consumen y utilizan para la preparación de los alimentos la obtienen de"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <label>¿El núcleo familiar recibe el servicio de agua con regularidad, es decir todos los días?
              </label>
              <div class="q-gutter-sm">

                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="condicionesHab.aguaRegular"
                >
                  <q-radio keep-color
                           v-model="condicionesHab.aguaRegular"
                           val="si"
                           label="Si"
                           color="green"
                           lazy-rules
                  />
                  <q-radio keep-color
                           v-model="condicionesHab.aguaRegular"
                           val="no"
                           label="No"
                           color="red"
                           lazy-rules
                  />

                </q-field>
              </div>
              <label>¿El agua que se usa para consumo en el hogar, se le realiza algún tratamiento para potabilizarla?
              </label>
              <div class="q-gutter-sm">

                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="condicionesHab.aguaTratada"
                >
                  <q-radio keep-color
                           v-model="condicionesHab.aguaTratada"
                           val="si"
                           label="Si"
                           color="green"
                           lazy-rules
                  />
                  <q-radio keep-color
                           v-model="condicionesHab.aguaTratada"
                           val="no"
                           label="No"
                           color="red"
                           lazy-rules
                  />
                </q-field>
              </div>
              <!--              <q-input
                              v-if="condicionesHab.aguaTratada === 'si'"
                              outlined :dense="dense"
                              v-model="vivienda.personasNucleo"
                              label="¿Cuál?*"
                              lazy-rules
                              :rules="[requerido(), min(3), soloTexto()]"
                            ></q-input>-->

              <q-select
                v-if="condicionesHab.aguaTratada === 'si'"
                outlined
                :dense="dense"
                v-model="condicionesHab.aguaTratadaRpta"
                :options="metodosPurificacion"
                option-value="id"
                option-label="name"
                emit-value
                map-options
                label="¿Cuál?*"
                lazy-rules
                :rules="[select()]"
              >
              </q-select>

              <q-select
                outlined
                :dense="dense"
                v-model="condicionesHab.tratamientoBasura"
                :options="tratamientoDeBasura"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="¿Cuál es el tratamiento que le dan a las basuras?*"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
              <q-select
                outlined
                :dense="dense"
                v-model="condicionesHab.tipoSanitario"
                :options="tipoSanitario"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                label="¿Con que tipo de sanitario cuenta el hogar?*"
                lazy-rules
                :rules="[select()]"
              >
              </q-select>

              <label>¿El sanitario es de uso exclusivo para la familia o es compartido con otras familias?
              </label>
              <div class="q-gutter-sm">

                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="condicionesHab.sanitarioPropio"
                >
                  <q-radio keep-color
                           v-model="condicionesHab.sanitarioPropio"
                           val="si"
                           label="Si"
                           color="green"
                           lazy-rules
                  />
                  <q-radio keep-color
                           v-model="condicionesHab.sanitarioPropio"
                           val="no"
                           label="No"
                           color="red"
                           lazy-rules
                  />
                </q-field>
              </div>

              <q-select
                outlined
                :dense="dense"
                v-model="condicionesHab.cercaViviendaCuenta"
                :options="cercaViviendaCuenta"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="Cerca de la vivienda cuenta con:"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <q-banner rounded inline-actions class="text-white bg-accent ">
                <template>
                  <q-icon name="group" color="white" size="xs"/>
                </template>
                RELACIONES FAMILIARES
              </q-banner>

              <q-select
                outlined
                :dense="dense"
                v-model="relacionesFamiliares.comparteDificultades"
                :options="grupoSocial"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="El núcleo familiar comparte sus dificultades con"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <q-select
                outlined
                :dense="dense"
                v-model="relacionesFamiliares.comparteAcontecimEsp"
                :options="grupoSocial"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="El núcleo familiar comparte sus acontecimientos especiales con"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>
            <q-select
              outlined
              :dense="dense"
              v-model="relacionesFamiliares.parentesco"
              :options="parentescos"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="¿Con quién permanece la niña o el niño una vez sale de la unidad de servicio?*"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
              <label>
                ¿cuáles de estas actividades realiza el núcleo familiar de las mujeres gestantes/ niñas/niños menores de
                cinco (5) años durante la semana para fortalecer el diálogo, vínculos familiares y lazos afectivos?
              </label>
              <q-select
                outlined
                :dense="dense"
                v-model="relacionesFamiliares.actividades"
                :options="actividades"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="Actividades"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <label>
                Las acciones de cuidado de las niñas y los niños menores de cinco (5) años en el núcleo familiar son:
              </label>
              <q-select
                outlined
                :dense="dense"
                v-model="condicionesHab.accionesCuidado"
                :options="accionesCuidado"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="Acciones"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <label>
                ¿Cuál es el motivo mas frecuente de disgusto entre los adultos del núcleo familiar?
              </label>
              <q-select
                outlined
                :dense="dense"
                v-model="relacionesFamiliares.motivosDisgusto"
                :options="motivosDisgusto"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="Motivos de disguto"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <label>
                ¿Cómo se intenta solucionar los problemas dentro del núcleo familiar?
              </label>
              <q-select
                outlined
                :dense="dense"
                v-model="relacionesFamiliares.problemasNucleoFamiliar"
                :options="problemasNucleoFamiliar"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="Maneras"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <label>
                Los adultos que conforman el núcleo familiar permiten que las niñas o los niños participen en alguna de las siguientes actividades del hogar
              </label>
              <q-select
                outlined
                :dense="dense"
                v-model="relacionesFamiliares.actividadesHogar"
                :options="actividadesHogar"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="Actividades"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

              <label>
                ¿Que tipo de reconocimientos o incentivos se le dan a las niñas o los niños menores de cinco (5) años por sus logros?
              </label>
              <q-select
                outlined
                :dense="dense"
                v-model="relacionesFamiliares.incentivosNinio"
                :options="incentivosNinio"
                option-label="nombre"
                multiple
                emit-value
                map-options
                label="Reconocimientos"
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:option="{ itemProps, itemEvents, opt, selected, toggleOption }">
                  <q-item
                    v-bind="itemProps"
                    v-on="itemEvents"
                  >
                    <q-item-section>
                      <q-item-label v-html="opt.nombre"></q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-toggle :value="selected" @input="toggleOption(opt)"/>
                    </q-item-section>
                  </q-item>
                </template>
              </q-select>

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

<script>
import {Moon} from "lunarphase-js";
import Luna from "../models/Luna";
import ApiLuna from "../models/ApiLuna";
import Sol from "../models/Sol";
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
  name: "datos",
  data() {
    return {
      dense: true,
      madre: {
        fechaNacimiento: "",
        nivelEscolaridad: null,
        ocupacion: "",
        habEscolaridad: null,
        sitLaboral: null,
        aportaSustentoEc: null
      },
      padre: {
        fechaNacimiento: "",
        nivelEscolaridad: null,
        ocupacion: "",
        habEscolaridad: null,
        sitLaboral: null,
        aportaSustentoEc: null
      },
      vivienda: {
        tipoVivienda: null,
        tipoTenenciaViv: null,
        riesgos: null,
        personasNucleo: null
      },
      condicionesHab: {
        niniosDuermenConAdHab: null,
        niniosDuermenConAdCam: null,
        vivCuentaEspaciosInd: null,
        vivEspaciosAseados: null,
        menoresGestanteDuermenEn: null,
        obtencionesDeAgua: null,
        aguaRegular: null,
        aguaTratada: null,
        aguaTratadaRpta: null,
        tratamientoBasura: null,
        tipoSanitario: null,
        sanitarioPropio: null,
        cercaViviendaCuenta: null
      },
      relacionesFamiliares: {
        comparteDificultades: null,
        comparteAcontecimEsp: null,
        parentesco: null,
        actividades: null,
        accionesCuidado: null,
        motivosDisgusto: null,
        problemasNucleoFamiliar: null,
        actividadesHogar: null,
        incentivosNinio: null
      },


      datos: {
        horaNacimiento: "",
        manifestacionNat: null,
        realizoRitual: "",
        lugarParto: null,
        lugarPartoOtro: null,
        acompParto: null,
        tipoParto: null,
        posicionNacimiento: null,
        caractNacimiento: null,
        realizoPracticas: null,
        realizoPracticasRpta: null,
        elementoCordon: "",
        elementoCordonOtro: "",
        siembracordon: "",
        ritualFortHabilidades: null,
        ritualFortHabilidadesCuales: "",
        quienOriento: null,
        don: null,
        donRpta: null,
        ninioacomEspacios: null
      },


      //respuestaCerrada => para inputs select con SI  o NO
      respuestaCerrada: [
        {
          nombre: 'Si',
          id: 1
        },
        {
          nombre: 'No',
          id: 2
        }],
      posicionNacimiento: [
        {
          nombre: 'De cabeza',
          id: 1
        },
        {
          nombre: 'Cara o frente',
          id: 2
        },
        {
          nombre: 'De pies',
          id: 3
        },
        {
          nombre: 'Cordón umbilical envuelto en el cuello',
          id: 4
        }
      ],
      lugarParto: [
        {
          nombre: 'Casa',
          id: 1
        },
        {
          nombre: 'Hospital',
          id: 2
        },
        {
          nombre: 'Huerta',
          id: 3
        },
        {
          nombre: 'Camino',
          id: 4
        },

        {
          nombre: 'Otro lugar',
          id: 5
        }
      ],
      acomParto: [
        {
          nombre: 'Partera',
          id: 1
        },
        {
          nombre: 'Sola',
          id: 2
        },
        {
          nombre: 'Familiar',
          id: 3
        },
        {
          nombre: 'Esposo',
          id: 4
        },
        {
          nombre: 'Vecino',
          id: 5
        },
        {
          nombre: 'Médico occidental',
          id: 6
        },
        {
          nombre: 'Enfermera',
          id: 7
        },
        {
          nombre: 'Dinamizador',
          id: 8
        }
      ],
      tipoParto: [
        {
          nombre: 'Natural',
          id: 1
        },
        {
          nombre: 'Cesárea',
          id: 2
        },

      ],
      quienOriento: [
        {
          nombre: 'Mayor espiritual',
          id: 1
        },
        {
          nombre: 'Partera',
          id: 2
        },
        {
          nombre: 'Abuelo',
          id: 3
        },
        {
          nombre: 'Madre',
          id: 4
        }
      ],
      caractNacimiento: [
        {
          nombre: 'Puño abierto',
          id: 1
        },
        {
          nombre: 'Puño cerrado',
          id: 2
        },
        {
          nombre: 'Cordón enredado en el cuello',
          id: 3
        },
        {
          nombre: 'Otro',
          id: 4
        }
      ],
      elementoCordon: [
        {
          nombre: 'Carrizo',
          id: 1
        },
        {
          nombre: 'Tijera',
          id: 2
        },

        {
          nombre: 'Otro',
          id: 3
        }
      ],
      practicas: [
        {
          nombre: 'Mal de ojo',
          id: 1
        },
        {
          nombre: 'Pujo',
          id: 2
        },
        {
          nombre: 'Susto',
          id: 3
        }

      ],
      ritualFortHabilidades: [
        {
          nombre: 'Para que hable rápido',
          id: 1
        },
        {
          nombre: 'Para que camine',
          id: 2
        },
        {
          nombre: 'No se enferme',
          id: 3
        },
        {
          nombre: 'Otro',
          id: 4
        },

      ],
      manifestaciones: [
        {
          nombre: 'Lluvia',
          id: 1
        },
        {
          nombre: 'Trueno',
          id: 2
        },
        {
          nombre: 'Sonido del animal',
          id: 3
        },
        {
          nombre: 'Duende',
          id: 4
        },
        {
          nombre: 'Arco',
          id: 5
        },
        {
          nombre: 'Viento',
          id: 6
        },
        {
          nombre: 'Color de las nubes',
          id: 7
        },
        {
          nombre: 'Nacimiento de un animal',
          id: 8
        },
      ],
      ninioacomEspacios: [
        {
          nombre: 'La huerta',
          id: 1
        },
        {
          nombre: 'Asamblea',
          id: 2
        },
        {
          nombre: 'Minga',
          id: 3
        },

      ],
      dones: [
        {
          nombre: 'Tejedor',
          id: 1
        },
        {
          nombre: 'Pulseador',
          id: 2
        },
        {
          nombre: 'Medico tradicional',
          id: 3
        },

      ],
      personasAcudir: [
        {
          nombre: 'Pastor',
          id: 1
        },
        {
          nombre: 'Kiwe thegna',
          id: 2
        },
        {
          nombre: 'Mamá',
          id: 3
        },
        {
          nombre: 'Abuela',
          id: 4
        },

      ],
      tiemposCuidadoDieta: [
        {
          nombre: 'Menos de un mes',
          id: 1
        },
        {
          nombre: '1 mes',
          id: 2
        },
        {
          nombre: 'Entre 1 a 2 meses',
          id: 3
        },
        {
          nombre: 'Entre 3 a 5 meses',
          id: 4
        },

      ],
      cuidadosAlimentosDieta: [
        {
          nombre: 'Gallanas de patio',
          id: 1
        },
        {
          nombre: 'Arracacha',
          id: 2
        },
        {
          nombre: 'Ovejo',
          id: 3
        },
        {
          nombre: 'Papa',
          id: 4
        },
        {
          nombre: 'Plantas medicinales',
          id: 5
        },
      ],
      practicasFamiliares: [
        {
          nombre: 'Sembrar',
          id: 1
        },
        {
          nombre: 'Cuidar animales',
          id: 2
        },
        {
          nombre: 'Tejer',
          id: 3
        },
        {
          nombre: 'Otro',
          id: 4
        }
      ],

      habitosMadre: [
        {
          nombre: 'Cigarrillo',
          id: 1
        },
        {
          nombre: 'Bebidas Alcohólicas',
          id: 2
        },
        {
          nombre: 'Medicamentos con prescripción médica',
          id: 3
        },
        {
          nombre: 'Medicamentos con prescripción médica',
          id: 4
        },
        {
          nombre: 'Sustancias psicoactivas',
          id: 5
        },
        {
          nombre: 'Otro (cuál)',
          id: 6
        }
      ],
      semanasGestacion: [
        {
          nombre: '1',
          id: 1
        },
        {
          nombre: '2',
          id: 2
        },
        {
          nombre: '3',
          id: 3
        },
        {
          nombre: '4',
          id: 4
        },
        {
          nombre: '5',
          id: 5
        },
        {
          nombre: '6',
          id: 6
        },
        {
          nombre: '7',
          id: 7
        },
        {
          nombre: '8',
          id: 8
        }
      ],
      capacitacionRecibidaEnGestacion: [
        {
          nombre: 'Promoción de la Salud y prevención de enfermedades',
          id: 1
        },
        {
          nombre: 'Fortalecimiento de los vínculos afectivos',
          id: 2
        },
        {
          nombre: 'Promoción del desarrollo infantil',
          id: 3
        },
        {
          nombre: 'Nutrición y Lactancia Materna',
          id: 4
        },
        {
          nombre: 'Otro, ¿Cuál?',
          id: 5
        },
      ],
      estimulacionSemillaGestacion: [
        {
          nombre: 'Hablar',
          id: 1
        },
        {
          nombre: 'Cantar',
          id: 2
        },
        {
          nombre: 'Acariciar el vientre.',
          id: 3
        },

      ],

      //BENEFICIARIO COMO MADRE GESTANTE
      busqueda: {
        buscandoBeneficiario: false,
        estadoMensaje: false,
        mensajeBuesqueda: "Buscando duplicidad...",
        color: ""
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
        }
      },
      slotDog: null,
      beneficiarioEdades: {
        mayor1Anio: false,
        menor4anios: false,
        menor5anios: false,
      },
      edadBeneficiario: 0,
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
        familiaResguardo: "",
        fechaNacimiento: "",
        rangoEdad: "",
        rangoEdadActual: "",
        crtPertenece: "",
        hablaLenguaNativa: "",
        darNombreCompleto: "",
        darParentesco: null,
        darNumeroContacto: "",
        afiliadoSGSSS: null,
        razonNoAfiliadoSGSSS: "",
        nombreEPS: "",
        carneVacunacion: null,
        razonNocarneVacunacion: "",
        valoracionOftamologica: "",
        alergicoMedicamento: "",
        alimentadoUnicamenteLM: "",
        carneActualizadoCD: "",
        fechaUltimoControlCD: "",
        atencionCompOtraEntidad: "",
        encargadoRealizaOtraActividad: "",
        cuentaConDiagnosticoMedico: "",
        discapacidades: [],
      },
      independenciaFuncional: [
        {
          name: 'Independiente',
          id: 1
        },
        {
          name: 'Independiente con apoyo',
          id: 2
        },
        {
          name: 'Independencia restringida',
          id: 3
        },
        {
          name: 'Dependencia',
          id: 4
        },
      ],
      opcionesDominioIdioma: [
        {
          name: 'Lo habla',
          id: 1
        },
        {
          name: 'Lo escribe',
          id: 2
        },
        {
          name: 'Lo lee',
          id: 2
        },
      ],
      options: [
        {
          name: 'Movilidad/Física',
          id: 1
        },
        {
          name: 'Sensorial',
          id: 2
        },
        {
          name: 'Mental',
          id: 3
        },
        {
          name: 'Múltiple',
          id: 4
        }
      ],
      nivelesEstudio: [
        {
          nombre: 'No aplica',
          id: 1
        },
        {
          nombre: 'Ninguno',
          id: 2
        },
        {
          nombre: 'Primaria',
          id: 3
        },
        {
          nombre: 'Secundaria',
          id: 4
        },
        {
          nombre: 'Técnico',
          id: 5
        },
        {
          nombre: 'Tecnólogo',
          id: 6
        },
        {
          nombre: 'Universitario',
          id: 7
        },
        {
          nombre: 'Postgrado',
          id: 8
        }
      ],
      habilidadesEscolaridad: [
        {
          nombre: 'Sabe leer',
          id: 1
        },
        {
          nombre: 'Sabe escribir',
          id: 2
        },
      ],
      ocupaciones: [
        {
          nombre: 'Agricultor',
          id: 1
        },
        {
          nombre: 'Trabajador independiente',
          id: 2
        },
        {
          nombre: 'Empleado público',
          id: 3
        },
        {
          nombre: 'Otro',
          id: 4
        },
      ],
      laboral: [
        {
          nombre: 'Empleado',
          id: 1
        },
        {
          nombre: 'Desempleado',
          id: 2
        },
      ],
      tiposVivienda: [
        {
          nombre: 'Propia',
          id: 1
        },
        {
          nombre: 'Familiar',
          id: 2
        },
        {
          nombre: 'En arriendo o subarriendo',
          id: 3
        },
        {
          nombre: 'Ocupante de hecho o poseedor',
          id: 4
        },
        {
          nombre: 'En concesión',
          id: 5
        },
        {
          nombre: 'Titulación comunitaria',
          id: 6
        }
      ],
      riesgosVivienda: [
        {
          nombre: 'Naturales',
          id: 1
        },
        {
          nombre: 'Actividades hechas por humanos',
          id: 2
        },
        {
          nombre: 'Sociales',
          id: 3
        },
      ],
      dondeDuermen: [
        {
          nombre: 'Hamaca',
          id: 1
        },
        {
          nombre: 'Cama',
          id: 2
        },
        {
          nombre: 'Colchoneta',
          id: 3
        },
        {
          nombre: 'Estera',
          id: 4
        },
        {
          nombre: 'Otro, ¿Cuál?',
          id: 5
        },
      ],
      Servicios: [
        {
          nombre: 'Energia',
          id: 1
        },
        {
          nombre: 'Acueducto',
          id: 2
        },
        {
          nombre: 'Alcantarillado',
          id: 3
        },
        {
          nombre: 'Gas natural',
          id: 4
        },
        {
          nombre: 'Internet',
          id: 5
        },
        {
          nombre: 'Telefonía celular',
          id: 6
        },

      ],
      obtencionesDeAgua: [
        {
          nombre: 'Acueducto',
          id: 1
        },
        {
          nombre: 'Aguatero',
          id: 2
        },
        {
          nombre: 'Pozo-Aljib',
          id: 3
        },
        {
          nombre: 'Agua Lluvia',
          id: 4
        },
        {
          nombre: 'Rio, Quebrada, Manantial',
          id: 5
        },
        {
          nombre: 'Agua embotellada o en bolsa',
          id: 6
        },
        {
          nombre: 'Pila Pública',
          id: 7
        },
        {
          nombre: 'Carro Tanque',
          id: 8
        },
      ],
      metodosPurificacion: [
        {
          name: 'La hierven',
          id: 1
        },
        {
          name: 'La purifican con cloro',
          id: 2
        },
        {
          name: 'Utilizan filtro',
          id: 3
        },
        {
          name: 'La decantan',
          id: 4
        },
        {
          name: 'Pastillas purificadoras',
          id: 5
        },
        {
          name: 'Otra',
          id: 6
        }
      ],
      tratamientoDeBasura: [
        {
          nombre: 'La recoge personal del servicio de aseo',
          id: 1
        },
        {
          nombre: 'La tiran al rio o fuente hídrica',
          id: 2
        },
        {
          nombre: 'La entierran',
          id: 3
        },
        {
          nombre: 'La recoge un servicio informal',
          id: 4
        },
        {
          nombre: 'La queman',
          id: 5
        },
        {
          nombre: 'La tiran al patio o aun lote',
          id: 6
        },
        {
          nombre: 'Reutilizan los desperdicios orgánicos para producir abono',
          id: 7
        },
        {
          nombre: 'Otro ¿Cuál?*',
          id: 8
        }
      ],
      tipoSanitario: [
        {
          nombre: 'Inodoro conectado al alcantarillado',
          id: 1
        },
        {
          nombre: 'Inodoro conectado a pozo séptico',
          id: 2
        },
        {
          nombre: 'Letrina',
          id: 3
        },
        {
          nombre: 'Otro ¿Cuál?*',
          id: 4
        }
      ],
      cercaViviendaCuenta: [
        {
          nombre: 'Vias de acceso',
          id: 1
        },
        {
          nombre: 'Sedes educativas',
          id: 2
        },
        {
          nombre: 'Bibliotecas publicas y privadas',
          id: 3
        },
        {
          nombre: 'Centro de salud / Hospital',
          id: 4
        },
        {
          nombre: 'Chagra',
          id: 5
        },
        {
          nombre: 'Transporte público',
          id: 6
        },
        {
          nombre: 'Ludotecas',
          id: 7
        },
        {
          nombre: 'Parques con estructura para la recreación de las niñas y los niños',
          id: 8
        },
        {
          nombre: 'Río',
          id: 9
        },
        {
          nombre: 'Lugares Sagrados',
          id: 10
        },

        {
          nombre: 'Otro ¿Cuál?',
          id: 11
        }
      ],
      grupoSocial: [
        {
          nombre: 'Familiares',
          id: 1
        },
        {
          nombre: 'Comunidad',
          id: 2
        },
        {
          nombre: 'Amigos',
          id: 3
        },
        {
          nombre: 'No los comparten',
          id: 4
        }
      ],
      parentescos: [
        {
          nombre: 'Madre',
          id: 1
        },
        {
          nombre: 'padre',
          id: 2
        },
        {
          nombre: 'Madrastra/Padrastro',
          id: 3
        },
        {
          nombre: 'Madre sustituta',
          id: 4
        },
        {
          nombre: 'Hermano(a)',
          id: 5
        },
        {
          nombre: 'Primo(a)',
          id: 6
        },
        {
          nombre: 'Pariente',
          id: 7
        },
        {
          nombre: 'Empleada/Niñera',
          id: 8
        },
        {
          nombre: 'Padrino/Padrina',
          id: 9
        },
        {
          nombre: 'Abuelo/Abuela',
          id: 10
        },
        {
          nombre: 'Sobrino(a)',
          id: 11
        },
        {
          nombre: 'Cuñado(a)',
          id: 12
        },
        {
          nombre: 'Amigo(a)',
          id: 13
        },
        {
          nombre: 'Vecino(a)',
          id: 14
        }
      ],
      actividades: [
        {
          nombre: 'Visita al parque',
          id: 1
        },
        {
          nombre: 'Lecturas',
          id: 2
        },
        {
          nombre: 'Juegos (de mesa, rondas, etc…)',
          id: 3
        },
        {
          nombre: 'Fiestas infantiles',
          id: 4
        },
        {
          nombre: 'Ven televisión',
          id: 5
        },
        {
          nombre: 'Desarrollo de manualidades o actividades que motiven el aprendizaje',
          id: 6
        },
        {
          nombre: 'Desarrollo de artesanias y/o actividades diarias propias de su tradición y cultura',
          id: 7
        },
        {
          nombre: 'Desarrollo de actividades comunitarias (festejos familiares,rituales',
          id: 8
        },
        {
          nombre: 'Actividades musicales y folclóricas',
          id: 9
        },
        {
          nombre: 'Paseos familiares',
          id: 10
        },
        {
          nombre: 'Mingas ( Aplica para comunidades indígenas)',
          id: 11
        },
        {
          nombre: 'Preparación de alimentos',
          id: 12
        },
        {
          nombre: 'Rutinas de Aseo e higiene personal',
          id: 13
        },
        {
          nombre: 'Labores domésticas',
          id: 14
        },
        {
          nombre: 'Oficios relacionados con el trabajo de los padres',
          id: 15
        }
      ],
      accionesCuidado: [
        {
          nombre: 'Exclusivas de la Madre',
          id: 1
        },
        {
          nombre: 'Exclusivas del Padre',
          id: 2
        },
        {
          nombre: 'Se delegan a otros miembros de la familia',
          id: 3
        },
        {
          nombre: 'Se le delegan a hermanos mayores de edad',
          id: 4
        },
        {
          nombre: 'Se comparten las acciones entre los miembros del núcleo\n' +
            'familiar',
          id: 5
        }
      ],
      motivosDisgusto: [
        {
          nombre: 'Problemas económicos',
          id: 1
        },
        {
          nombre: 'Manejo de autoridad',
          id: 2
        },
        {
          nombre: 'Dificultades en la comunicación',
          id: 3
        },
        {
          nombre: 'Permitir que otras personas ajenas al núcleo familiar\n' +
            'opinen sobre la dinámica familiar',
          id: 4
        },
        {
          nombre: 'Manejo de tiempo y reponsabilidades',
          id: 5
        },
        {
          nombre: 'Abandono',
          id: 6
        },
        {
          nombre: 'Otro, ¿cuál?',
          id: 7
        }
      ],
      problemasNucleoFamiliar: [
        {
          nombre: 'Dialogando',
          id: 1
        },
        {
          nombre: 'Con agresión física',
          id: 2
        },
        {
          nombre: 'Indiferencia',
          id: 3
        },
        {
          nombre: 'Con agresión verbal',
          id: 4
        },
        {
          nombre: 'Otras personas ajenas al núcleo familiar se involucran para dar solución',
          id: 5
        },
        {
          nombre: 'Otro, ¿cuál?',
          id: 6
        }
      ],

      actividadesHogar: [
        {
          nombre: 'Recoger sus juguetes',
          id: 1
        },
        {
          nombre: 'Organización de espacios de la vivienda',
          id: 2
        },
        {
          nombre: 'Otras rutinas de aseo e higiene',
          id: 3
        },
        {
          nombre: 'Cuidado de mascotas',
          id: 4
        },
        {
          nombre: 'Otro, ¿cuál?',
          id: 5
        }
      ],
      incentivosNinio: [
        {
          nombre: 'Le da un regalo',
          id: 1
        },
        {
          nombre: 'Lo dejan salir a jugar',
          id: 2
        },
        {
          nombre: 'Lo felicitan verbalmente',
          id: 3
        },
        {
          nombre: 'Cuidado de mascotas',
          id: 4
        },
        {
          nombre: 'Otro, ¿cuál?',
          id: 5
        }
      ],


      tipoServiciosuds: [],
      tipoDocumento: [],
      grupoEtnico: [],
      parentesco: [],

      noAplica: {
        nuip: false,
        grupoEtnico: false,
        sgsss: false,
        sgsssNombre: false,
        carneVacunacion: false,
        dietaEspecial: false,
        alergicoMedicamento: false,
        alimentadoUnicamenteLM: false,
        atencionCompOtraEntidad: false,
        encargadoRealizaOtraActividad: false,
      },
      //CIERRE BENEFICIARIO.

      fechaNacimientoTemporal: "2021/01/01",
      fechaUltimoControlCDTemporal: "2021/01/01",
      fechaNacimientoValida: false,
      fechaActual: "",
      apiLuna: new ApiLuna(),
      luna: new Luna(),
      sol: new Sol(),
      infoNasaLuna: [],
      infoNasaSol: [],
      fechaNacimiento: "",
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
    lugarPartoUltimo() {
      return this.lugarParto[this.lugarParto.length - 1].id
    },
    elementoCordonUltimo() {
      return this.elementoCordon[this.elementoCordon.length - 1].id
    },
    acomPartoUltimo() {
      return this.acomParto[this.acomParto.length - 1].id
    },
  },
  //éste metodo es llamado al inicio -> cuando se carga la página.
  mounted() {
    moment.locale('es');

    this.fechaActual = moment(new Date()).format('LL');
    this.obtenerInfoNasaLunaAPI();
    this.obtenerInfoNasaSolAPI();
    this.obtenerTipoServicioudsAPI();
    this.obtenerTipoDocumentoAPI()
    this.obtenerParentescoAPI()
    this.obtenerGrupoEtnicoAPI()

    this.autoLlenadoFormulario()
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
    select() {
      const regex = new RegExp(/^[0-9]*$/)
      return val => (regex.test(val)) || 'Complete este campo'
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
autoLlenadoFormulario() {

      //Madre
      this.madre.fechaNacimiento = "1994/11/26"
      this.madre.nivelEscolaridad = 2
      this.madre.ocupacion = 1
      this.madre.habEscolaridad = this.$faker().random.number({min:10000, max:99999999});
      this.madre.sitLaboral = 1
      this.madre.aportaSustentoEc = "si"
    },

    obtenerFechaDeCalendario() {
      this.beneficiario.fechaNacimiento = "";
      let fechaCalendario = new Date(this.fechaNacimientoTemporal);
      this.obtenerDatosLunaSol(fechaCalendario);
      //obtener los meses que tiene el beneficiario
      var mesesBeneficiario = moment().diff(fechaCalendario, "months", false);


      let duration = moment.duration(moment().diff(fechaCalendario));
      const formatDuration = (duration) => {
        let years = duration.years();
        let months = duration.months();
        let days = duration.days();
        let result = '';
        if (years === 1) {
          result += '1 año ';
        } else if (years > 1) {
          result += years + ' años ';
        }
        if (months === 1) {
          result += '1 mes ';
        } else if (months > 1) {
          result += months + ' meses ';
        }
        if (days === 1) {
          result += '1 dia ';
        } else if (days > 1) {
          result += days + ' dias ';
        } else {
          result += 0 + ' dias '
        }
        return result;
      }

      duration.humanize();
      this.edadBeneficiario = formatDuration(duration)

      //arreglar estas fechas

      //VALIDACIONES PARA SALUD - RANGO DE EDADES MAYOR A 1 AÑO

      if (mesesBeneficiario > 12) {
        this.beneficiarioEdades.mayor1Anio = true;
      }
      if (mesesBeneficiario < 48) {
        this.beneficiarioEdades.menor4anios = true;
      }
      if (mesesBeneficiario < 60) {
        this.beneficiarioEdades.menor5anios = true;
      }


      //rango de edad del niño
      if (mesesBeneficiario >= 0 && mesesBeneficiario < 6) {
        console.log("0 y 6 meses");
        this.beneficiario.rangoEdadActual = 1;
      } else if (mesesBeneficiario >= 6 && mesesBeneficiario <= 12) {
        console.log("6 y 12 meses");
        this.beneficiario.rangoEdadActual = 2;
      } else if (mesesBeneficiario > 12 && mesesBeneficiario <= 24) {
        console.log("1 año a 2 años");
        this.beneficiario.rangoEdadActual = 3;
      } else if (mesesBeneficiario > 24 && mesesBeneficiario <= 36) {
        console.log("2 años a 3 años");
        this.beneficiario.rangoEdadActual = 4;
      } else if (mesesBeneficiario > 36 && mesesBeneficiario <= 48) {
        console.log("3 años a 4 años");
        this.beneficiario.rangoEdadActual = 5;
      } else if (mesesBeneficiario > 48 && mesesBeneficiario <= 60) {
        console.log("4 años a 5 años");
        this.beneficiario.rangoEdadActual = 6;
      } else {
        console.log("No es una fecha valida");
      }

      //INFORMACIÓN PARA NIÑAS Y NIÑOS MENORES DE 6 MESES
      if (mesesBeneficiario >= 0 && mesesBeneficiario < 6) {
        console.log("menor de 6");
        this.obtenerDatosLunaSol(fechaCalendario);
        this.beneficiario.rangoEdad = 1;
      } else if (mesesBeneficiario >= 6 && mesesBeneficiario <= 12) {
        console.log("entre 6 y un año");
        this.beneficiario.rangoEdad = 2;
        this.obtenerDatosLunaSol(fechaCalendario);
      } else if (mesesBeneficiario > 12 && mesesBeneficiario <= 216) {
        console.log("mayor de 1 año");
        this.beneficiario.rangoEdad = 3;
        this.obtenerDatosLunaSol(fechaCalendario);
      } else {
        console.log("No es una fecha valida");
      }
    },
    obtenerDatosLunaSol(fechaCalendario) {
      let fechaNacimiento = "";
      if (this.beneficiario.fechaNacimiento) {
        fechaNacimiento = new Date(this.beneficiario.fechaNacimiento);
      } else {
        fechaNacimiento = fechaCalendario;
        this.beneficiario.fechaNacimiento = moment(fechaNacimiento).format(
          "YYYY/MM/DD"
        );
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
          this.beneficiario.fechaNacimiento
        );
        this.sol = new Sol(
          ep.nombreNasa,
          ep.nombreEsp,
          ep.fecha,
          ep.fechaInicio,
          ep.fechaFin,
          ep.narracion
        );
      }
    },
    async obtenerInfoNasaSolAPI() {
      if (this.isOnline) {
        try {
          let {data} = await this.obtenerDatosSolBD()
          console.log("datos_sol", data)
          this.infoNasaSol = data;
          this.setApiSol(data)
        } catch (e) {
          this.errors = "Error al obtener datos de las fases lunares";
        }
      } else {
        if (this.datosApiSol) {
          this.infoNasaSol = this.datosApiSol

        }
      }

    },
    async obtenerInfoNasaLunaAPI() {
      if (this.isOnline) {

        try {
          let {data} = await this.obtenerDatosLunaBD()
          console.log("datos", data)
          this.infoNasaLuna = data;
          this.setApiLuna(data)

        } catch (e) {
          this.errors = "Error al obtener datos de las fases lunares";
        }
      } else {
        if (this.datosApiLuna) {
          this.infoNasaLuna = this.datosApiLuna
        }
        console.log(this.datosApiLuna)
      }
    },
    async obtenerTipoServicioudsAPI() {
      if (this.isOnline) {
        try {
          let {data} = await this.obtenerDatosTipoServicioudsBD()
          console.log("datos_tiposervicio", data)
          this.tipoServiciosuds = data;
          this.setApiTipoServiciouds(data)
        } catch (e) {
          this.errors = "Error al obtener los tipos de servicio";
        }
      } else {
        if (this.datosApiTipoServiciouds) {
          this.tipoServiciosuds = this.datosApiTipoServiciouds
        }
      }
    },
    async obtenerTipoDocumentoAPI() {
      if (this.isOnline) {
        try {
          let {data} = await this.obtenerDatosTipoDocumentoBD()
          console.log("datos_documento", data)
          this.tipoDocumento = data;
          this.setApiTipoDocumento(data)
        } catch (e) {
          this.errors = "Error al obtener los tipo documento";
        }
      } else {
        if (this.datosApiTipoDocumento) {
          this.tipoDocumento = this.datosApiTipoDocumento
        }
      }
    },
    async obtenerParentescoAPI() {
      if (this.isOnline) {
        try {
          let {data} = await this.obtenerDatosParentescoBD()
          console.log("datos_parentesco", data)
          this.parentesco = data;
          this.setApiParentescos(data)
        } catch (e) {
          this.errors = "Error al obtener los parentescos";
        }
      } else {
        if (this.datosApiParentesco) {
          this.parentesco = this.datosApiParentesco
        }
      }
    },
    async obtenerGrupoEtnicoAPI() {
      if (this.isOnline) {
        try {
          let {data} = await this.obtenerDatosGrupoEtnicoBD()
          console.log("datos_grupo etnico", data)
          this.grupoEtnico = data;
          this.setApiGruposEtnicos(data)
        } catch (e) {
          this.errors = "Error al obtener los grupos etnicos";
        }
      } else {
        if (this.datosApiGrupoEtnico) {
          this.grupoEtnico = this.datosApiGrupoEtnico
        }

      }
    },


    //onSubmit => al guardar el formulario.
    onSubmit() {
      //primero valida los campos
      //this.$refs.formulario.validate();

      this.dialogPorDefecto()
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
        this.datos.lugarPartoOtro = null
      }
    },
    elementoCordonM() {
      if (this.datos.elementoCordon !== this.elementoCordonUltimo) {
        this.datos.elementoCordonOtro = null
      }
    },
    dialogPorDefecto() {
      const dialog = this.$q.dialog({
        message: 'Guardando... 0%',
        progress: true, // we enable default settings
        persistent: true, // we want the user to not be able to close it
        ok: false // we want the user to not be able to close it
      })

      // we simulate some progress here...
      let percentage = 0
      const interval = setInterval(() => {
        percentage = Math.min(100, percentage + Math.floor(Math.random() * 22))

        // we update the dialog
        dialog.update({
          message: `Guardando... ${percentage}%`
        })

        // if we are done, we're gonna close it
        if (percentage === 100) {
          clearInterval(interval)
          setTimeout(() => {
            dialog.hide()
            this.$router.replace({path: 'familia'})
          }, 350)
        }
      }, 500)

    }
  }
};
</script>
