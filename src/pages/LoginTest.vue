



<template>
  <q-page padding>
    <register-form @onRegister="registerApi"/>
  </q-page>
</template>

<script>
import RegisterForm from '@/components/RegisterForm'
import { mapActions, mapMutations, mapState } from 'vuex'
export default {
  name: 'RegisterPage',
  components: {
    RegisterForm
  },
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
  computed: {
    ...mapState('app', ['isOnline'])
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

<style>
</style>
