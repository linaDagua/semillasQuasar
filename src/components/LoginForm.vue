<template>
  <div>


    <q-card-section class="">
      <q-form class="col-12">
        <q-input
          color="primary"
          v-model="login.email"
          :label="$t('email')"
          @blur="$v.login.email.$touch"
          @keyup.enter="submit"
          :error="$v.login.email.$error"
        >
          <template v-slot:prepend>
            <q-icon name="perm_identity"/>
          </template>
        </q-input>

        <q-input
          color="primary"
          type="password"
          v-model="login.password"
          :label="$t('password')"
          @blur="$v.login.password.$touch"
          @keyup.enter="submit"
          :error="$v.login.password.$error"

        >
          <template v-slot:prepend>
            <q-icon name="enhanced_encryption"/>
          </template>
        </q-input>

        <q-btn
          rounded
          unelevated
          color="primary"
          :label="$t('login_button')"
          @click.native="submit"
          class="full-width q-mt-md"
          :disabled="$v.login.$invalid"

        />
      </q-form>

    </q-card-section>
  </div>


</template>

<script>
import {required, email, minLength} from "vuelidate/lib/validators";

export default {
  name: "LoginFormComponent",
  data() {
    return {
      login: {
        email: "megaesleyder@gmail.com",
        password: "12345678"
      }
    };
  },
  validations: {
    login: {
      email: {required, email},
      password: {required, minLength: minLength(6)}
    }
  },
  methods: {
    submit() {
      this.$v.login.$touch();
      if (this.$v.login.$error) {
        this.$q.notify({
          message: "Error validando el formulario",
          position: "top",
          type: "negative"
        });
      } else {
        this.$emit("onLogin", this.login);
      }
    }
  }
};
</script>
