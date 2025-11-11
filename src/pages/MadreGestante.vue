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
          <q-item-label class="text-bold">Madre dadora de vida</q-item-label>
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
                <q-icon name="business" color="white" size="xs" />
              </template>
              INFORMACIÓN DE LA UNIDAD DE SERVICIO (OCULTO)
            </q-banner>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.nombreUDS"
              label="Nombre de la Unidad de Servicio-UDS*"
              lazy-rules
              :rules="[requerido(), soloTexto(), min(3)]"
              readonly
              disable
            ></q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              type="number"
              v-model="gestante.codigoUDS"
              label="Codigo de la UDS en Cuentame*"
              lazy-rules
              :rules="[requerido(), soloNumeros()]"
              readonly
              disable
            ></q-input>
            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.servicioPrestadoUDS"
              :options="tipoServiciosuds"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              label="Servicio prestado en la UDS*"
              lazy-rules
              :rules="[select()]"
              readonly
              disable
            >
            </q-select>
            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="child_care" color="white" size="xs" />
              </template>
                Mujer dadora de vida
            </q-banner>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.primerNombre"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.segundoNombre"
              label="Segundo nombre"
              @blur="$v.gestante.segundoNombre.$touch"
              :error="$v.gestante.segundoNombre.$error"
              :error-message="mensajeError('segundoNombre')"
            ></q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.primerApellido"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                Primer apellido <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.segundoApellido"
              label="Segundo apellido"
              @blur="$v.gestante.segundoApellido.$touch"
              :error="$v.gestante.segundoApellido.$error"
              :error-message="mensajeError('segundoApellido')"
            ></q-input>

            <q-input
              ref="fechaNacimiento"
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.fechaNacimiento"
              mask="date"
              :rules="['date']"
              placeholder="YYYY/MM/DD"
              @change="obtenerDatosLunaSol()"
            >
              <template v-slot:label>
                Fecha de nacimiento <span class="text-weight-bold text-deep-orange">*</span>
              </template>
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

            <p v-if="fechaNacimientoValida">
              La edad es {{ gestante.primerNombre }} es:
              <span class="text-bold">{{ edadgestante }}</span>
            </p>
            <q-list
              v-if="fechaNacimientoValida"
              bordered
              class="rounded-borders"
            >
              <q-expansion-item
                expand-separator
                icon="dark_mode"
                label="Fase lunar"
                header-class="text-indigo-10"
              >
                <div class="q-gutter-y-md" >

                  <q-tabs
                    v-model="tabLuna"
                    dense
                    class="text-grey"
                    active-color="primary"
                    indicator-color="primary"
                    align="justify"
                    narrow-indicator
                  >
                    <q-tab name="habilidadesLuna" label="Habilidades" />
                    <q-tab name="debilidadesLuna" label="Debilidades" />
                  </q-tabs>

                  <q-separator />

                  <q-tab-panels v-model="tabLuna" animated>
                    <q-tab-panel name="habilidadesLuna">
                      <!--HABILIDADES LUNA-->
                      <q-card-section>
                          <span header class="p-4 font-semibold text-bold align-title">
                            {{ luna.nombreNasa }} - {{ luna.nombreEsp }}
                          </span>
                        <q-item-label header class="p-3">{{ apiLuna.fase }} ({{ apiLuna.edad }} días) -
                          {{ apiLuna.imagen }}  </q-item-label>

                        <q-list v-for="(rec, i) in luna.habilidades" :key="i">
                          <transition name="expand">
                            <q-item :class="{splitInfo: showMoreMoon && i >= (luna.habilidades.length/2) }">

                              <q-item-section :class="{readMore: showMoreMoon && i >= (luna.habilidades.length/2) -1}" >
                                <q-item-label >{{rec}}</q-item-label>

                              </q-item-section>

                              <q-item-section side top>
                                <q-item-label caption>{{i+1}}</q-item-label>

                              </q-item-section>

                            </q-item>
                          </transition>
                          <q-separator :class="{splitInfo: showMoreMoon && i+1 >= (luna.habilidades.length/2) }" spaced inset v-if="i< luna.habilidades.length"/>


                        </q-list>
                        <div class="column items-center">

                          <div class="col q-pa-md">
                            <q-btn  dense rounded :icon="showMoreMoon ? 'fas fa-angle-down': 'fas fa-angle-up'" color="primary" @click="showMoreMoon = !showMoreMoon" />
                          </div>

                        </div>


                      </q-card-section>
                    </q-tab-panel>

                    <!--DEBILIDADES LUNA-->
                    <q-tab-panel name="debilidadesLuna">
                      <q-card-section>
                          <span header class="p-4 font-semibold text-bold align-title">
                            {{ luna.nombreNasa }} - {{ luna.nombreEsp }}
                          </span>
                        <q-item-label header class="p-3">{{ apiLuna.fase }} ({{ apiLuna.edad }} días) -
                          {{ apiLuna.imagen }}  </q-item-label>

                        <q-list v-for="(rec, i) in luna.debilidades" :key="i">
                          <transition name="expand">
                            <q-item :class="{splitInfo: showMoreMoon && i >= (luna.debilidades.length/2) }">
                              <q-item-section :class="{readMore: showMoreMoon && i >= (luna.debilidades.length/2) -1}" >
                                <q-item-label >{{rec}}</q-item-label>
                              </q-item-section>
                              <q-item-section side top>
                                <q-item-label caption>{{i+1}}</q-item-label>
                              </q-item-section>
                            </q-item>
                          </transition>
                          <q-separator :class="{splitInfo: showMoreMoon && i+1 >= (luna.debilidades.length/2) }" spaced inset v-if="i< luna.debilidades.length"/>

                        </q-list>
                        <div class="column items-center">
                          <div class="col q-pa-md">
                            <q-btn  dense rounded :icon="showMoreMoon ? 'fas fa-angle-down': 'fas fa-angle-up'" color="primary" @click="showMoreMoon = !showMoreMoon" />
                          </div>
                        </div>
                      </q-card-section>
                    </q-tab-panel>
                  </q-tab-panels>
                </div>
              </q-expansion-item>

              <!--SOL-->

              <q-expansion-item
                expand-separator
                icon="light_mode"
                label="Epoca solar"
                header-class="text-amber-14"
              >
                <q-tabs
                  v-model="tabSol"
                  dense
                  class="text-grey"
                  active-color="primary"
                  indicator-color="primary"
                  align="justify"
                  narrow-indicator
                >
                  <q-tab name="habilidadesSol" label="Habilidades" />
                  <q-tab name="debilidadesSol" label="Debilidades" />
                </q-tabs>

                <q-separator />

                <q-tab-panels v-model="tabSol" animated>
                  <q-tab-panel name="habilidadesSol">
                    <!--HABILIDADES SOL-->
                    <q-card-section>
                      <p class="p-4 text-bold align-title">
                        {{ sol.nombreNasa }} - {{ sol.nombreEsp }}
                      </p>

                      <p class="p-1 align-title">{{ sol.fecha }}</p>

                      <q-list v-for="(rec, i) in sol.habilidades" :key="i">
                        <transition name="expand">
                          <q-item :class="{splitInfo: showMoreSun && i >= (sol.habilidades.length/2) }">

                            <q-item-section :class="{readMore: showMoreSun && i >= (sol.habilidades.length/2) -1}" >
                              <q-item-label >{{rec}}</q-item-label>

                            </q-item-section>

                            <q-item-section side top>
                              <q-item-label caption>{{i+1}}</q-item-label>

                            </q-item-section>

                          </q-item>
                        </transition>
                        <q-separator :class="{splitInfo: showMoreSun && i+1 >= (sol.habilidades.length/2) }" spaced inset v-if="i< sol.habilidades.length"/>


                      </q-list>
                      <div class="column items-center">

                        <div class="col q-pa-md">
                          <q-btn  dense rounded :icon="showMoreSun ? 'fas fa-angle-down': 'fas fa-angle-up'" color="primary" @click="showMoreSun = !showMoreSun" />
                        </div>

                      </div>


                    </q-card-section>
                  </q-tab-panel>

                  <!--DEBILIDADES SOL-->
                  <q-tab-panel name="debilidadesSol">
                    <q-card-section>
                      <p class="p-4 text-bold align-title">
                        {{ sol.nombreNasa }} - {{ sol.nombreEsp }}
                      </p>

                      <p class="p-1 align-title">{{ sol.fecha }}</p>

                      <q-list v-for="(rec, i) in sol.debilidades" :key="i">
                        <transition name="expand">
                          <q-item :class="{splitInfo: showMoreSun && i >= (sol.debilidades.length/2) }">
                            <q-item-section :class="{readMore: showMoreSun && i >= (sol.debilidades.length/2) -1}" >
                              <q-item-label >{{rec}}</q-item-label>
                            </q-item-section>
                            <q-item-section side top>
                              <q-item-label caption>{{i+1}}</q-item-label>
                            </q-item-section>
                          </q-item>
                        </transition>
                        <q-separator :class="{splitInfo: showMoreSun && i+1 >= (sol.debilidades.length/2) }" spaced inset v-if="i< sol.debilidades.length"/>

                      </q-list>
                      <div class="column items-center">
                        <div class="col q-pa-md">
                          <q-btn  dense rounded :icon="showMoreSun ? 'fas fa-angle-down': 'fas fa-angle-up'" color="primary" @click="showMoreSun = !showMoreSun" />
                        </div>
                      </div>
                    </q-card-section>
                  </q-tab-panel>
                </q-tab-panels>

              </q-expansion-item>
            </q-list>

            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.tipo_documento_id"
              :options="tipoDocumento"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Tipo de documento de identidad <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>

            <div class="contenedorGrupoEtnico">
              <q-input
                v-if="
                  gestante.tipo_documento_id !== ultimos.tipoDocumentoUltimo
                "
                :loading="busqueda.buscandogestante"
                outlined
                label-slot
                :dense="dense"
                type="number"
                v-model="gestante.numeroDocumento"
                :color="busqueda.color"
                bottom-slots
              >
                <template v-slot:label>
                  Número de documento <span class="text-weight-bold text-deep-orange">*</span>
                </template>
                <template v-slot:hint v-if="busqueda.estadoMensaje">
                  {{ busqueda.mensajeBuesqueda }}
                </template>
                <template v-slot:append>
                  <q-btn
                    @click="buscarMadreGestate()"
                    round
                    dense
                    flat
                    icon="person_search"
                  />
                </template>
              </q-input>
            </div>
            <q-select
              @input="grupoEtnicoM()"
              outlined
              label-slot
              :dense="dense"
              v-model="gestante.grupo_etnico_id"
              :options="grupoEtnico"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Grupo étnico con el que se autoreconoce <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <div class="contenedorPGrupoEtnico" v-if="noAplica.grupoEtnico">
              <label
                >Indique a que comunidad, resguardo o territorio colectivo
                pertenece <span class="text-weight-bold text-deep-orange">*</span>
              </label>
              <q-input
                outlined
                label-slot
                :dense="dense"
                type="text"
                v-model="gestante.pueblo_indigena_id"
                lazy-rules
                :rules="[requerido(), min(3), soloTexto()]"
              >
                &lt;!&ndash;
                <template v-slot:append>
                  <q-btn
                    round
                    dense
                    flat
                    icon="do_not_disturb_on"
                    @click="agregarTextoNoAplica"
                  />
                </template>
                <template v-slot:label>
                  Resguardo o comunidad al que pertenece <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>
            </div>
            <div
              class="contenedorPGrupoEtnico"
              v-if="gestante.grupo_etnico_id === 1"
            >
              <q-select
                outlined
                label-slot
                :dense="dense"
                v-model="gestante.pueblo_indigena_id"
                :options="pueblos"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[select()]"
              >
                <template v-slot:label>
                  Pueblo indígena <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-select>
            </div>
            <p class="text-bold">
              Datos de contacto del Adulto Responsable o Acudiente
            </p>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="cuidador.nombresApellidos"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                Nombres y apellidos <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              type="number"
              v-model="cuidador.identificacion"
              :color="busqueda.color"
              bottom-slots
            >
              <template v-slot:label>
                Número de documento <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-input
              ref="fechaNacimiento"
              outlined
              label-slot
              :dense="dense"
              v-model="cuidador.fechaNacimiento"
              mask="date"
              :rules="['date']"

              placeholder="YYYY/MM/DD"
            >
              <template v-slot:label>
                Fecha de nacimiento <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="cuidador.parentesco_id"
              :options="parentesco"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Parentesco <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="cuidador.telefono"
              label="Número de contacto en caso de emergencia"
              lazy-rules
              :rules="[soloNumeros()]"
            ></q-input>

            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="pregnant_woman" color="white" size="xs" />
              </template>
              CONCEPCIÓN DE LA SEMILLA
            </q-banner>
            <div class="q-col-gutter-x-md"></div>

            <label
              >¿Tuvo en cuenta el cuidado en la primera menstruación? <span class="text-weight-bold text-deep-orange">*</span></label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.cuidadoPrimeraMestruacion"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.cuidadoPrimeraMestruacion"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.cuidadoPrimeraMestruacion"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <label
              >¿Tuvo en cuenta alguna orientación para elegir a su
              compañero? <span class="text-weight-bold text-deep-orange">*</span></label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.orientacionElegirCompaniero"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.orientacionElegirCompaniero"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.orientacionElegirCompaniero"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.orientacionCompaAquienAcude"
              :options="personasAcudir"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:label>
                ¿A quién acude? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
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

            <label
              >¿Realizó alguna práctica familiar o individual para siembra de la
              semilla? <span class="text-weight-bold text-deep-orange">*</span></label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.pracFamOindSiembraSemilla"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.pracFamOindSiembraSemilla"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoPracFamOindSiembraSemilla()"
                  keep-color
                  v-model="concepcionsemilla.pracFamOindSiembraSemilla"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <q-input
              v-if="concepcionsemilla.pracFamOindSiembraSemilla === 'si'"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.practicaFamiliarCual"
              lazy-rules
              autogrow
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>

            <label
              >¿Tuvo en cuenta el camino de la luna para la siembra de la
              semilla? <span class="text-weight-bold text-deep-orange">*</span></label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.caminoLunaSiembraSemilla"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.caminoLunaSiembraSemilla"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.caminoLunaSiembraSemilla"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <label
              >¿Tiene algún cuidado en la alimentación durante la
              germinación? <span class="text-weight-bold text-deep-orange">*</span></label
            >
            <div class="q-gutter-sm">
              <q-field

                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.cuidadoAlimenEnLaGerminacion"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.cuidadoAlimenEnLaGerminacion"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoCuidadoAlimenEnLaGerminacion()"
                  keep-color
                  v-model="concepcionsemilla.cuidadoAlimenEnLaGerminacion"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <q-input
              v-if="concepcionsemilla.cuidadoAlimenEnLaGerminacion === 'si'"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.cuidadoAlimentacionCual"
              lazy-rules
              autogrow
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>

            <q-select
              @input="lugarPartoM()"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.lugarParto"
              :options="lugarParto"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Lugar de parto <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <q-input
              v-if="concepcionsemilla.lugarParto === lugarPartoUltimo"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.lugarPartoOtro"
              lazy-rules
              autogrow
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>

            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.quienAcompParto"
              :options="acomParto"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:label>
                ¿Con quién? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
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
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.tipoParto"
              :options="tipoParto"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Tipo de parto <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>

            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.posicionNacimiento"
              :options="posicionNacimiento"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Posición de nacimiento <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <label>¿Realizó el ritual al niño para salir de la dieta? <span class="text-weight-bold text-deep-orange">*</span></label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.realizoRitualSalirDieta"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.realizoRitualSalirDieta"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.realizoRitualSalirDieta"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <label
              >¿Realizó prácticas prevenir las enfermedades propias? <span class="text-weight-bold text-deep-orange">*</span></label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.realizoPracticasPrevEnferm"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.realizoPracticasPrevEnferm"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoRealizoPracticasPrevEnferm()"
                  keep-color
                  v-model="concepcionsemilla.realizoPracticasPrevEnferm"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>

            <q-select
              v-if="concepcionsemilla.realizoPracticasPrevEnferm === 'si'"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.realizoPracticasPrevEnfermCuales"
              :options="practicas"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:label>
                Para cuáles enfermedades <span class="text-weight-bold text-deep-orange">*</span>
              </template>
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
            <q-input
              v-if="concepcionsemilla.cuidadoAlimDuranteGest === 'si'"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.cuidadoAlimentacionCual"
              lazy-rules
              autogrow
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>

            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.practicasCuidadoSemilla"
              :options="vivenciaCuidadoDeLaSemilla"
              option-label="nombre"
              option-value="id"
              multiple
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:label>
                ¿Que práctica vivencia para el cuidado de la semilla? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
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
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.numeroSemanasGermIngresoServicio"
              :options="semanasGestacion"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Número de semanas de la germinación a la fecha de ingreso al servicio <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>

            <q-input
              v-if="concepcionsemilla.practicaCuidadoSemilla === 'si'"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.practicaCuidadoSemillaRpta"
              lazy-rules
              autogrow
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <label
              >Durante la germinación ¿Le han aplicado las vacunas de TOXOIDE
              TETANICO y DIFTERICO? <span class="text-weight-bold text-deep-orange">*</span></label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.vacunaGerminSemilla"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.vacunaGerminSemilla"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.vacunaGerminSemilla"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.suplementosNutricionales"
              label="¿Cuáles sumplementos nutricionales le han suministrado durante la germinación?"
              lazy-rules
              :rules="[requerido(), soloTexto()]"
            ></q-input>

            <label
              >¿La gestante se encuentra participando del curso
              psicoprofiláctico?</label
            >
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.cursoPsicoprofilactico"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.cursoPsicoprofilactico"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.cursoPsicoprofilactico"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <label>¿Se encuentra trabajando?</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.encuentraTrabajando"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.encuentraTrabajando"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.encuentraTrabajando"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <label>¿Tuvo síntomas durante el embarazo de la semilla?</label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.sintomaDuranteEmbarazo"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.sintomaDuranteEmbarazo"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoSintomaDuranteEmbarazo()"
                  keep-color
                  v-model="concepcionsemilla.sintomaDuranteEmbarazo"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>
            </div>
            <q-input
              v-if="concepcionsemilla.sintomaDuranteEmbarazo === 'si'"
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.sintomaEmbarazoCual"
              lazy-rules
              :rules="[requerido(), min(3), textoConCaracteres()]"
            >
              <template v-slot:label>
                ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="concepcionsemilla.estimulacionSemilla"
              :options="estimulacionSemillaGestacion"
              multiple
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              lazy-rules
              :rules="[requerido()]"
            >
              <template v-slot:label>
                ¿Cuál medio utiliza para la estimulación de la semilla en el vientre? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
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

            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="child_care" color="white" size="xs" />
              </template>
              NACIMIENTO DE LA SEMILLA
            </q-banner>
            <div class="q-col-gutter-x-md"></div>

            <label>¿Tuvo los cuidados necesarios en la dieta? <span class="text-weight-bold text-deep-orange">*</span></label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="concepcionsemilla.cuidadosDieta"
              >
                <q-radio
                  keep-color
                  v-model="concepcionsemilla.cuidadosDieta"
                  val="si"
                  label="Si"
                  color="green"
                  lazy-rules
                />
                <q-radio
                  @input="eventoCuidadosDieta()"
                  keep-color
                  v-model="concepcionsemilla.cuidadosDieta"
                  val="no"
                  label="No"
                  color="red"
                  lazy-rules
                />
              </q-field>

              <q-select
                v-if="concepcionsemilla.cuidadosDieta === 'si'"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.tiempoDuracionDieta"
                :options="tiemposCuidadoDieta"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[select()]"
              >
                <template v-slot:label>
                  ¿Cuanto tiempo duró el cuidado de la dieta? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-select>

              <q-select
                v-if="concepcionsemilla.cuidadosDieta === 'si'"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.cuidadosAlimentosDieta"
                :options="cuidadosAlimentosDieta"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  ¿Cuidado en la alimentación durante la dieta? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
                @input="practicasFamiliaresOtraOpcion"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.practicasFamiliares"
                :options="practicasFamiliares"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  ¿Que prácticas realiza en la familia? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
                v-if="multiple.practicasFamiliaresUltimo"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.practicasFamiliaresOtro"
                label="¿Cuál?*"
                lazy-rules
                autogrow
                :rules="[requerido(), min(3), soloTexto()]"
              >
                <template v-slot:label>
                  ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>

              <label>¿Es su primer hijo?</label>
              <div class="q-gutter-sm">
                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="concepcionsemilla.primerHijo"
                >
                  <q-radio
                    @input="eventoPrimerHijo()"
                    keep-color
                    v-model="concepcionsemilla.primerHijo"
                    val="si"
                    label="Si"
                    color="green"
                    lazy-rules
                  />
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.primerHijo"
                    val="no"
                    label="No"
                    color="red"
                    lazy-rules
                  />
                </q-field>
              </div>
              <q-input
                v-if="concepcionsemilla.primerHijo === 'no'"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.hijoNacidoVivo"
                type="number"
                lazy-rules
                :rules="[requerido(), soloNumeros()]"
              >
                <template v-slot:label>
                  ¿Cuántos hijos nacidos vivos ha tenido? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>
              <q-select
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.numSemanaGerminacionSemilla"
                :options="semanasGestacion"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[select()]"
              >
                <template v-slot:label>
                  Número de semanas de la germinación a la fecha de ingreso al servicio <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-select>

              <label>¿Ha asistido a controles prenatales?</label>
              <div class="q-gutter-sm">
                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="concepcionsemilla.controlesPrenatales"
                >
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.controlesPrenatales"
                    val="si"
                    label="Si"
                    color="green"
                    lazy-rules
                  />
                  <q-radio
                    @input="eventoControlesPrenatales()"
                    keep-color
                    v-model="concepcionsemilla.controlesPrenatales"
                    val="no"
                    label="No"
                    color="red"
                    lazy-rules
                  />
                </q-field>
              </div>
              <q-input
                v-if="concepcionsemilla.controlesPrenatales === 'si'"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.observacionControl"
                lazy-rules
                :rules="[requerido(), soloTexto(), min(3)]"
              >
                <template v-slot:label>
                  En caso de no haber asistido a los controles prenatales, explique el motivo <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>
              <q-select
                @input="capacitacionRecibidaEnGestacionOpcion"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.capRecibidaDuranteGestacion"
                :options="capacitacionRecibidaEnGestacion"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  Durante el periodo de la germinación de la semilla usted ha recibido capacitación en <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
                v-if="multiple.capacitacionRecibidaEnGestacionUltimo"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.capRecibidaDuranteGestacionCual"
                lazy-rules
                autogrow
                :rules="[requerido(), min(3), soloTexto()]"
              >
                <template v-slot:label>
                  ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>

              <label>¿Realizó el ritual de bienvenida de la semilla?</label>
              <div class="q-gutter-sm">
                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="concepcionsemilla.ritualBienvenidaSemilla"
                >
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.ritualBienvenidaSemilla"
                    val="si"
                    label="Si"
                    color="green"
                    lazy-rules
                  />
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.ritualBienvenidaSemilla"
                    val="no"
                    label="No"
                    color="red"
                    lazy-rules
                  />
                </q-field>
              </div>

              <label>¿Tiene cuidado en espacios y lugares sagrados?</label>
              <div class="q-gutter-sm">
                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="concepcionsemilla.cuidadosLugarSagrado"
                >
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.cuidadosLugarSagrado"
                    val="si"
                    label="Si"
                    color="green"
                    lazy-rules
                  />
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.cuidadosLugarSagrado"
                    val="no"
                    label="No"
                    color="red"
                    lazy-rules
                  />
                </q-field>
              </div>

              <q-select
                @input="caractNacimientoOpcion"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.caractNacimiento"
                :options="caractNacimiento"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  Caracteristicas de nacimiento del niño <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
                v-if="multiple.caractNacimientoUltimo"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.caractNacimientoOtro"
                lazy-rules
                autogrow
                :rules="[requerido(), min(3), soloTexto()]"
              >
                <template v-slot:label>
                  ¿Otro?, Cual <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>
              <q-select
                @input="elementoCordonM()"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.elementoCortoCordon"
                :options="elementoCordon"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[select()]"
              >
                <template v-slot:label>
                  ¿Con qué cortó el cordón umbilical? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-select>

              <label>¿Sembró el cordón umbilical? <span class="text-weight-bold text-deep-orange">*</span></label>
              <div class="q-gutter-sm">
                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="concepcionsemilla.siembracordon"
                >
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.siembracordon"
                    val="si"
                    label="Si"
                    color="green"
                    lazy-rules
                  />
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.siembracordon"
                    val="no"
                    label="No"
                    color="red"
                    lazy-rules
                  />
                </q-field>
              </div>

              <label
                >¿Realizó algún ritual para fortalecer las habilidades del
                niño? <span class="text-weight-bold text-deep-orange">*</span></label
              >
              <div class="q-gutter-sm">
                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="concepcionsemilla.ritualFortHabilidades"
                >
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.ritualFortHabilidades"
                    val="si"
                    label="Si"
                    color="green"
                    lazy-rules
                  />
                  <q-radio
                    @input="eventoRitualFortHabilidadesCheck"
                    keep-color
                    v-model="concepcionsemilla.ritualFortHabilidades"
                    val="no"
                    label="No"
                    color="red"
                    lazy-rules
                  />
                </q-field>
              </div>

              <q-select
                @input="ritualFortHabilidadesOpcion"
                v-if="concepcionsemilla.ritualFortHabilidades === 'si'"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.ritualFortHabilidadesCuales"
                :options="ritualFortHabilidades"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  ¿Seleccione los ritules? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
                v-if="multiple.ritualFortHabilidadesUltimo"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.ritualFortHabilidadesCualesOtro"
                lazy-rules
                autogrow
                :rules="[requerido(), min(3), soloTexto()]"
              >
                <template v-slot:label>
                  ¿Otro? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>

              <div class="q-gutter-sm">
                <label>¿Se identificó don en la semilla? <span class="text-weight-bold text-deep-orange">*</span></label>
                <q-field
                  hide-bottom-space
                  borderless
                  :rules="[requerido()]"
                  :value="concepcionsemilla.identificadoDonSemilla"
                >
                  <q-radio
                    keep-color
                    v-model="concepcionsemilla.identificadoDonSemilla"
                    val="si"
                    label="Si"
                    color="green"
                    lazy-rules
                  />
                  <q-radio
                    @input="eventoIdentificadoDonSemilla"
                    keep-color
                    v-model="concepcionsemilla.identificadoDonSemilla"
                    val="no"
                    label="No"
                    color="red"
                    lazy-rules
                  />
                </q-field>
              </div>

              <q-select
                v-if="concepcionsemilla.identificadoDonSemilla === 'si'"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.identificadoDonSemillaCuales"
                :options="dones"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  ¿Cuáles? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
                @input="quienOrientoEnPartoOpcion"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.quienOrientoEnParto"
                :options="quienOriento"
                option-value="id"
                option-label="nombre"
                emit-value
                multiple
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  ¿Quién orientó en el parto? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
                v-if="multiple.quienOrientoEnPartoUltimo"
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.quienOrientoEnPartoOtro"
                lazy-rules
                autogrow
                :rules="[requerido(), min(3), soloTexto()]"
              >
                <template v-slot:label>
                  ¿Otro? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
              </q-input>

              <q-select
                outlined
                label-slot
                :dense="dense"
                v-model="concepcionsemilla.ninioacomEspacios"
                :options="ninioacomEspacios"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                lazy-rules
                :rules="[requerido()]"
              >
                <template v-slot:label>
                  ¿El niño acompaña a los diferentes espacios? <span class="text-weight-bold text-deep-orange">*</span>
                </template>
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
        </div>
        <div class="q-pa-md">
          <div class="row justify-center align-items">
            <q-btn
              label="Guardar datos"
              type="submit"
              color="accent"
              class="q-ml-sm"
            ></q-btn>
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

//actions
import {
  obtenerDatosLunaBD,
  obtenerDatosSolBD,
  obtenerDatosTipoServicioudsBD,
  obtenerDatosTipoDocumentoBD,
  obtenerDatosParentescoBD,
  obtenerDatosGrupoEtnicoBD,
  obtenerDatosPueblosBD,
  buscarMadreGestanteBD,
  guardarConcepcionSemillaBD,
  guardarCuidadorBD,
  guardarMadreGestanteBD,
} from "../store/Api/actions";

//mutations

export default {
  name: "datos",
  data() {
    return {
      tabLuna: 'habilidadesLuna',
      tabSol: 'habilidadesSol',
      dense: true,
      formulario: null,
      multiple: {
        practicasFamiliaresUltimo: false,
        capacitacionRecibidaEnGestacionUltimo: false,
        quienOrientoEnPartoUltimo: false,
        ritualFortHabilidadesUltimo: false,
        caractNacimientoUltimo: false,
        grupoEtnicoUltimo: false,
      },

      concepcionsemilla: {
        cuidadoPrimeraMestruacion: null,
        orientacionElegirCompaniero: null,
        orientacionCompaAquienAcude: null,
        pracFamOindSiembraSemilla: null,
        practicaFamiliarCual: null,
        caminoLunaSiembraSemilla: null,
        cuidadoAlimenEnLaGerminacion: null,
        cuidadoAlimentacionCual: null,

        lugarParto: null,
        lugarPartoOtro: null,
        quienAcompParto: null,
        tipoParto: null,
        posicionNacimiento: null,
        realizoRitualSalirDieta: null,
        realizoPracticasPrevEnferm: null,
        realizoPracticasPrevEnfermCuales: null,

        practicasCuidadoSemilla: null,
        vacunaGerminSemilla: null,
        suplementosNutricionales: null,
        cursoPsicoprofilactico: null,
        encuentraTrabajando: null,
        sintomaDuranteEmbarazo: null,
        sintomaEmbarazoCual: null,
        estimulacionSemilla: null,
        cuidadosDieta: null,
        tiempoDuracionDieta: null,
        cuidadosAlimentosDieta: null,
        practicasFamiliares: null,
        practicasFamiliaresOtro: null,
        primerHijo: null,
        hijoNacidoVivo: null,
        numSemanaGerminacionSemilla: null,
        controlesPrenatales: null,
        observacionControl: null,
        capRecibidaDuranteGestacion: null,
        capRecibidaDuranteGestacionCual: null,
        ritualBienvenidaSemilla: null,
        cuidadosLugarSagrado: null,

        caractNacimiento: null,
        caractNacimientoOtro: null,
        elementoCortoCordon: null,
        siembracordon: null,
        ritualFortHabilidades: null,
        ritualFortHabilidadesCuales: null,
        ritualFortHabilidadesCualesOtro: null,
        identificadoDonSemilla: null,
        identificadoDonSemillaCuales: null,
        quienOrientoEnParto: null,
        quienOrientoEnPartoOtro: null,
        ninioacomEspacios: null,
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
        {
          nombre: "Otra persona",
          id: 5,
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
          nombre: "Cuchillo",
          id: 3,
        },
        {
          nombre: "Guadua",
          id: 4,
        },
        {
          nombre: "Caña",
          id: 5,
        },
        {
          nombre: "Hilo",
          id: 6,
        },
        {
          nombre: "Madera",
          id: 7,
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
      personasAcudir: [
        {
          nombre: "Pastor",
          id: 1,
        },
        {
          nombre: "Kiwe thegna",
          id: 2,
        },
        {
          nombre: "Mamá",
          id: 3,
        },
        {
          nombre: "Abuela",
          id: 4,
        },
      ],
      tiemposCuidadoDieta: [
        {
          nombre: "Menos de un mes",
          id: 1,
        },
        {
          nombre: "1 mes",
          id: 2,
        },
        {
          nombre: "Entre 1 a 2 meses",
          id: 3,
        },
        {
          nombre: "Entre 3 a 5 meses",
          id: 4,
        },
      ],
      cuidadosAlimentosDieta: [
        {
          nombre: "Gallinas de patio",
          id: 1,
        },
        {
          nombre: "Arracacha",
          id: 2,
        },
        {
          nombre: "Ovejo",
          id: 3,
        },
        {
          nombre: "Papa",
          id: 4,
        },
        {
          nombre: "Plantas medicinales",
          id: 5,
        },
      ],
      practicasFamiliares: [
        {
          nombre: "Sembrar",
          id: 1,
        },
        {
          nombre: "Cuidar animales",
          id: 2,
        },
        {
          nombre: "Tejer",
          id: 3,
        },
        {
          nombre: "Otro",
          id: 4,
        },
      ],

      habitosMadre: [
        {
          nombre: "Cigarrillo",
          id: 1,
        },
        {
          nombre: "Bebidas Alcohólicas",
          id: 2,
        },
        {
          nombre: "Medicamentos con prescripción médica",
          id: 3,
        },
        {
          nombre: "Medicamentos con prescripción médica",
          id: 4,
        },
        {
          nombre: "Sustancias psicoactivas",
          id: 5,
        },
        {
          nombre: "Otro (cuál)",
          id: 6,
        },
      ],
      semanasGestacion: [
        {
          nombre: "1",
          id: 1,
        },
        {
          nombre: "2",
          id: 2,
        },
        {
          nombre: "3",
          id: 3,
        },
        {
          nombre: "4",
          id: 4,
        },
        {
          nombre: "5",
          id: 5,
        },
        {
          nombre: "6",
          id: 6,
        },
        {
          nombre: "7",
          id: 7,
        },
        {
          nombre: "8",
          id: 8,
        },
      ],
      capacitacionRecibidaEnGestacion: [
        {
          nombre: "Promoción de la Salud y prevención de enfermedades",
          id: 1,
        },
        {
          nombre: "Fortalecimiento de los vínculos afectivos",
          id: 2,
        },
        {
          nombre: "Promoción del desarrollo infantil",
          id: 3,
        },
        {
          nombre: "Nutrición y Lactancia Materna",
          id: 4,
        },
        {
          nombre: "Otro, ¿Cuál?",
          id: 5,
        },
      ],
      estimulacionSemillaGestacion: [
        {
          nombre: "Hablar",
          id: 1,
        },
        {
          nombre: "Cantar",
          id: 2,
        },
        {
          nombre: "Acariciar el vientre.",
          id: 3,
        },
      ],

      vivenciaCuidadoDeLaSemilla: [
        {
          nombre: "Tejer",
          id: 1,
        },
        {
          nombre: "Siembra en el tul",
          id: 2,
        },
        {
          nombre: "Trabajar",
          id: 3,
        },
        {
          nombre: "Cantar",
          id: 4,
        },
      ],

      //gestante COMO MADRE GESTANTE
      busqueda: {
        buscarPersona: false,
        estadoMensaje: false,
        mensajeBuesqueda: "Buscando duplicidad...",
        color: "",
      },
      generogestante: {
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
      slotDog: null,
      gestanteEdades: {
        mayor1Anio: false,
        menor4anios: false,
        menor5anios: false,
      },
      edadgestante: 0,
      gestante: {
        primerNombre: null,
        segundoNombre: null,
        primerApellido: null,
        segundoApellido: null,
        fechaNacimiento: null,
        unidad_servicio_id: 1,
        tipo_documento_id: null,
        numeroDocumento: null,
        pueblo_indigena_id: null,
        concepcion_semilla_id: null,
        grupo_etnico_id: null,
        tipo_cuidador_id: null,
        entidad_contratante_id: null
      },
      cuidador: {
        nombresApellidos: null,
        identificacion: null,
        fechaNacimiento: null,
        telefono: null,
        parentesco_id: null,
      },
      independenciaFuncional: [
        {
          name: "Independiente",
          id: 1,
        },
        {
          name: "Independiente con apoyo",
          id: 2,
        },
        {
          name: "Independencia restringida",
          id: 3,
        },
        {
          name: "Dependencia",
          id: 4,
        },
      ],
      opcionesDominioIdioma: [
        {
          name: "Lo habla",
          id: 1,
        },
        {
          name: "Lo escribe",
          id: 2,
        },
        {
          name: "Lo lee",
          id: 2,
        },
      ],
      options: [
        {
          name: "Movilidad/Física",
          id: 1,
        },
        {
          name: "Sensorial",
          id: 2,
        },
        {
          name: "Mental",
          id: 3,
        },
        {
          name: "Múltiple",
          id: 4,
        },
      ],
      tipoServiciosuds: [],
      tipoDocumento: [],
      grupoEtnico: [],
      parentesco: [],
      pueblos: [],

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
      //CIERRE gestante.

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
        months:
          "Enero_Febrero_Marzo_Abril_Mayo_Junio_Julio_Agosto_Septiembre_Octubre_Noviembre_Diciembre".split(
            "_"
          ),
        monthsShort: "Ene_Feb_Mar_Abr_May_Jun_Jul_Ago_Sep_Oct_Nov_Dic".split(
          "_"
        ),
        firstDayOfWeek: 1,
      },
      ultimos: {
        tipoDocumentoUltimo: null,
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
    //Multple
    practicasFamiliaresUltimo() {
      return this.practicasFamiliares[this.practicasFamiliares.length - 1].id;
    },
    capacitacionRecibidaEnGestacionUltimo() {
      return this.capacitacionRecibidaEnGestacion[
        this.capacitacionRecibidaEnGestacion.length - 1
      ].id;
    },
    quienOrientoEnPartoUltimo() {
      return this.quienOriento[this.quienOriento.length - 1].id;
    },
    ritualFortHabilidadesUltimo() {
      return this.ritualFortHabilidades[this.ritualFortHabilidades.length - 1]
        .id;
    },
    caractNacimientoUltimo() {
      return this.caractNacimiento[this.caractNacimiento.length - 1].id;
    },
    grupoEtnicoUltimo() {
      return this.grupoEtnico[this.grupoEtnico.length - 1].id;
    },
  },
  //éste metodo es llamado al inicio -> cuando se carga la página.
  mounted() {
    moment.locale("es");

    this.fechaActual = moment(new Date()).format("LL");
    this.obtenerInfoNasaLunaAPI();
    this.obtenerInfoNasaSolAPI();
    this.obtenerTipoServicioudsAPI();
    this.obtenerTipoDocumentoAPI();
    this.obtenerParentescoAPI();
    this.obtenerGrupoEtnicoAPI();
    this.obtenerPueblosAPI();

    this.autoLlenadoFormulario()

  },

  //validaciones para campos no obligatorios
  validations: {
    gestante: {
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
      "setApiPueblos",
    ]),
    ...mapActions("api", [
      "obtenerDatosLunaBD",
      "obtenerDatosSolBD",
      "obtenerDatosTipoServicioudsBD",
      "obtenerDatosTipoDocumentoBD",
      "obtenerDatosParentescoBD",
      "obtenerDatosGrupoEtnicoBD",
      "obtenerDatosPueblosBD",
      "buscarMadreGestanteBD",
      "guardarConcepcionSemillaBD",
      "guardarCuidadorBD",
      "guardarMadreGestanteBD",
    ]),
    //mensajeError => para campos no requeridos.
    mensajeError(campo) {
      if (campo === "segundoNombre") {
        if (!this.$v.gestante.segundoNombre.text)
          return "EL campo sólo admite texto";
        if (!this.$v.gestante.segundoNombre.minLength)
          return "El campo debe tener mínimo 3 letras";
      }

      if (campo === "segundoApellido") {
        if (!this.$v.gestante.segundoApellido.text)
          return "EL campo sólo admite texto";
        if (!this.$v.gestante.segundoApellido.minLength)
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
    minNumeros(m) {
      console.log(m)
      return (val) =>
        val.length >= m || `El campo debe tener mínimo ${m} números`;
    },

    //soloTexto => Para campos que contenga solo texto
    soloTexto() {
      const regex = new RegExp(/^[a-zA-Z\u00C0-\u00FFñ ]*$/);
      return (val) => regex.test(val) || "EL campo sólo admite texto";
    },
    textoConCaracteres(){

      const regex = new RegExp(/[a-zA-Z\s]\,[a-zA-Z\s]/);
      return (val) => regex.test(val) || "EL campo sólo admite texto";
    },
    //soloNumeros => Para campos que contenta solo numeros
    soloNumeros() {
      const regex = new RegExp(/^[0-9]*$/);
      return (val) => regex.test(val) || "EL campo sólo admite números";
    },

    autoLlenadoFormulario() {

      //Madre gestante
      this.gestante.primerNombre = this.$faker().name.firstName()
      this.gestante.segundoNombre = this.$faker().name.lastName()
      this.gestante.primerApellido = this.$faker().name.firstName()
      this.gestante.segundoApellido = this.$faker().name.lastName()
      this.gestante.fechaNacimiento = "1994/11/26"
      this.gestante.unidad_servicio_id = 1
      this.gestante.tipo_documento_id = 2
      this.gestante.numeroDocumento = this.$faker().random.number({min:10000, max:99999999});
      this.gestante.pueblo_indigena_id = 1
      this.gestante.concepcion_semilla_id = 1
      this.gestante.grupo_etnico_id = 1
      this.gestante.tipo_cuidador_id = 1
      this.gestante.entidad_contratante_id = 1

      //Cuidador
      this.cuidador.nombresApellidos = this.$faker().name.findName()
      this.cuidador.identificacion = this.$faker().random.number({min:10000, max:99999999})
      this.cuidador.fechaNacimiento = "1994/11/27"
      this.cuidador.telefono = this.$faker().random.number({min:10000, max:9999999999})
      this.cuidador.parentesco_id = 1

      //Concepcion semilla
      this.concepcionsemilla.cuidadoPrimeraMestruacion = "si"
      this.concepcionsemilla.orientacionElegirCompaniero = "si"
      this.concepcionsemilla.orientacionCompaAquienAcude = [3]
      this.concepcionsemilla.pracFamOindSiembraSemilla = "si"
      this.concepcionsemilla.practicaFamiliarCual = "Corte de la uña"
      this.concepcionsemilla.caminoLunaSiembraSemilla = "si"
      this.concepcionsemilla.cuidadoAlimenEnLaGerminacion = "si"
      this.concepcionsemilla.cuidadoAlimentacionCual = "En comida y sitios"
      this.concepcionsemilla.lugarParto = 2
      this.concepcionsemilla.lugarPartoOtro = "si"
      this.concepcionsemilla.quienAcompParto = [1,2]
      this.concepcionsemilla.tipoParto = 1
      this.concepcionsemilla.posicionNacimiento = 1
      this.concepcionsemilla.realizoRitualSalirDieta = "si"
      this.concepcionsemilla.realizoPracticasPrevEnferm = "si"
      this.concepcionsemilla.realizoPracticasPrevEnfermCuales = [1,2,3]
      this.concepcionsemilla.practicasCuidadoSemilla = [1]
      this.concepcionsemilla.numeroSemanasGermIngresoServicio = 4
      this.concepcionsemilla.vacunaGerminSemilla = "si"
      this.concepcionsemilla.suplementosNutricionales = "Vitaminas"
      this.concepcionsemilla.cursoPsicoprofilactico = "si"
      this.concepcionsemilla.encuentraTrabajando = "si"
      this.concepcionsemilla.sintomaDuranteEmbarazo = "si"
      this.concepcionsemilla.sintomaEmbarazoCual = "Vomito, mareos, antojos"
      this.concepcionsemilla.estimulacionSemilla = [1]
      this.concepcionsemilla.cuidadosDieta = "si"
      this.concepcionsemilla.tiempoDuracionDieta = 1
      this.concepcionsemilla.cuidadosAlimentosDieta = [2,4]
      this.concepcionsemilla.practicasFamiliares = [1,2]
      this.concepcionsemilla.practicasFamiliaresOtro = "Corte de la uña"
      this.concepcionsemilla.primerHijo = "si"
      this.concepcionsemilla.hijoNacidoVivo = "2"
      this.concepcionsemilla.numSemanaGerminacionSemilla = 2
      this.concepcionsemilla.controlesPrenatales = "si"

      this.concepcionsemilla.observacionControl = "No he tenido tiempo"
      this.concepcionsemilla.capRecibidaDuranteGestacion = [1,2]
      this.concepcionsemilla.capRecibidaDuranteGestacionCual = "por definir"
      this.concepcionsemilla.ritualBienvenidaSemilla = "si"
      this.concepcionsemilla.cuidadosLugarSagrado = "si"
      this.concepcionsemilla.caractNacimiento = [1]
      this.concepcionsemilla.caractNacimientoOtro = "El cordón en espiral",
      this.concepcionsemilla.elementoCortoCordon = 1
      this.concepcionsemilla.siembracordon = "si"
      this.concepcionsemilla.ritualFortHabilidades = "si"
      this.concepcionsemilla.ritualFortHabilidadesCuales = [1]
      this.concepcionsemilla.ritualFortHabilidadesCualesOtro = "ritual familiar"
      this.concepcionsemilla.identificadoDonSemilla = "si"
      this.concepcionsemilla.identificadoDonSemillaCuales = [1,2]
      this.concepcionsemilla.quienOrientoEnParto = [1]
      this.concepcionsemilla.quienOrientoEnPartoOtro = "Amiga"
      this.concepcionsemilla.ninioacomEspacios = [1]

    },

    obtenerFechaDeCalendario() {
      this.gestante.fechaNacimiento = "";
      let fechaCalendario = new Date(this.fechaNacimientoTemporal);
      this.obtenerDatosLunaSol(fechaCalendario);
      //obtener los meses que tiene el gestante
      var mesesgestante = moment().diff(fechaCalendario, "months", false);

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
      this.edadgestante = formatDuration(duration);

      //arreglar estas fechas

      //VALIDACIONES PARA SALUD - RANGO DE EDADES MAYOR A 1 AÑO

      if (mesesgestante > 12) {
        this.gestanteEdades.mayor1Anio = true;
      }
      if (mesesgestante < 48) {
        this.gestanteEdades.menor4anios = true;
      }
      if (mesesgestante < 60) {
        this.gestanteEdades.menor5anios = true;
      }

      //rango de edad del niño
      if (mesesgestante >= 0 && mesesgestante < 6) {
        console.log("0 y 6 meses");
        this.gestante.rangoEdadActual = 1;
      } else if (mesesgestante >= 6 && mesesgestante <= 12) {
        console.log("6 y 12 meses");
        this.gestante.rangoEdadActual = 2;
      } else if (mesesgestante > 12 && mesesgestante <= 24) {
        console.log("1 año a 2 años");
        this.gestante.rangoEdadActual = 3;
      } else if (mesesgestante > 24 && mesesgestante <= 36) {
        console.log("2 años a 3 años");
        this.gestante.rangoEdadActual = 4;
      } else if (mesesgestante > 36 && mesesgestante <= 48) {
        console.log("3 años a 4 años");
        this.gestante.rangoEdadActual = 5;
      } else if (mesesgestante > 48 && mesesgestante <= 60) {
        console.log("4 años a 5 años");
        this.gestante.rangoEdadActual = 6;
      } else {
        console.log("No es una fecha valida");
      }

      //INFORMACIÓN PARA NIÑAS Y NIÑOS MENORES DE 6 MESES
      if (mesesgestante >= 0 && mesesgestante < 6) {
        console.log("menor de 6");
        this.obtenerDatosLunaSol(fechaCalendario);
        this.gestante.rangoEdad = 1;
      } else if (mesesgestante >= 6 && mesesgestante <= 12) {
        console.log("entre 6 y un año");
        this.gestante.rangoEdad = 2;
        this.obtenerDatosLunaSol(fechaCalendario);
      } else if (mesesgestante > 12 && mesesgestante <= 216) {
        console.log("mayor de 1 año");
        this.gestante.rangoEdad = 3;
        this.obtenerDatosLunaSol(fechaCalendario);
      } else {
        console.log("No es una fecha valida");
      }
    },
    obtenerDatosLunaSol(fechaCalendario) {
      let fechaNacimiento = "";
      if (this.gestante.fechaNacimiento) {
        fechaNacimiento = new Date(this.gestante.fechaNacimiento);
      } else {
        fechaNacimiento = fechaCalendario;
        this.gestante.fechaNacimiento =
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
        let habilidades= [];
        console.log("fase lunar", faseLunar)
        let  recsText = faseLunar.habilidades.split('",')
        for(let i = 0; i< recsText.length; i++){
          if(recsText[i] !== ""){
            let r = recsText[i].replace('"', "")
            habilidades.push(r)
          }
        }
        let debilidades= [];
        console.log("fase lunar", faseLunar)
        let  debilidadesText = faseLunar.debilidades.split('",')
        for(let i = 0; i< debilidadesText.length; i++){
          if(debilidadesText[i] !== ""){
            let r = debilidadesText[i].replace('"', "")
            debilidades.push(r)
          }
        }
        this.luna = new Luna(
          faseLunar.nombreNasa,
          faseLunar.nombreEsp,
          faseLunar.inicio,
          faseLunar.fin,
          habilidades,
          debilidades
        );

        //listar información del sol
        let ep = this.sol.obtenerEpocaSolarAsignada(
          this.infoNasaSol,
          this.gestante.fechaNacimiento
        );
        let habilidadesSol= [];
        let  habilidadesText = ep.habilidades.split('",')
        for(let i = 0; i< habilidadesText.length; i++){
          if(habilidadesText[i] !== ""){
            let r = habilidadesText[i].replace('"', "")
            habilidadesSol.push(r)
          }
        }

        let debilidadesSol= [];
        let  debilidadesSolText = ep.debilidades.split('",')
        for(let i = 0; i< debilidadesSolText.length; i++){
          if(debilidadesSolText[i] !== ""){
            let r = debilidadesSolText[i].replace('"', "")
            debilidadesSol.push(r)
          }
        }

        this.sol = new Sol(
          ep.nombreNasa,
          ep.nombreEsp,
          ep.fecha,
          ep.fechaInicio,
          ep.fechaFin,
          habilidadesSol,
          debilidadesSol
        );
      }
    },
    async obtenerInfoNasaSolAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosSolBD();
          console.log("datos_sol", data);
          this.infoNasaSol = data;
          this.setApiSol(data);
        } catch (e) {
          this.errors = "Error al obtener datos de las fases lunares";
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
          console.log("datos", data);
          this.infoNasaLuna = data;
          this.setApiLuna(data);
        } catch (e) {
          this.errors = "Error al obtener datos de las fases lunares";
        }
      } else {
        if (this.datosApiLuna) {
          this.infoNasaLuna = this.datosApiLuna;
        }
        console.log(this.datosApiLuna);
      }
    },
    async obtenerTipoServicioudsAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosTipoServicioudsBD();
          console.log("datos_tiposervicio", data);
          this.tipoServiciosuds = data;
          this.setApiTipoServiciouds(data);
        } catch (e) {
          this.errors = "Error al obtener los tipos de servicio";
        }
      } else {
        if (this.datosApiTipoServiciouds) {
          this.tipoServiciosuds = this.datosApiTipoServiciouds;
        }
      }
    },
    async obtenerTipoDocumentoAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosTipoDocumentoBD();
          console.log("datos_documento", data);
          data.shift(); // Elimino el primero que es, registro civil
          data.pop();
          this.tipoDocumento = data;
          this.setApiTipoDocumento(data);
        } catch (e) {
          this.errors = "Error al obtener los tipo documento";
        }
      } else {
        if (this.datosApiTipoDocumento) {
          this.tipoDocumento = this.datosApiTipoDocumento;
        }
      }
    },
    async obtenerParentescoAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosParentescoBD();
          console.log("datos_parentesco", data);
          this.parentesco = data;
          this.setApiParentescos(data);
        } catch (e) {
          this.errors = "Error al obtener los parentescos";
        }
      } else {
        if (this.datosApiParentesco) {
          this.parentesco = this.datosApiParentesco;
        }
      }
    },
    async obtenerGrupoEtnicoAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosGrupoEtnicoBD();
          console.log("datos_grupo etnico", data);
          this.grupoEtnico = data;
          this.setApiGruposEtnicos(data);
        } catch (e) {
          this.errors = "Error al obtener los grupos etnicos";
        }
      } else {
        if (this.datosApiGrupoEtnico) {
          this.grupoEtnico = this.datosApiGrupoEtnico;
        }
      }
    },
    async obtenerPueblosAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosPueblosBD();
          console.log("pueblos", data);
          this.pueblos = data;
          this.setApiPueblos(data);
        } catch (e) {
          this.errors = "Error al obtener los pueblos";
        }
      } else {
        if (this.datosApiPueblos) {
          this.pueblos = this.datosApiPueblos;
        }
      }
    },

    //onSubmit => al guardar el formulario.
    async onSubmit() {
/*       //primero valida los campos
      this.formulario.value.validate().then((success) => {
        if (success) {
          alert("success");
        } else {
          alert("error");
        }
      }); */

      this.dialogPorDefecto()
      //guardar

      if (this.isOnline) {
        let cs = JSON.parse(JSON.stringify(this.concepcionsemilla));

        cs.orientacionCompaAquienAcude = JSON.stringify(
          cs.orientacionCompaAquienAcude
        );
        cs.capRecibidaDuranteGestacion = JSON.stringify(
          cs.capRecibidaDuranteGestacion
        );
        cs.practicasCuidadoSemilla = JSON.stringify(cs.practicasCuidadoSemilla);
        cs.estimulacionSemilla = JSON.stringify(cs.estimulacionSemilla);
        cs.practicasFamiliares = JSON.stringify(cs.practicasFamiliares);
        cs.cuidadosAlimentosDieta = JSON.stringify(cs.cuidadosAlimentosDieta);
        cs.quienAcompParto = JSON.stringify(cs.quienAcompParto);
        cs.caractNacimiento = JSON.stringify(cs.caractNacimiento);
        cs.quienOrientoEnParto = JSON.stringify(cs.quienOrientoEnParto);
        cs.ninioacomEspacios = JSON.stringify(cs.ninioacomEspacios);
        cs.realizoPracticasPrevEnfermCuales = JSON.stringify(
          cs.realizoPracticasPrevEnfermCuales
        );
        cs.ritualFortHabilidadesCuales = JSON.stringify(
          cs.ritualFortHabilidadesCuales
        );
        cs.identificadoDonSemillaCuales = JSON.stringify(
          cs.identificadoDonSemillaCuales
        );
        //convertidos a entero estos campos
        cs.tipoParto = parseInt(cs.tipoParto);
        cs.lugarParto = parseInt(cs.lugarParto);
        cs.hijoNacidoVivo = parseInt(cs.hijoNacidoVivo);
        cs.numSemanaGerminacionSemilla = parseInt(
          cs.numSemanaGerminacionSemilla
        );
        cs.elementoCortoCordon = parseInt(cs.elementoCortoCordon);
        cs.tiempoDuracionDieta = parseInt(cs.tiempoDuracionDieta);

        let cui = JSON.parse(JSON.stringify(this.cuidador));
        cui.telefono = parseInt(cui.telefono);

        let concepcionSemResponse = await this.saveCs(cs);
        console.log("concepcion id =>", concepcionSemResponse.data);
        //CUIDADOR

        let cuidadorResponse = await this.saveCui(cui);

        console.log("cuidador id =>", cuidadorResponse.data);

        //MADRE GESTANTE
        let mg = JSON.parse(JSON.stringify(this.gestante));
        mg.concepcion_semilla_id = concepcionSemResponse.data.id;
        mg.tipo_cuidador_id = cuidadorResponse.data.id;

        mg.concepcion_semilla_id = parseInt(mg.concepcion_semilla_id);
        mg.tipo_cuidador_id = parseInt(mg.tipo_cuidador_id);
        mg.unidad_servicio_id = parseInt(mg.unidad_servicio_id);

        let madreGestanteResponse = await this.saveMg(mg);
        console.log("mg subimt =>", madreGestanteResponse.data);
        /*this.infoNasaSol = data;
          this.setApiSol(data)*/
      } else {
        console.log("error concepcion semilla");
      }
    },
    saveCs(cs) {
      return api.post("/concepcionsemilla", cs);
    },
    saveCui(cui) {
      return api.post("/cuidador", cui);
    },
    saveMg(mg) {
      return api.post("/madregestante", mg);
    },
    //onReset => resetea el formulario
    onReset() {
      this.gestante.nombreUDS = null;
      this.gestante.fechaNacimiento = null;
      this.$refs.formulario.value.resetValidation();
    },
    optionsFn(date) {
      return (
        date >= "1000/02/03" && date <= moment(new Date()).format("YYYY/MM/DD")
      );
    },
    //estos metodos son para borrar el campo que se habilita si se selecciona un difente a <otro>
    tipoDocumentoM() {
      this.ultimos.tipoDocumentoUltimo =
        this.tipoDocumento[this.tipoDocumento.length - 1].id;
      if (
        this.gestante.tipo_documento_id === this.ultimos.tipoDocumentoUltimo
      ) {
        this.gestante.numeroDocumento = null;
      }
    },
    lugarPartoM() {
      if (this.concepcionsemilla.lugarParto !== this.lugarPartoUltimo) {
        this.concepcionsemilla.lugarPartoOtro = null;
      }
    },
    elementoCordonM() {
      if (this.concepcionsemilla.elementoCordon !== this.elementoCordonUltimo) {
        this.concepcionsemilla.elementoCordonOtro = null;
      }
    },
    grupoEtnicoM() {
      if (this.gestante.grupoEtnico !== this.grupoEtnicoUltimo) {
        this.gestante.pueblo_indigena_id = null;
      }
    },
    eventoPracFamOindSiembraSemilla() {
      if (this.concepcionsemilla.pracFamOindSiembraSemilla === "no") {
        this.concepcionsemilla.practicaFamiliarCual = null
      }
    },
    eventoCuidadoAlimenEnLaGerminacion() {
      if (this.concepcionsemilla.cuidadoAlimenEnLaGerminacion === "no") {
        this.concepcionsemilla.cuidadoAlimentacionCual = null
      }
    },
    eventoRealizoPracticasPrevEnferm() {
      if (this.concepcionsemilla.realizoPracticasPrevEnferm === "no") {
        this.concepcionsemilla.realizoPracticasPrevEnfermCuales = null
      }
    },
    eventoSintomaDuranteEmbarazo(){
      if (this.concepcionsemilla.sintomaDuranteEmbarazo === "no") {
        this.concepcionsemilla.sintomaEmbarazoCual = null
      }
    },
    eventoCuidadosDieta(){
      if (this.concepcionsemilla.cuidadosDieta === "no") {
        this.concepcionsemilla.tiempoDuracionDieta = null
        this.concepcionsemilla.cuidadosAlimentosDieta = null
      }
    },
    //Metodos para select multiple
    practicasFamiliaresOtraOpcion() {
      if (
        this.concepcionsemilla.practicasFamiliares.includes(
          this.practicasFamiliaresUltimo
        )
      ) {
        this.concepcionsemilla.practicasFamiliaresOtro = null;
        this.multiple.practicasFamiliaresUltimo = true;
      } else {
        this.multiple.practicasFamiliaresUltimo = false;
      }
    },
    eventoPrimerHijo(){
      if (this.concepcionsemilla.primerHijo === "si") {
        this.concepcionsemilla.hijoNacidoVivo = null
      }
    },
    eventoControlesPrenatales(){
      if (this.concepcionsemilla.controlesPrenatales === "no") {
        this.concepcionsemilla.observacionControl = null
      }
    },
    capacitacionRecibidaEnGestacionOpcion() {
      if (
        this.concepcionsemilla.capRecibidaDuranteGestacion.includes(
          this.capacitacionRecibidaEnGestacionUltimo
        )
      ) {
        this.concepcionsemilla.capRecibidaDuranteGestacionCual = null;
        this.multiple.capacitacionRecibidaEnGestacionUltimo = true;
      } else {
        this.multiple.capacitacionRecibidaEnGestacionUltimo = false;
      }
    },
    quienOrientoEnPartoOpcion() {
      if (
        this.concepcionsemilla.quienOrientoEnParto.includes(
          this.quienOrientoEnPartoUltimo
        )
      ) {
        this.concepcionsemilla.quienOrientoEnPartoOtro = null;
        this.multiple.quienOrientoEnPartoUltimo = true;
      } else {
        this.multiple.quienOrientoEnPartoUltimo = false;
      }
    },
    eventoRitualFortHabilidadesCheck(){
      if (this.concepcionsemilla.ritualFortHabilidades === "no") {
        this.concepcionsemilla.ritualFortHabilidadesCuales = null
      }
    },
    ritualFortHabilidadesOpcion() {
      if (
        this.concepcionsemilla.ritualFortHabilidadesCuales.includes(
          this.ritualFortHabilidadesUltimo
        )
      ) {
        this.concepcionsemilla.ritualFortHabilidadesCualesOtro = null;
        this.multiple.ritualFortHabilidadesUltimo = true;
      } else {
        this.multiple.ritualFortHabilidadesUltimo = false;
      }
    },
    caractNacimientoOpcion() {
      if (
        this.concepcionsemilla.caractNacimiento.includes(
          this.caractNacimientoUltimo
        )
      ) {
        this.concepcionsemilla.caractNacimientoOtro = null;
        this.multiple.caractNacimientoUltimo = true;
      } else {
        this.multiple.caractNacimientoUltimo = false;
      }
    },
    eventoIdentificadoDonSemilla(){
      if (this.concepcionsemilla.identificadoDonSemilla === "no") {
        this.concepcionsemilla.identificadoDonSemillaCuales = null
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
            this.$router.replace({ path: "familia" });
          }, 350);
        }
      }, 500);
    },
    async buscarMadreGestate() {
      this.busqueda.buscandobuscarPersona = true;
      this.busqueda.estadoMensaje = true;
      this.busqueda.mensajeBuesqueda = "Buscando duplicidad...";
      try {
        let { data } = await this.buscarMadreGestanteBD({
          identificacion: parseInt(this.gestante.numeroDocumento),
        });
        console.log(data);

        if (data.status === 200) {
          this.busqueda.color = "teal";
          this.busqueda.buscandoBeneficiario = false;
          this.busqueda.mensajeBuesqueda = data.msg;
          this.$q.notify({
            icon: "error",
            color: "positive",
            message: data.msg,
          });
        }
        if (data.status === 204) {
          this.busqueda.color = "red";
          this.busqueda.buscandoBeneficiario = false;
          this.busqueda.mensajeBuesqueda = data.msg;
          this.$q.notify({
            icon: "error",
            color: "negative",
            message: data.msg,
          });
        }
      } catch (error) {
        this.busqueda.color = "red";
        this.busqueda.buscandoBeneficiario = false;
        this.busqueda.mensajeBuesqueda = "No es posible verificar duplicidad";
        this.$q.notify({
          icon: "error",
          color: "error",
          message: "Error al conectar con el servidor",
        });
      }
    },
  },
};
</script>
