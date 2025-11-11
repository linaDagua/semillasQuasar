<template>
  <div v-if="!isOnline"
  class="q-pa-xs bg-red-9 text-white rounded-borders row flex-center" >
    <q-icon name="signal_wifi_off" class="offline-icon"></q-icon>
    {{$t('working_offline')}}

  </div>

</template>
<style>
.offline-icon.material-icons.q-icon.notranslate {
  margin-right: 5px;
}
</style>

<script>
  import {mapState} from 'vuex'
export default {
  name: 'WorkingOfflineComponent',
  computed: {
    ...mapState('app', ['isOnline'])
  }
}
</script>

<style>
</style>
