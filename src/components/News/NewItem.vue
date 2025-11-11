<template>
 <div>

       <q-item clickable v-ripple>
        <q-item-section avatar>
           <q-avatar>
            <img :src="singleNew.image"/>
           </q-avatar>
        </q-item-section>
        <q-item-section @click.native="$emit('onForward')">
          {{title}}
        </q-item-section>

      </q-item>

  </div>
</template>

<script>
export default {
  name: 'NewItemComponent',
  props: {
    singleNew: {
      required: true,
      type: Object
    }
  },
  computed: {
    title () {
      return `${this.singleNew.title.substr(0,32)}...`  
    }
  }
}
</script>

<style>
</style>
