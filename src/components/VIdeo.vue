<template>
  <div>
    <q-input color="teal"
             filled v-model="register.displayName"
             :label="$t('display_name')"
             @blur="$v.register.displayName.$touch"
             @keyup.enter="submit"
             :error="$v.register.displayName.$error">
      <template v-slot:prepend>
        <q-icon name="perm_identity" />
      </template>
    </q-input>
    <q-input color="teal"
             filled v-model="register.email"
             :label="$t('email')"
             @blur="$v.register.email.$touch"
             @keyup.enter="submit"
             :error="$v.register.email.$error">
      <template v-slot:prepend>
        <q-icon name="perm_identity" />
      </template>
    </q-input>

    <q-input color="teal"
             type="password"
             filled
             v-model="register.password"
             :label="$t('password')"
             @blur="$v.register.password.$touch"
             @keyup.enter="submit"
             :error="$v.register.password.$error">
      <template v-slot:prepend>
        <q-icon name="enhanced_encryption" />
      </template>
    </q-input>

    <q-btn color="secondary"
           icon-right="send"
           :label="$t('register_button')"
           @click.native="submit"
           class="full-width q-mt-md"
           :disabled="$v.register.$invalid"/>


  </div>
</template>

<script>
  import {required, email, minLength} from 'vuelidate/lib/validators'

  export default {
    name: 'RegisterFormComponent',
    data () {
      return {
        register: {
          displayName: '',
          email: '',
          password: ''
        }
      }
    },
    validations: {
      register: {
        displayName: {required, minLength: minLength(2)},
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
          this.$emit('onRegister', this.register)
        }
      }
    }
  }
</script>
