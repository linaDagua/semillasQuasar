<template>
  <div>
    <img src="~assets/wave.png" class="wave" alt="login-wave">
    <div class="row" style="height: 90vh">
      <div class="col-0 col-md-6 flex justify-center content-center">
        <img src="@/statics/familia.png" class="responsive" alt="login-image" width="80%">
      </div>
      <div v-bind:class="{'justify-center': $q.screen.md || $q.screen.sm ||$q.screen.xs}"
           class="col-12 col-md-6 flex content-center">
        <q-card v-bind:style="$q.screen.lt.sm ? {'width': '80%'} : {'width': '50%'}">
          <q-card-section>
            <q-avatar size="103px" class="absolute-center shadow-2">
              <img src="@/statics/ben.png" alt="avatar">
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
            <register-form @onRegister="registerApi"/>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script>
import RegisterForm from '@/components/RegisterForm'
import { mapActions, mapMutations, mapState } from 'vuex'
import {loginIntoApp} from "../store/Auth/actions";
import { Quasar  } from 'quasar'
let $q
export default {
  name: 'LoginPage',
  //este es el momento en el que entra
  mounted () {
    if(!this.isOnline) {
      this.$router.push('/login')
    }
  },
  //este es el momento en el que cambia
  watch: {
    isOnline(val) {
      if(!val) {
        this.$router.push('/login')
      }
    }
  },
  components: {
    RegisterForm
  },
  computed: {
    ...mapState('app', ['isOnline']),
    ...mapState('auth', ['user']),
  },
  methods: {
    ...mapActions('auth', ['registerIntoApp']),
    ...mapMutations('auth', ['setUser', 'setIsLogged']),
    registerApi(user) {
      this.$q.loading.show()
      setTimeout(async () => {
        try{
          const {data} = await this.registerIntoApp(user)
          this.setUser(data.user)
          this.setIsLogged(true)
          this.$q.notify({
            type: 'positive',
            message: "Cuenta creada correctamente",
            position: 'top'
          })
          this.$router.push('/')
        }catch (e) {

          if(e.response.data.errors.email) {
            console.log("email tomado")

          }
          this.$q.notify({
            color: 'negative',
            icon: 'warning',
            message: "",
            position: 'top'
          })
        }finally {
          this.$q.loading.hide()
        }
      },1000)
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
