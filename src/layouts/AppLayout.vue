<template>
    <q-layout view="hHh Lpr lff">
      <q-header elevated class="bg-primary text-white" v-if="isLogged">
        <q-toolbar>
          <q-btn
            dense
            flat
            round
            icon="menu"
            @click="drawer = !drawer"
            v-if="isLogged"
          />

          <q-toolbar-title>
            <q-avatar square>
              <img src="@/statics/app-logo.png" width="100"/>
            </q-avatar>
            Semillas de vida
          </q-toolbar-title>

          <q-btn
            dense
            flat
            round
            icon="person"
            @click="toggleRightDrawer"
            v-if="isLogged"
          />
          <q-btn stretch flat to="/login" v-else>Iniciar sesión</q-btn>
        </q-toolbar>
        <working-offline/>
      </q-header>

      <q-drawer
        v-if="isLogged"
        v-model="drawer"
        show-if-above
        :mini="!drawer || miniState"
        @click.capture="drawerClick"
        :width="200"
        :breakpoint="500"
        bordered
        content-class="bg-grey-3"
      >
        <q-scroll-area class="fit">
          <q-list padding>
            <q-item clickable v-ripple to="/familia" active>
              <q-item-section avatar>
                <q-icon name="family_restroom" />
              </q-item-section>

              <q-item-section>
                Familia
              </q-item-section>
            </q-item>
            <q-item clickable v-ripple to="/tabs-semilla" active>
              <q-item-section avatar>
                <q-icon name="child_friendly" />
              </q-item-section>

              <q-item-section>
                Semilla
              </q-item-section>
            </q-item>

<!--             <q-item clickable v-ripple to="/beneficiario/datos-culturales" active>
              <q-item-section avatar>
                <q-icon name="escalator_warning" />
              </q-item-section>

              <q-item-section>
                Datos culturales
              </q-item-section>
            </q-item> -->

            <q-item clickable v-ripple to="/madre-gestante" active>
              <q-item-section avatar>
                <q-icon name="pregnant_woman" />
              </q-item-section>

              <q-item-section>
                 Mujer dadora de vida
              </q-item-section>
            </q-item>

          </q-list>
        </q-scroll-area>
        <div
          class="q-mini-drawer-hide absolute"
          style="top: 15px; right: -17px"
        >
          <q-btn
            dense
            round
            unelevated
            color="accent"
            icon="chevron_left"
            @click="miniState = true"
          />
        </div>
        <!--
        <q-list>
          <q-item-label header>hola</q-item-label>

          <q-item @click.native="$router.push('/news')">
            <q-item-section avatar top>
              <q-icon color="primary" name="burst_mode" />
            </q-item-section>
            <q-item-section>{{ $t("news") }}</q-item-section>
            <q-item-section side>
              <q-icon name="subdirectory_arrow_right" color="dark" />
            </q-item-section>
          </q-item>

          <q-item @click.native="logout">
            <q-item-section avatar top>
              <q-icon color="primary" name="account_circle" />
            </q-item-section>
            <q-item-section>{{ $t("logout") }}</q-item-section>
            <q-item-section side>
              <q-icon name="subdirectory_arrow_right" color="dark" />
            </q-item-section>
          </q-item>
        </q-list> -->
      </q-drawer>
      <q-drawer
        v-if="isLogged"
        v-model="rightDrawerOpen"
        side="right"
        overlay
        elevated
        :width="200"
        :breakpoint="400"
      >
        <q-scroll-area
          style="
          height: calc(100% - 150px);
          margin-top: 150px;
          border-right: 1px solid #ddd;
        "
        >
          <q-list padding>
            <q-item clickable v-ripple>
              <q-item-section avatar>
                <q-icon name="person" />
              </q-item-section>

              <q-item-section> Mi perfíl </q-item-section>
            </q-item>

            <q-item active clickable v-ripple @click="logout">
              <q-item-section avatar>
                <q-icon name="logout" />
              </q-item-section>

              <q-item-section> Cerrar sesión </q-item-section>
            </q-item>
          </q-list>
        </q-scroll-area>

        <q-img
          class="absolute-top"
          src="@/statics/fondoUsuario.png"
          style="height: 150px"
        >
          <div class="absolute-bottom bg-transparent">
            <q-avatar size="56px" class="q-mb-sm">
              <img src="@/statics/boy-avatar.png" />
            </q-avatar>
            <div class="text-weight-bold">{{user.email}}</div>
            <div>{{user.name}}</div>

          </div>
        </q-img>
      </q-drawer>

      <q-page-container>
        <router-view />
      </q-page-container>

 <!--      <q-footer>
        <q-tabs v-if="!isLogged">
          <q-route-tab icon="home" to="/" name="home" />
          <q-route-tab
            icon="account_box"
            to="/register"
            name="register"
            v-if="isOnline"
          />
          <q-route-tab icon="input" to="/login" name="login" />
        </q-tabs>

        tabs para usuario autenticado
        <q-tabs v-else>
          <q-route-tab icon="home" to="/" name="home" />
          <q-route-tab icon="video_library" to="/video" name="video" />
          <q-route-tab icon="burst_mode" to="/news" name="News" />
        </q-tabs>
      </q-footer> -->
    </q-layout>
    <!--
  <q-layout view="lHh Lpr lFf" v-else>
   <no-mobile-device/>
  </q-layout> -->
</template>

<script>
import { openURL } from "quasar";
import { mapState, mapMutations } from "vuex";
import WorkingOffline from "@/components/WorkingOffline";
//import NoMobileDevice from "@/components/NoMobileDevice";
export default {
  name: "MyLayout",
  components: {
    WorkingOffline
    //NoMobileDevice
  },
  data() {
    return {
      drawer: false,
      miniState: false,
      rightDrawerOpen: false,
      leftDrawerOpen: false,
      isMobile: this.$q.platform.is.mobile
    };
  },
  mounted() {

    setTimeout(() => {
      this.$i18n.locale = this.language;
    }, 200);
    window.ononline = (event) => {
      console.log("internet");
      this.setIsOnline(true);
      alert("internet")
    }
    window.onoffline = (event) => {
      this.setIsOnline(false);
      console.log("offline");
      alert("offline")
    }
  },
  watch: {
    language(val) {
      this.$i18n.locale = val;
    }
  },
  computed: {
    ...mapState("app", ["languages", "language", "version", "isOnline"]),
    ...mapState("auth", ["isLogged", "user"])
  },
  methods: {
    ...mapMutations("app", ["setLanguage", "setIsOnline"]),
    ...mapMutations("auth", ["setIsLogged"]),
    openURL,
    toggleRightDrawer() {
      this.rightDrawerOpen = !this.rightDrawerOpen;
    },
    drawerClick(e) {
      // if in "mini" state and user
      // click on drawer, we switch it to "normal" mode
      if (this.miniState) {
        this.miniState = false;

        // notice we have registered an event with capture flag;
        // we need to stop further propagation as this click is
        // intended for switching drawer to "normal" mode only
        e.stopPropagation();
      }
    },
    logout() {
      this.$q.loading.show();
      setTimeout(() => {
        this.setIsLogged(false);
        localStorage.removeItem('token')
        this.$router.push("/login");
        this.$q.loading.hide();
      }, 1000);
    }
  }
};
</script>

<style></style>
