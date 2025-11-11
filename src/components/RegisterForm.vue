<template>
  <div>

          <q-card-section class="">
            <q-form class="col-12">
          <q-input color="primary"
                   filled v-model="register.name"
                   :label="$t('display_name')"
                   @blur="$v.register.name.$touch"
                   @keyup.enter="submit"
                   :error="$v.register.name.$error">
            <template v-slot:prepend>
              <q-icon name="perm_identity" />
            </template>
          </q-input>
          <q-input color="primary"
                   v-model="register.email"
                   :label="$t('email')"
                   @blur="$v.register.email.$touch"
                   @keyup.enter="submit"
                   :error="$v.register.email.$error">
            <template v-slot:prepend>
              <q-icon name="email" />
            </template>
          </q-input>

          <q-input color="primary"
                   type="password"
                   v-model="register.password"
                   :label="$t('password')"
                   @blur="$v.register.password.$touch"
                   @keyup.enter="submit"
                   :error="$v.register.password.$error">
            <template v-slot:prepend>
              <q-icon name="enhanced_encryption" />
            </template>
          </q-input>



          <q-btn color="primary"
                 :label="$t('register_button')"
                 @click.native="submit"
                 class="full-width q-mt-md"
                 :disabled="$v.register.$invalid"/>
            </q-form>
          </q-card-section>
  </div>
</template>

<script>
  import {required, email, minLength} from 'vuelidate/lib/validators'

  export default {
    name: 'RegisterFormComponent',
    data () {
      return {
        register: {
          name: '',
          email: '',
          password: '',
          password_confirmation: ''
        },
        title: "Bienvenido",
        email: "esleyder234@gmail.com",
        username: "",
        password: "12345678",
        repassword: "",

        passwordFieldType: "password",
        btnLabel: "Iniciar sesión",
        visibility: false,
        visibilityIcon: "visibility",
      }
    },
    validations: {
      register: {
        name: {required, minLength: minLength(2)},
        email: {required, email},
        password: {required, minLength: minLength(6)}
      }
    },
    methods: {
      submit() {
        this.$v.register.$touch()
        if(this.$v.register.$error) {
          this.$q.notify({
            message: 'Error validando el formulario',
            position: 'top',
            type: 'negative'
          })
        }else{
          this.register.password_confirmation = this.register.password
          this.$emit('onRegister', this.register)
        }
      }
    },

  }
</script>
