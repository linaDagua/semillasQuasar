<template>
  <div>
<!--  <img src="~assets/wave.svg" class="wave" alt="login-wave">-->
  <div class="row" style="height: 90vh">
    <div class="col-0 col-md-6 flex justify-center content-center">
      <img src="@/statics/familia.png" class="responsive" alt="login-image" width="80%">
    </div>
    <div v-bind:class="{'justify-center': $q.screen.md || $q.screen.sm ||$q.screen.xs}"
         class="col-12 col-md-6 flex content-center">
      <q-card v-bind:style="$q.screen.lt.sm ? {'width': '80%'} : {'width': '50%'}">
        <q-card-section>
          <q-avatar size="103px" class="absolute-center shadow-2">
            <img src="@/statics/app-logo.png" alt="avatar">
          </q-avatar>
        </q-card-section>
        <q-card-section>
          <div class="q-pt-lg">
            <div class="col text-h6 ellipsis flex justify-center">
              <h2 class="text-h4 q-my-none text-weight-regular">Semillas de vida</h2>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <login-form @onLogin="loginApi"/>
        </q-card-section>
      </q-card>
    </div>
  </div>
  </div>
</template>

<script>
import LoginForm from '@/components/LoginForm'
import { mapActions, mapMutations, mapState } from 'vuex'
import {loginIntoApp} from "../store/Auth/actions";
import { Quasar  } from 'quasar'
let $q
export default {
  name: 'LoginPage',
  components: {
    LoginForm
  },
  computed: {
    ...mapState('app', ['isOnline']),
    ...mapState('auth', ['user','token']),
  },
  methods: {
    ...mapActions('auth', ['loginIntoApp']),

    ...mapMutations('auth', ['setUser', 'setToken','setIsLogged']),
    ...mapActions('news', ['allNews']),
    ...mapMutations('news', ['setOfflineNews']),
    async loginApi (user) {
      this.$q.loading.show()
      if (this.isOnline) {
        setTimeout(async () => {
          try {
            let {data} = await this.loginIntoApp(user)
            console.log(data)
            this.setUser(data.user)
            localStorage.setItem('token',data.token)
            this.setIsLogged(true)
            //const news = await this.allNews()
            const news = []
            this.setOfflineNews([])
            this.$q.notify({
              type: 'positive',
              message: "Autorizado",
              position: 'top'
            })
            this.$router.push('/tabs-semilla')
          } catch (e) {
            this.$q.notify({
              type: 'negative',
              message: "Correo o contraseña incorrectos",
              position: 'top'
            })
          } finally {
            this.$q.loading.hide()
          }
        }, 2000)
      } else {
        setTimeout(() => {
          if (this.user) {
            if (user.email === this.user.email && btoa(user.password) === this.user.encode) {
              this.setIsLogged(true)
              this.$q.notify({
                type: 'positive',
                message: this.$t('login_offline_success'),
                position: 'top'
              })
              this.$router.push('/tabs-semilla')
            } else {
              this.$q.notify({
                type: 'negative',
                message: this.$t('login_error'),
                position: 'top'
              })
            }
          } else {
            this.$q.notify({
              type: 'negative',
              message: 'Debes haber iniciado sesión la primera vez para acceder offline',
              position: 'top'
            })
          }

          this.$q.loading.hide()
        }, 1500)
      }
    }
  }
}
</script>


<style scoped>
.wave {
  position: fixed;
  height: 100%;
  left: 0;
  bottom: 0;
  z-index: -1;
}
</style>
