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
          <q-item-label class="text-bold">Módulo 1: Información de niñas y niños</q-item-label>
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
              INFORMACIÓN DE LA UNIDAD DE SERVICIO
            </q-banner>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="beneficiario.nombreUDS"
              label="Nombre de la Unidad de Servicio-UDS*"
              lazy-rules
              :rules="[requerido(), soloTexto(), min(3)]"
              readonly
              disable
            >
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              type="number"
              v-model="beneficiario.codigoUDS"
              label="Código de la UDS en Cuéntame*"
              lazy-rules
              :rules="[requerido(), soloNumeros()]"
              readonly
              disable
            >
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="beneficiario.servicioPrestadoUDS"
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
              INFORMACIÓN DE LA SEMILLA DE VIDA
            </q-banner>

            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="beneficiario.primerNombre"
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
              v-model="beneficiario.segundoNombre"
              @blur="$v.beneficiario.segundoNombre.$touch"
              :error="$v.beneficiario.segundoNombre.$error"
              :error-message="mensajeError('segundoNombre')"
            >
              <template v-slot:label>
                Segundo nombre
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="beneficiario.primerApellido"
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
              v-model="beneficiario.segundoApellido"
              @blur="$v.beneficiario.segundoApellido.$touch"
              :error="$v.beneficiario.segundoApellido.$error"
              :error-message="mensajeError('segundoApellido')"
            >
              <template v-slot:label>
                Segundo apellido
              </template>
            </q-input>

            <label>Género <span class="text-weight-bold text-deep-orange">*</span></label>
            <div class="q-gutter-sm">
              <q-field
                hide-bottom-space
                borderless
                :rules="[requerido()]"
                :value="beneficiario.genero"
              >
                <q-radio
                  keep-color
                  @input="eventoGeneroBeneficiario()"
                  v-model="beneficiario.genero"
                  val="m"
                  label="Niño"
                  color="blue"
                  lazy-rules
                />
                <q-radio
                  keep-color
                  @input="eventoGeneroBeneficiario()"
                  v-model="beneficiario.genero"
                  val="f"
                  label="Niña"
                  color="pink"
                  lazy-rules
                />
              </q-field>
            </div>
            <q-input
              ref="fechaNacimiento"
              outlined
              label-slot
              :dense="dense"
              v-model="beneficiario.fechaNacimiento"
              mask="date"
              :rules="['date']"
              placeholder="AAAA/MM/DD"
              @change="obtenerDatosLunaSol(null)"
            >
              <template v-slot:label>
                Fecha de nacimiento <span class="text-weight-bold text-deep-orange">*</span>
              </template>
              <template v-slot:append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy @before-show="sincronizarFechaCalendario" transition-show="scale" transition-hide="scale">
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
                          @click="obtenerFechaDeCalendario(true)"
                          flat
                          v-close-popup
                        />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
              <template v-slot:after>
                <q-btn
                  v-if="beneficiario.fechaNacimiento"
                  @click="obtenerFechaDeCalendario()"
                  round
                  dense
                  flat
                  icon="search"
                />
              </template>
            </q-input>

            <p v-if="fechaNacimientoValida && beneficiario.primerNombre">
              La edad de {{ beneficiario.primerNombre }} es:
              <span class="text-bold">{{ edadBeneficiario }}</span>
            </p>
            <p v-else-if="fechaNacimientoValida">
              La edad es: <span class="text-bold">{{ edadBeneficiario }}</span>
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

                        <q-list v-for="(rec, i) in (Array.isArray(luna.habilidades) ? luna.habilidades : [])" :key="i">
                          <transition name="expand">
                            <q-item :class="{splitInfo: showMoreMoon && i >= ((Array.isArray(luna.habilidades) ? luna.habilidades.length : 0)/2) }">

                              <q-item-section :class="{readMore: showMoreMoon && i >= ((Array.isArray(luna.habilidades) ? luna.habilidades.length : 0)/2) -1}" >
                                <q-item-label >{{rec}}</q-item-label>

                              </q-item-section>

                              <q-item-section side top>
                                <q-item-label caption>{{i+1}}</q-item-label>

                              </q-item-section>

                            </q-item>
                          </transition>
                          <q-separator :class="{splitInfo: showMoreMoon && i+1 >= ((Array.isArray(luna.habilidades) ? luna.habilidades.length : 0)/2) }" spaced inset v-if="i< (Array.isArray(luna.habilidades) ? luna.habilidades.length : 0)"/>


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
                      {{ sol.narracion }}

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
              @input="eventoNuipNoAplica()"
              outlined
              label-slot
              :dense="dense"
              v-model="beneficiario.tipo_documento_id"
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
                :loading="busqueda.buscandoBeneficiario"
                outlined
              label-slot
                :dense="dense"
                type="text"
                v-model="beneficiario.numeroDocumento"
                :rules="[requerido(), soloNumeros(), minNumeros(3)]"
                :color="busqueda.color"
                bottom-slots
              >
                <template v-slot:label>
                  {{beneficiario.tipo_documento_id === 1 ? 'NUIP' : 'Documento'}}
                  <span class="text-weight-bold text-deep-orange">*</span>
                </template>
                <template v-slot:hint v-if="busqueda.estadoMensaje">
                  {{ busqueda.mensajeBuesqueda }}
                </template>
                <template v-slot:append>
                  <q-btn
                    @click="buscarBeneficiario()"
                    round
                    dense
                    flat
                    icon="person_search"
                  />
                </template>
              </q-input>
            </div>
            <q-select
              @input="eventoGrupoEtnicoNoAplica()"
              outlined
              label-slot
              :dense="dense"
              v-model="beneficiario.grupo_etnico_id"
              :options="grupoEtnico"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              :label="`Grupo étnico con el que se auto reconoce  ${generoBeneficiario.min}*`"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <div class="contenedorPGrupoEtnico" v-if="beneficiario.grupo_etnico_id === 1">
              <label
              >Indique a que comunidad, resguardo o territorio colectivo
                pertenece*
              </label>
              <q-input
                outlined
              label-slot
                :dense="dense"
                type="text"
                v-model="beneficiario.familiaResguardo"
                placeholder="Resguardo o comunidad al que pertenece"
                lazy-rules
                :rules="[requerido(), min(3), soloTexto()]"
              >
                <!-- <template v-slot:append>
                <q-btn round dense flat icon="do_not_disturb_on" @click="agregarTextoNoAplica" />
              </template> -->
              </q-input>
            </div>
            <div
              class="contenedorPGrupoEtnico"
              v-if="beneficiario.grupo_etnico_id === 1"
            >
              <q-select
                outlined
              label-slot
                :dense="dense"
                v-model="beneficiario.pueblo_indigena_id"
                :options="pueblos"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                label="Pueblo indígena*"
                lazy-rules
                :rules="[select()]"
              >
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            </div>
            <div
              class="contenedorPGrupoEtnico"
              v-if="beneficiario.grupo_etnico_id === 1"
            >
              <q-select
                outlined
              label-slot
                :dense="dense"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                v-model="beneficiario.hablaIdiomaPropio"
                :options="respuestaCerrada"
                label="¿El beneficiario habla la lengua nativa del grupo étnico al
                  que pertenece?*"
                lazy-rules
                :rules="[select()]"
              >
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
              <q-select
                v-if="beneficiario.hablaIdiomaPropio === 1"
                outlined
              label-slot
                :dense="dense"
                v-model="beneficiario.nivelDominioLengua"
                :options="opcionesnivelDominioLengua"
                label="Dominio del idioma"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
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
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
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
              v-model="tipoCuidador.nombresApellidos"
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
              v-model="tipoCuidador.identificacion"
              label="Numero de documento"
              :rules="[requerido(), soloNumeros(), minNumeros(3)]"
              bottom-slots
            />
            <q-select
              outlined
              label-slot
              :dense="dense"
              v-model="tipoCuidador.parentesco_id"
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
              ref="fechaNacimiento"
              outlined
              label-slot
              :dense="dense"
              v-model="tipoCuidador.fechaNacimiento"
              mask="date"
              :rules="['date']"
              placeholder="AAAA/MM/DD"
            >
              <template v-slot:label>
                Fecha de nacimiento <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              type="number"
              v-model="tipoCuidador.telefono"
              lazy-rules
              :rules="[requerido(), soloNumeros(), min(3)]"
            >
              <template v-slot:label>
                Número de contacto en caso de emergencia <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
          </div>
          <div class="col-xl-5 col-md-5 col-sm-12 col-xs-12 q-col-gutter-y-xs">
            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="health_and_safety" color="white" size="xs" />
              </template>
              SALUD DE LA SEMILLA DE VIDA
            </q-banner>
            <q-select
              @input="eventoSgsssNoAplica()"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="controlSalud.afiliadoSGSSS"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                Se encuentra afiliado al SGSSS <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <q-input
              v-if="controlSalud.afiliadoSGSSS === 2"
              outlined
              label-slot
              :dense="dense"
              v-model="controlSalud.obsvSinAfiliacion"
              autogrow
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál es la razón? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-input
              v-if="controlSalud.afiliadoSGSSS === 1"
              outlined
              label-slot
              :dense="dense"
              v-model="controlSalud.nombreEPSAfiliado"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                Nombre de la EPS a la que se encuentra afiliado <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-select
              @input="eventoCarneVacunacionNoAplica()"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="controlSalud.carneVacActualizado"
              :options="respuestaCerrada"
              :label="`¿${generoBeneficiario.may} cuenta con el carné de vacunación
                  actualizado?*`"
              lazy-rules
              :rules="[select()]"
            >
            </q-select>
            <q-input
              v-if="controlSalud.carneVacActualizado === 2"
              outlined
              label-slot
              :dense="dense"
              v-model="controlSalud.obsvNocarneVacActualizado"
              autogrow
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál es la razón? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>

            <q-select
              v-if="beneficiarioEdades.mayor1Anio"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="controlSalud.asisteControlSaludOral"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                ¿Ha asistido a controles de salud oral? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <q-input
              v-if="controlSalud.asisteControlSaludOral === 2"
              outlined
              label-slot
              :dense="dense"
              v-model="controlSalud.motivoNoAsistControlSaludOral"
              autogrow
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál es la razón? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-select
              v-if="beneficiarioEdades.menor4anios"
              @input="eventoValoracionOftamologicaNoAplica()"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="controlSalud.valoracionOftamologica"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                ¿Ha recibido valoración oftalmológica? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <q-select
              v-if="beneficiarioEdades.menor5anios"
              @input="eventoValoracionOftamologicaNoAplica()"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="controlSalud.valoracionAuditiva"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                ¿Ha recibido valoración auditiva? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>

            <label for=""
            >Si {{ generoBeneficiario.min }} ha asistido a consultas médicas
              distintas a las de crecimiento y desarrollo (urgencias o consulta
              externa), indique el motivo de la consulta*</label
            >
            <q-input

              outlined
              label-slot
              :dense="dense"
              type="text"
              v-model="controlSalud.consultaMedicaDistinta"
              autogrow
              label="Indique su respuesta"
              lazy-rules
              :rules="[requerido(), min(3)]"
            >
            </q-input>

            <q-input
              v-if="controlSalud.consultaMedicaDistinta === 1"
              outlined
              label-slot
              :dense="dense"
              v-model="controlSalud.motivoConsultaMedicaDistinta"
              autogrow
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                ¿Cuál es la razón? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <q-select
              @input="eventoAlergicoMedicamenteNoAplica()"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="controlSalud.alergicoAlgunMedicamento"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                ¿Es alérgico a algún medicamento? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <q-input
              v-if="controlSalud.alergicoAlgunMedicamento === 1"
              outlined
              label-slot
              :dense="dense"
              v-model="controlSalud.alergicoAlgunMedicamentoCual"
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                Indique el medicamento al cual es alérgico <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>

            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="monitor_weight" color="white" size="xs" />
              </template>
              NUTRICIÓN Y MEDIDAS ANTROPOMETRICAS
            </q-banner>

            <q-select
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="nutricionMedidas.carneActualizadoControl"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                ¿{{generoBeneficiario.may}} cuenta con el carné actualizado de crecimiento
                y desarrollo? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <label
            >Si {{ generoBeneficiario.min }} asiste a controles de crecimiento
              y desarrollo, indique la fecha del último control*
            </label>
            <q-input
              ref="fechaNacimiento"
              outlined
              label-slot
              :dense="dense"
              v-model="nutricionMedidas.fechaUltimoControl"
              mask="date"
              :rules="['date']"
              placeholder="AAAA/MM/DD"
              @change="obtenerDatosLunaSol()"
            >
              <template v-slot:append>
                <q-icon name="event" class="cursor-pointer">
                  <q-popup-proxy>
                    <q-date
                      v-model="fechaUltimoControlTemporal"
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
                          @click="obtenerfechaUltimoControlTemporal()"
                          flat
                          v-close-popup
                        />
                      </div>
                    </q-date>
                  </q-popup-proxy>
                </q-icon>
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="nutricionMedidas.pesoAlNacer"
              type="number"
              lazy-rules
              :rules="[requerido(), promedioPeso(), soloNumeros()]"
              placeholder="Ejemplo: 1000"
            >
              <template v-slot:label>
                Peso al nacer de {{generoBeneficiario.min}} <span class="text-weight-bold text-deep-orange">*</span>
              </template>
              <template v-slot:append>
                <span class="textoAuxiliarCampo">Gramos</span>
              </template>
              <template v-slot:after>
                <q-btn round dense flat icon="info">
                  <q-tooltip transition-show="scale" transition-hide="scale">
                    En caso de que el beneficiario pertenezca a una comunidad
                    etnica o rural dispersa y se desconoza el dato, diligenciar:
                    sin información
                  </q-tooltip>
                </q-btn>
              </template>
            </q-input>
            <q-input
              outlined
              label-slot
              :dense="dense"
              v-model="nutricionMedidas.tallaAlNacer"
              type="number"
              lazy-rules
              :rules="[requerido(), soloNumeros(), promedioTalla()]"
              placeholder="Ejemplo: 30"
            >
              <template v-slot:label>
                Talla al nacer de {{generoBeneficiario.min}} <span class="text-weight-bold text-deep-orange">*</span>
              </template>
              <template v-slot:append>
                <span class="textoAuxiliarCampo">Centimetros</span>
              </template>
              <template v-slot:after>
                <q-btn round dense flat icon="info">
                  <q-tooltip transition-show="scale" transition-hide="scale">
                    En caso de que el beneficiario pertenezca a una comunidad
                    etnica o rural dispersa y se desconoza el dato, diligenciar:
                    sin información
                  </q-tooltip>
                </q-btn>
              </template>
            </q-input>

            <q-select
              @input="eventoDietaEspecialNoAplica()"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="nutricionMedidas.dietaEspecial"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                ¿{{generoBeneficiario.may}} tiene alguna dieta especial, restricción
                alimentaria o alergia alimentaria? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
            <q-input
              v-if="nutricionMedidas.dietaEspecial === 1"
              outlined
              label-slot
              :dense="dense"
              v-model="nutricionMedidas.dietaEspecialCual"
              type="text"
              autogrow
              lazy-rules
              :rules="[requerido(), min(3), soloTexto()]"
            >
              <template v-slot:label>
                Indique la dieta, restricción o alergia alimentaria <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            <div
              class="contenedorFormularioRango"
              v-if="beneficiario.rangoEdad === 1"
            >
              <q-banner rounded inline-actions class="text-white bg-accent">
                <template>
                  <q-icon name="child_friendly" color="white" size="xs" />
                </template>
                INFORMACIÓN PARA NIÑAS Y NIÑOS MENORES DE 6 MESES
              </q-banner>
              <label
              >¿Esta siendo alimentado con leche materna de forma
                exclusiva?*</label
              >
              <q-select
                @input="eventoalimentadoUnicamenteLMNoAplica()"
                outlined
              label-slot
                :dense="dense"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                v-model="datoAlimentacion.lecheMaternaUnicamente"
                :options="respuestaCerrada"
                lazy-rules
                :rules="[select()]"
              >
              <template v-slot:label>
                Indique su respuesta <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
              <div v-if="datoAlimentacion.lecheMaternaUnicamente === 2">
                <q-select
                  @input="alimentoPred6mes1anioOpcion()"
                  outlined
              label-slot
                  :dense="dense"
                  v-model="datoAlimentacion.alimentosPredominan"
                  :options="tiposLeche"
                  label="Seleccione una o más"
                  multiple
                  option-value="id"
                  option-label="nombre"
                  emit-value
                  map-options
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
            <div
              class="contenedorFormularioRango"
              v-if="beneficiario.rangoEdad === 2"
            >
              <q-banner rounded inline-actions class="text-white bg-accent">
                <template>
                  <q-icon name="child_friendly" color="white" size="xs" />
                </template>
                INFORMACIÓN PARA NIÑAS Y NIÑOS ENTRE 6 MESES Y 1 AÑO
              </q-banner>
              <label class="text-bold">
                ¿Cuáles alimentos predominan en su alimentación?
              </label>
              <q-select
                @input="alimentoPred6mes1anioOpcion()"
                outlined
              label-slot
                :dense="dense"
                v-model="datoAlimentacion.alimentosPredominan"
                :options="tiposLeche"
                label="Seleccione una o más"
                multiple
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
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
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>

              <q-input
                v-if="multiple.alimentoPred6mes1anioUltimo"
                :dense="dense"
                outlined
              label-slot
                v-model="datoAlimentacion.cualLeche"
                type="text"
                autogrow
                lazy-rules
                :rules="[requerido(), min(3), soloTexto()]"
              >
              <template v-slot:label>
                Otro ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            </div>
            <div
              class="contenedorFormularioRango"
              v-if="beneficiario.rangoEdad === 3"
            >
              <q-banner rounded inline-actions class="text-white bg-accent">
                INFORMACIÓN PARA NIÑAS Y NIÑOS MAYORES DE 1 AÑO
              </q-banner>
              <label class="text-bold">
                ¿Ha recibido en el ultimo año antiparasitarios, por parte de
                algún servicio de salud?
              </label>
              <q-select
                @input="haRecibidoAntiparasitario()"
                outlined
              label-slot
                :dense="dense"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                v-model="datoAlimentacion.recibUltAnioAntiparasitarios"
                :options="respuestaCerrada"
                lazy-rules
                :rules="[select()]"
              >
              <template v-slot:label>
                Seleccione una opción <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
              <q-input
                v-if="datoAlimentacion.recibUltAnioAntiparasitarios === 1"
                ref="fechaNacimiento"
                outlined
              label-slot
                :dense="dense"
                v-model="datoAlimentacion.ultFechaaAntiparasitarios"
                mask="date"
                :rules="['date']"
                label="Última vez que usó el desparatitante"
                placeholder="AAAA/MM/DD"
              />
            </div>
            <q-banner rounded inline-actions class="text-white bg-accent">
              <template>
                <q-icon name="wheelchair_pickup" color="white" size="xs" />
              </template>
              DISCAPACIDAD
            </q-banner>
            <p>
              <q-icon name="info" color="info"></q-icon>
              Esta tipificación debe responder a un diagnostico médico. Si este
              no se tiene marque <span class="text-bold">NO</span>
            </p>

            <q-select
              @input="eventoCuentaConDiagnosticoMedico()"
              outlined
              label-slot
              :dense="dense"
              option-value="id"
              option-label="nombre"
              emit-value
              map-options
              v-model="discapacidad.cuentaConDiagnosticoMed"
              :options="respuestaCerrada"
              lazy-rules
              :rules="[select()]"
            >
              <template v-slot:label>
                ¿Cuenta con un diagnostico médico? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>

            <div
              class="contenedor_discapacidad"
              v-if="discapacidad.cuentaConDiagnosticoMed === 1"
            >
              <div class="q-col-gutter-y-md">
                <q-select
                  outlined
              label-slot
                  :dense="dense"
                  v-model="discapacidad.tipoDiscapacidad"
                  :options="discapacidades"
                  label="Seleccione las discapacidades que corresponda"
                  multiple
                  option-value="id"
                  option-label="nombre"
                  emit-value
                  map-options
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
                        <q-toggle
                          :value="selected"
                          @input="toggleOption(opt)"
                        />
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>

                <q-input
                  outlined
              label-slot
                  :dense="dense"
                  v-model="discapacidad.diagnosticoDiscapacidad"
                  type="text"
                  autogrow
                  lazy-rules
                  :rules="[requerido(), min(3), soloTexto()]"
                >
              <template v-slot:label>
                Diagnóstico de la discapacidád <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
              </div>
              <q-banner rounded inline-actions class="text-white bg-accent">
                GRADO DE LIMITACIÓN EN LA EJECUCIÓN DE ACTIVIDADES, DESDE LA
                INDEPENDENCIA FUNCIONAL
              </q-banner>
              <p>
                <q-icon name="info" color="info"></q-icon>
                Remitase a los manuales operativos en el apartado de
                discapacidad.
                <a
                  href="https://www.africau.edu/images/default/sample.pdf"
                  target="_blank"
                >
                  <q-btn
                    unelevated
                    rounded
                    color="primary"
                    icon="description"
                    size="sm"
                    flat
                  >Leer manual</q-btn
                  >
                </a>
              </p>
              <div class="q-col-gutter-y-md">
                <q-select
                  outlined
              label-slot
                  :dense="dense"
                  v-model="discapacidad.gradoEjecDepFuncional"
                  :options="independenciaFuncional"
                  label="Independencia funcionál"
                  option-value="id"
                  option-label="nombre"
                  emit-value
                  map-options
                  :rules="[select()]"
                >
                </q-select>

                <q-input
                  outlined
              label-slot
                  v-model="discapacidad.apoyoRequerido"
                  :dense="dense"
                  label="Apoyo requerido (describa el apoyo requerido por la semilla)"
                  lazy-rules
                  autogrow
                  :rules="[requerido(), min(3), soloTexto()]"
                >
              <template v-slot:label>
                Primer nombre <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
              </div>
              <label class="text-bold">
                ¿La semilla recibe alguna atención complementaria en otra
                entidad?
              </label>
              <q-select
                @input="eventoAtencionCompOtraEntidad()"
                outlined
              label-slot
                :dense="dense"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                v-model="discapacidad.atencionComplementaria"
                :options="respuestaCerrada"
                lazy-rules
                :rules="[select()]"
              >
              <template v-slot:label>
                Indique su respuesta <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
              <div v-if="discapacidad.atencionComplementaria === 1">
                <q-input
                  outlined
              label-slot
                  :dense="dense"
                  v-model="discapacidad.cualAtencion"
                  lazy-rules
                  :rules="[requerido(), min(3), soloTexto()]"
                >
              <template v-slot:label>
                Atención, ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
                <q-input
                  outlined
              label-slot
                  :dense="dense"
                  v-model="discapacidad.horario"
                  lazy-rules
                  :rules="[requerido(), min(3), soloTexto()]"
                >
              <template v-slot:label>
                Horario <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
                <q-input
                  outlined
              label-slot
                  :dense="dense"
                  v-model="discapacidad.entidad"
                  lazy-rules
                  :rules="[requerido(), min(3), soloTexto()]"

                >
              <template v-slot:label>
                Entidad <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
                <q-input
                  outlined
              label-slot
                  :dense="dense"
                  v-model="discapacidad.frecuencia"
                  lazy-rules
                  :rules="[requerido(), min(3), soloTexto()]"
                >
              <template v-slot:label>
                Frecuencia <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
              </div>
              <label class="text-bold">
                ¿La persona encargada principalmente del cuidado de la niña o
                niño, realiza algún otro tipo de actividad?
              </label>
              <q-select
                @input="eventoEncargadoRealizaOtraActividad()"
                outlined
              label-slot
                :dense="dense"
                option-value="id"
                option-label="nombre"
                emit-value
                map-options
                v-model="discapacidad.actividadEncargado"
                :options="respuestaCerrada"
                lazy-rules
                :rules="[select()]"
              >
              <template v-slot:label>
                Indique su respuesta <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-select>
              <q-input
                v-if="discapacidad.actividadEncargado === 1"
                outlined
              label-slot
                :dense="dense"
                v-model="discapacidad.cualActividad"
                lazy-rules
                :rules="[requerido(), min(3), soloTexto()]"
              >
              <template v-slot:label>
                ¿Cuál? <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
              <q-input
                outlined
              label-slot
                :dense="dense"
                v-model="discapacidad.entidadDiagnostico"
                lazy-rules
                :rules="[requerido(), min(3), soloTexto()]"
              >
              <template v-slot:label>
                Entidad que diagnosticó la discapacidad <span class="text-weight-bold text-deep-orange">*</span>
              </template>
            </q-input>
            </div>
          </div>
        </div>

        <div>
          <!--Cabecera-->
          <div class="">
            <div class="row justify-center align-items">
              <q-btn
                label="Continuar"
                type="submit"
                color="primary"
                unelevated
                icon-right="fas fa-angle-right"
              ></q-btn>

            </div>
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
.align-title{
  margin-left: 1.1em;
}
.splitInfo{
  display: none;
}
.readMore {
  background: -webkit-linear-gradient(#333, #eee);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

@media only screen and (max-width: 600px) {
  .col-sm.formButtons button {
    width: 100%;
    margin: auto;
    margin-bottom: 5px;
  }
}

</style>
<script>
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
  name: "Semilla",
  data() {
    return {
      showMoreMoon: true,
      showMoreSun: true,
      fotoBase64: null,
      busqueda: {
        buscandoBeneficiario: false,
        estadoMensaje: false,
        mensajeBuesqueda: "Buscando duplicidad...",
        color: "",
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
      slotDog: null,
      tabLuna: 'habilidadesLuna',
      tabSol: 'habilidadesSol',
      dense: true,
      auto: true,
      beneficiarioEdades: {
        mayor1Anio: false,
        menor4anios: false,
        menor5anios: false,
      },
      edadBeneficiario: 0,
      beneficiario: {
        primerNombre: null,
        segundoNombre: null,
        primerApellido: null,
        segundoApellido: null,
        genero: null,
        tipo_documento_id: null,
        numeroDocumento: null,
        grupo_etnico_id: null,
        nivelDominioLengua: null,
        familiaResguardo: null,
        fechaNacimiento: null,
        rangoEdad: null,
        rangoEdadActual: null,
        crtPertenece: null,
        hablaIdiomaPropio: null,
        atencionCompOtraEntidad: null,
        encargadoRealizaOtraActividad: null,
        pueblo_indigena_id: null,
        tipo_cuidador_id: null
      },
      tipoCuidador: {
        nombresApellidos: null,
        identificacion: null,
        fechaNacimiento: null,
        telefono: null,
        parentesco_id: null
      },
      nutricionMedidas: {
        carneActualizadoControl: null,
        fechaUltimoControl: null,
        pesoAlNacer: null,
        tallaAlNacer: null,
        dietaEspecial: null,
        dietaEspecialCual: null,
        dato_alimentacion_id: null
      },
      datoAlimentacion: {
        lecheMaternaUnicamente: null,
        tipoLeche: null,
        cualLeche: null,
        alimentosPredominan: null,
        recibUltAnioAntiparasitarios: null,
        ultFechaaAntiparasitarios: null
      },
      controlSalud: {
        afiliadoSGSSS: null,
        obsvSinAfiliacion: null,
        nombreEPSAfiliado: null,
        carneVacActualizado: null,
        obsvNocarneVacActualizado: null,
        asisteControlSaludOral: null,
        motivoNoAsistControlSaludOral: null,
        valoracionOftamologica: null,
        valoracionAuditiva: null,
        consultaMedicaDistinta: null,
        motivoConsultaMedicaDistinta: null,
        alergicoAlgunMedicamento: null,
        alergicoAlgunMedicamentoCual: null
      },
      discapacidad: {
        cuentaConDiagnosticoMed: null,
        tipoDiscapacidad: null,
        diagnosticoDiscapacidad: null,
        gradoEjecDepFuncional: null,
        apoyoRequerido: null,
        atencionComplementaria: null,
        cualAtencion: null,
        horario: null,
        entidad: null,
        frecuencia: null,
        nombreEncargado: null,
        actividadEncargado: null,
        cualActividad: null,
        entidadDiagnostico: null
      },
      tiposLeche: [
        {
          nombre: "Leche materna",
          id: 1,
        },
        {
          nombre: "Leche de fórmula",
          id: 2,
        },
        {
          nombre: "Leche de vaca",
          id: 3,
        },
        {
          nombre: "Alimentación familiar",
          id: 4,
        },
        {
          nombre: "Leche de otro mamífero",
          id: 5,
        },
        {
          nombre: "Otro ¿Cuál?",
          id: 6,
        },
      ],
      independenciaFuncional: [
        {
          nombre: "Independiente",
          id: 1,
        },
        {
          nombre: "Independiente con apoyo",
          id: 2,
        },
        {
          nombre: "Independencia restringida",
          id: 3,
        },
        {
          nombre: "Dependencia",
          id: 4,
        },
      ],
      opcionesnivelDominioLengua: [
        {
          nombre: "Lo habla",
          id: 1,
        },
        {
          nombre: "Lo escribe",
          id: 2,
        },
        {
          nombre: "Lo lee",
          id: 3,
        },
      ],
      discapacidades: [
        {
          nombre: "Movilidad/Física",
          id: 1,
        },
        {
          nombre: "Sensorial",
          id: 2,
        },
        {
          nombre: "Mental",
          id: 3,
        },
        {
          nombre: "Múltiple",
          id: 4,
        },
      ],
      veredas: [
        {
          zona: "media",
          nombre: "La mina",
          id: 1,
        },
        {
          zona: "media",
          nombre: "Tablón",
          id: 2,
        },
        {
          zona: "media",
          nombre: "Chimicueto",
          id: 3,
        },
        {
          zona: "alta",
          nombre: "Zumbico",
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
        alergicoAlgunMedicamento: false,
        lecheMaternaUnicamente: false,
        atencionCompOtraEntidad: false,
        encargadoRealizaOtraActividad: false,
      },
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
      fechaNacimientoTemporal: "2021/01/01",
      fechaUltimoControlTemporal: "2021/01/01",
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
    this.obtenerTipoServicioudsAPI();
    this.obtenerTipoDocumentoAPI();
    this.obtenerParentescoAPI();
    this.obtenerGrupoEtnicoAPI();
    this.obtenerPueblosAPI();
    this.autoLlenadoFormulario();
  },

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
      "obtenerDatosPueblosBD",
      "buscarBeneficiarioBD",
      "guardarCuidadorBD",
      'guardarDatoAlimentacionBD',
      "guardarNutricionMedidasBD",
      "guardarControlSaludBD",
      "guardarDiscapacidadBD",
      "guardarSemillaBD"
    ]),
    alimentoPred6mes1anioOpcion() {
      if (
        this.datoAlimentacion.alimentosPredominan.includes(
          this.alimentoPred6mes1anioUltimo
        )
      ) {
        console.log("existe");
        this.beneficiario.alimentoPred6mes1anioOtro = null;
        this.multiple.alimentoPred6mes1anioUltimo = true;
      } else {
        console.log("No existe");
        this.multiple.alimentoPred6mes1anioUltimo = false;
        this.datoAlimentacion.cualLeche = null
      }
    },
    haRecibidoAntiparasitario(){
      if(this.datoAlimentacion.recibUltAnioAntiparasitarios === 2){
        this.datoAlimentacion.ultFechaaAntiparasitarios = null
      }
    },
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
    minNumeros(m) {
      return (val) =>
        val.length >= m || `El campo debe tener mínimo ${m} números`;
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
    promedioTalla() {
      return (val) =>
        (val && val >= 30 && val <= 65) ||
        "La talla debe estar entre 30 y 65 centimetros";
    },
    promedioPeso() {
      return (val) =>
        (val && val >= 1000 && val <= 5000) ||
        "El peso debe estar entre 1000 y 5000 gramos";
    },
    autoLlenadoFormulario() {
      if (this.auto) {
        //Beneficiario
        this.beneficiario.primerNombre = this.$faker().name.firstName();
        this.beneficiario.segundoNombre = this.$faker().name.lastName();
        this.beneficiario.primerApellido = this.$faker().name.firstName();
        this.beneficiario.segundoApellido = this.$faker().name.lastName();
        this.beneficiario.genero = "m";
        this.beneficiario.tipo_documento_id = 1;
        this.beneficiario.numeroDocumento = this.$faker().random.number({
          min: 10000,
          max: 99999999,
        });
        this.beneficiario.grupo_etnico_id = 1;
        this.beneficiario.pueblo_indigena_id = 1
        this.beneficiario.nivelDominioLengua = [1, 2];
        this.beneficiario.familiaResguardo = "Jambaló";
        this.beneficiario.fechaNacimiento = "2022/01/26";
        this.beneficiario.rangoEdad = 1;
        this.beneficiario.rangoEdadActual = 1;
        this.beneficiario.crtPertenece = 1;
        this.beneficiario.hablaIdiomaPropio = 1;
        this.beneficiario.nivelDominioLengua = [1, 2];

        this.tipoCuidador.nombresApellidos = this.$faker().name.findName();
        this.tipoCuidador.identificacion = this.$faker().random.number({
          min: 10000,
          max: 99999999,
        });
        this.tipoCuidador.fechaNacimiento = "1994/11/20";
        this.tipoCuidador.parentesco_id = 1;
        this.tipoCuidador.telefono = "3156456455";

        //Control Salud
        this.controlSalud.afiliadoSGSSS = 1
        this.controlSalud.consultaMedicaDistinta = "Creimos pertinente consultar a un Mayor"

        this.controlSalud.obsvSinAfiliacion = "Trámite en proceso";
        this.controlSalud.nombreEPSAfiliado = "AIC";
        this.controlSalud.carneVacActualizado = 1;
        this.controlSalud.obsvNocarneVacActualizado =
          "No hemos sacado tiempo para ir";
        this.controlSalud.valoracionOftamologica = 1;
        this.controlSalud.alergicoAlgunMedicamento = 2;
        //this.beneficiario.alimentadoUnicamenteLM = 1;

        this.datoAlimentacion.lecheMaternaUnicamente = 1

        //Nutricion y Medidas
        this.nutricionMedidas.carneActualizadoControl = 1;
        this.nutricionMedidas.fechaUltimoControl = "2021/01/01";
        this.nutricionMedidas.pesoAlNacer = "2000";
        this.nutricionMedidas.tallaAlNacer = "40";
        this.nutricionMedidas.dietaEspecial = 2;

        this.beneficiario.atencionCompOtraEntidad = null;
        this.beneficiario.encargadoRealizaOtraActividad = null;

        //Discapacidad
        this.discapacidad.cuentaConDiagnosticoMed = 2;
        this.discapacidad.tipoDiscapacidad = [1];
      } else {
        //Beneficiario
        this.beneficiario.primerNombre = null;
        this.beneficiario.segundoNombre = null;
        this.beneficiario.primerApellido = null;
        this.beneficiario.segundoApellido = null;
        this.beneficiario.genero = "m";
        this.beneficiario.tipo_documento_id = null;
        this.beneficiario.numeroDocumento = null;
        this.beneficiario.grupo_etnico_id = null;
        this.beneficiario.familiaResguardo = null;
        this.beneficiario.fechaNacimiento = null;
        this.beneficiario.rangoEdad = null;
        this.beneficiario.rangoEdadActual = null;
        this.beneficiario.crtPertenece = null;
        this.beneficiario.hablaIdiomaPropio = null;
        this.beneficiario.nivelDominioLengua = null;

        //Tipo Cuidador
        this.tipoCuidador.nombresApellidos = null;
        this.tipoCuidador.darParentesco = null;
        this.tipoCuidador.telefono = null;
        this.tipoCuidador.identificacion = null;
        this.tipoCuidador.fechaNacimiento = null;

        //Control Salud
        this.controlSalud.afiliadoSGSSS = null;
        this.controlSalud.obsvSinAfiliacion = null;
        this.controlSalud.nombreEPSAfiliado = null;
        this.controlSalud.carneVacActualizado = null;
        this.controlSalud.obsvNocarneVacActualizado = null;
        this.controlSalud.valoracionOftamologica = null;
        this.beneficiario.alergicoAlgunMedicamento = null;


        //Nutricion y Medidas
        this.nutricionMedidas.carneActualizadoControl = null;
        this.nutricionMedidas.fechaUltimoControl = null;
        this.nutricionMedidas.pesoAlNacer = null;
        this.nutricionMedidas.tallaAlNacer = null;
        this.nutricionMedidas.dietaEspecial = null;
        this.beneficiario.atencionCompOtraEntidad = null;
        this.beneficiario.encargadoRealizaOtraActividad = null;

        this.discapacidad.cuentaConDiagnosticoMed = null;
        this.discapacidad.tipoDiscapacidad = null;
      }
    },
    obtenerfechaUltimoControlTemporal() {
      this.nutricionMedidas.fechaUltimoControl =
        this.fechaUltimoControlTemporal;
    },

    obtenerFechaDeCalendario(desdeCalendario = false) {
      let fechaParaUsar;

      if (desdeCalendario) {
        // Si viene del botón Aceptar del calendario, priorizamos la fecha temporal seleccionada
        fechaParaUsar = this.fechaNacimientoTemporal;
        if (fechaParaUsar) {
          this.beneficiario.fechaNacimiento = fechaParaUsar;
        }
      } else {
        // Si viene del botón de búsqueda (lupa), priorizamos lo escrito en el input
        fechaParaUsar = this.beneficiario.fechaNacimiento;

        // Fallback: Si el input está vacío, ver si hay algo en temporal
        if (!fechaParaUsar && this.fechaNacimientoTemporal) {
          fechaParaUsar = this.fechaNacimientoTemporal;
          this.beneficiario.fechaNacimiento = fechaParaUsar;
        }
      }

      // Si después de esto no tenemos fecha, no hacemos nada
      if (!fechaParaUsar) return;

      // Sincronizar la temporal
      this.fechaNacimientoTemporal = fechaParaUsar;

      console.log("📅 Fecha usada para cálculo:", fechaParaUsar);

      // Procesar los datos de Luna y Sol
      this.obtenerDatosLunaSol(null);

      // Calcular edad
      let fechaMoment = moment(fechaParaUsar, "YYYY/MM/DD");

      if (!fechaMoment.isValid()) {
        console.log("⚠️ Fecha inválida para cálculo de edad");
        return;
      }

      var mesesBeneficiario = moment().diff(fechaMoment, "months", false);
      console.log("⏱️ Meses del beneficiario:", mesesBeneficiario);

      let duration = moment.duration(moment().diff(fechaMoment));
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
      console.log("👶 Edad del beneficiario:", this.edadBeneficiario);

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
        this.beneficiario.rangoEdad = 1;
      } else if (mesesBeneficiario >= 6 && mesesBeneficiario <= 12) {
        console.log("entre 6 y un año");
        this.beneficiario.rangoEdad = 2;
      } else if (mesesBeneficiario > 12 && mesesBeneficiario <= 216) {
        console.log("mayor de 1 año");
        this.beneficiario.rangoEdad = 3;
      } else {
        console.log("No es una fecha valida");
      }
    },

    sincronizarFechaCalendario() {
      if (this.beneficiario.fechaNacimiento) {
        // Q-date usa formato YYYY/MM/DD por defecto con string
        this.fechaNacimientoTemporal = this.beneficiario.fechaNacimiento;
      }
    },

    obtenerDatosLunaSol(fechaCalendario) {
      let fechaNacimiento = "";
      let momentFecha;

      // Caso 1: Viene fecha específica del argumento (ej: desde el calendario)
      if (fechaCalendario && (fechaCalendario instanceof Date || typeof fechaCalendario === 'string')) {
         fechaNacimiento = fechaCalendario;
         // Actualizar el modelo solo si viene del argumento (calendario)
         this.beneficiario.fechaNacimiento = moment(fechaNacimiento).format("YYYY/MM/DD");
      }
      // Caso 2: No hay argumento, leer del modelo (ej: enter en input)
      else if (this.beneficiario.fechaNacimiento) {
        momentFecha = moment(this.beneficiario.fechaNacimiento, "YYYY/MM/DD");
        if (momentFecha.isValid()) {
           fechaNacimiento = momentFecha.toDate();
        }
      }
      // Caso 3: Nada válido
      else {
        return;
      }

      // Revalidar con moment para asegurar consistencia
      if (fechaNacimiento && moment(fechaNacimiento).isValid()) {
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
        // Procesar HABILIDADES (que vienen del campo 'recomendaciones' de la BD)
        let habilidades = [];
        // El usuario indica que el campo con la lista larga es 'recomendaciones' en la BD
        // pero en la UI se muestra en la sección que itera 'luna.habilidades'
        if (faseLunar && faseLunar.recomendaciones) {
          if (Array.isArray(faseLunar.recomendaciones)) {
            habilidades = faseLunar.recomendaciones;
          } else {
            let textoRecomendaciones = faseLunar.recomendaciones.toString().trim();
            textoRecomendaciones = textoRecomendaciones.replace(/\s*===>.*$/, '');
            // Dividir por el separador de la BD
            let recsText = textoRecomendaciones.split('","');
            for (let i = 0; i < recsText.length; i++) {
              if (recsText[i] !== "") {
                let r = recsText[i].trim();
                if (r.startsWith('"')) r = r.substring(1);
                if (r.endsWith('"')) r = r.substring(0, r.length - 1);
                r = r.trim().replace(/===>.*$/, '').trim();
                if (r !== "") {
                  habilidades.push(r);
                }
              }
            }
          }
        }

        // Procesar DEBILIDADES (si existen en 'debilidades' o 'aspectos_negativos' en BD)
        let debilidades = [];
        if (faseLunar && faseLunar.debilidades) {
          if (Array.isArray(faseLunar.debilidades)) {
            debilidades = faseLunar.debilidades;
          } else {
            let textoDebilidades = faseLunar.debilidades.toString().trim();
            textoDebilidades = textoDebilidades.replace(/\s*===>.*$/, '');
            let debilidadesText = textoDebilidades.split('","');
            for (let i = 0; i < debilidadesText.length; i++) {
              if (debilidadesText[i] !== "") {
                let r = debilidadesText[i].trim();
                if (r.startsWith('"')) r = r.substring(1);
                if (r.endsWith('"')) r = r.substring(0, r.length - 1);
                r = r.trim().replace(/===>.*$/, '').trim();
                if (r !== "") {
                  debilidades.push(r);
                }
              }
            }
          }
        }

        // Instanciar objeto Luna con el orden correcto del constructor:
        // (nombreNasa, nombreEsp, inicio, fin, habilidades, debilidades, recomendaciones)
        // Nota: Pasamos el array procesado 'habilidades' (que viene de recomendaciones BD) al param 'habilidades'
        // para que se muestre en el v-for de la UI.
        this.luna = new Luna(
          faseLunar ? faseLunar.nombreNasa : "N/A",
          faseLunar ? faseLunar.nombreEsp : "N/A",
          faseLunar ? faseLunar.inicio : "N/A",
          faseLunar ? faseLunar.fin : "N/A",
          habilidades,    // 5to param: habilidades (Array procesado de recomendaciones BD)
          debilidades,    // 6to param: debilidades (Array procesado)
          "Ver arriba"    // 7mo param: recomendaciones (Ya usado en habilidades)
        );

        //listar información del sol
        let ep = this.sol.obtenerEpocaSolarAsignada(
          this.infoNasaSol,
          this.beneficiario.fechaNacimiento
        );

        let habilidadesSol = [];
        if (ep && ep.habilidades) {
          let habilidadesText = ep.habilidades.split('",');
          for (let i = 0; i < habilidadesText.length; i++) {
            if (habilidadesText[i] !== "") {
              let r = habilidadesText[i].replace('"', "");
              habilidadesSol.push(r);
            }
          }
        }

        let debilidadesSol = [];
        if (ep && ep.debilidades) {
          let debilidadesSolText = ep.debilidades.split('",');
          for (let i = 0; i < debilidadesSolText.length; i++) {
            if (debilidadesSolText[i] !== "") {
              let r = debilidadesSolText[i].replace('"', "");
              debilidadesSol.push(r);
            }
          }
        }

        this.sol = new Sol(
          ep ? ep.nombreNasa : "N/A",
          ep ? ep.nombreEsp : "N/A",
          ep ? ep.fecha : "N/A",
          ep ? ep.fechaInicio : "N/A",
          ep ? ep.fechaFin : "N/A",
          ep ? ep.narracion : "N/A",
          habilidadesSol,
          debilidadesSol
        );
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
    async obtenerTipoServicioudsAPI() {
      if (this.isOnline) {
        try {
          let { data } = await this.obtenerDatosTipoServicioudsBD();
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
          data.splice(2,1)
          this.tipoDocumento = data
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

    async onSubmit() {
      /*this.$refs.formulario.validate();

       if (this.$refs.name.hasError || this.$refs.country.hasError) {
        this.formHasError = true;
      } else {
        this.$q.notify({
          icon: "done",
          color: "positive",
          message: "Submitted"
        });
      } */

      if (this.isOnline) {

        console.log(this.tipoCuidador)
        console.log(this.datoAlimentacion)
        console.log(this.nutricionMedidas)
        console.log(this.controlSalud)
        console.log(this.discapacidad)
        this.$emit('dataTipoCuidador', this.tipoCuidador);
        this.$emit('dataDatoAlimentacion', this.datoAlimentacion);
        this.$emit('dataNutricionMedidas', this.nutricionMedidas);
        this.$emit('dataControlSalud', this.controlSalud);

        if (this.discapacidad.cuentaConDiagnosticoMed === 1) {
          this.$emit('dataDiscapacidad', this.discapacidad);
        }
        this.$emit('dataSemilla', this.beneficiario);
        this.$emit('dataStep', 2);

      }


      //this.dialogPorDefecto();
    },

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
    agregarTextoNoAplica() {
      let campo = this.beneficiario.familiaResguardo;
      if (campo === "") {
        this.beneficiario.familiaResguardo = "No aplica";
      } else if (campo === "No aplica") {
        this.beneficiario.familiaResguardo = "";
      }
      console.log(campo);
    },
    eventoNuipNoAplica() {
      if (this.beneficiario.tipo_documento_id !== 3) {
        this.noAplica.nuip = true;
      } else {
        this.noAplica.nuip = false;
      }
    },
    eventoGrupoEtnicoNoAplica() {
      if (this.beneficiario.grupo_etnico_id !== 1) {
        this.beneficiario.familiaResguardo = null
        this.beneficiario.pueblo_indigena_id = null
        this.beneficiario.hablaIdiomaPropio = null
        this.beneficiario.nivelDominioLengua = null
      }
    },
    eventoSgsssNoAplica() {
      if (this.controlSalud.afiliadoSGSSS === 1) {
        this.controlSalud.obsvSinAfiliacion = null
      }
      if (this.controlSalud.afiliadoSGSSS === 2) {
        this.controlSalud.nombreEPSAfiliado = null
      }
    },
    eventoCarneVacunacionNoAplica() {
      if (this.controlSalud.carneVacActualizado === 1) {
        this.controlSalud.obsvNocarneVacActualizado = null;
      }
    },
    eventoAlergicoMedicamenteNoAplica() {
      if (this.controlSalud.alergicoAlgunMedicamento === 2) {
        this.controlSalud.alergicoAlgunMedicamentoCual = null
      }
    },
    eventoDietaEspecialNoAplica() {
      if (this.nutricionMedidas.dietaEspecial === 2) {
        this.nutricionMedidas.dietaEspecialCual = null;
      }
    },
    eventoControlesSaludOralNoAplica() {
      if (this.controlSalud.asisteControlSaludOral === 2) {
        this.noAplica.asisteControlSaludOral = false;
      } else {
        this.noAplica.asisteControlSaludOral = true;
      }
    },
    eventoValoracionOftamologicaNoAplica() {
      if (this.controlSalud.valoracionOftamologica === 2) {
        this.noAplica.valoracionOftamologica = false;
      } else {
        this.noAplica.valoracionOftamologica = true;
      }
    },
    eventoAtencionCompOtraEntidad() {
      if (this.discapacidad.atencionComplementaria === 2) {
        this.discapacidad.cualAtencion = null
        this.discapacidad.horario = null
        this.discapacidad.entidad = null
        this.discapacidad.frecuencia = null
      }
    },
    eventoEncargadoRealizaOtraActividad() {
      if (this.discapacidad.actividadEncargado === 2) {
        this.discapacidad.cualActividad = null
      }
    },
    eventoalimentadoUnicamenteLMNoAplica() {
      if (this.datoAlimentacion.lecheMaternaUnicamente === 1) {
        this.datoAlimentacion.alimentosPredominan = null
      }
    },
    eventoGeneroBeneficiario() {
      if (this.beneficiario.genero === "m") {
        this.generoBeneficiario.min = this.generoBeneficiario.m.min;
        this.generoBeneficiario.may = this.generoBeneficiario.m.may;
      } else {
        this.generoBeneficiario.min = this.generoBeneficiario.f.min;
        this.generoBeneficiario.may = this.generoBeneficiario.f.may;
      }
    },
    eventoCuentaConDiagnosticoMedico(){
      if(this.discapacidad.cuentaConDiagnosticoMed === 2){
        this.discapacidad.tipoDiscapacidad = null
        this.discapacidad.diagnosticoDiscapacidad = null
        this.discapacidad.gradoEjecDepFuncional = null
        this.discapacidad.apoyoRequerido = null
        this.discapacidad.atencionComplementaria = null

        //Oculto por atención complementaria
        this.discapacidad.cualAtencion = null
        this.discapacidad.horario = null
        this.discapacidad.entidad = null
        this.discapacidad.frecuencia = null
        //Fin Oculto por atención complementaria

        this.discapacidad.actividadEncargado = null
        this.discapacidad.cualActividad = null
        this.discapacidad.entidadDiagnostico = null
      }
    },
    async buscarBeneficiario() {
      const validDocument = new RegExp('^[0-9]+$').test(this.beneficiario.numeroDocumento);
      if(validDocument){


        this.busqueda.buscandoBeneficiario = true;
        this.busqueda.estadoMensaje = true;
        this.busqueda.mensajeBuesqueda = "Buscando duplicidad...";
        try {
          console.log(this.beneficiario.numeroDocumento)
          let { data } = await this.buscarBeneficiarioBD({
            numeroDocumento: this.beneficiario.numeroDocumento,
          });

          console.log("BUSCAR",data)

          if (data.status === 200) {
            this.busqueda.color = "teal";
            this.busqueda.buscandoBeneficiario = false;
            this.busqueda.mensajeBuesqueda = data.msg;

            this.$q.notify({
              icon: "done",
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
      }else{
        this.$q.notify({
          icon: "error",
          color: "negative",
          message: "Digita un número de identificación válido.",
          position: "top-right"
        });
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
    }
  },
};
</script>
