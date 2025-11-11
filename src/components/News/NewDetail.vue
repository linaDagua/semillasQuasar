<template>
  <q-page>
      <q-card class="my-card">

      <q-card-section>
        {{singleNew.description}}
      </q-card-section>
       
    </q-card>
  </q-page>
</template>

<script>
export default {
  name: 'NewsDetailComponent',
  props: {
    singleNew: {
      type: Object,
      required: true
    }
  },
  data() {
    return {

    }
  }
}
</script>

<style>
</style>
