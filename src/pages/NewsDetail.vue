<template>
  <q-page padding>
    <new-detail :single-new="$store.state.news.singleNew"/>
    <q-page-sticky position="bottom-right" :offset="[18, 18]">
      <q-btn fab icon="arrow_back" color="accent" @click.native="$router.back()"/>
    </q-page-sticky>
  </q-page>
</template>

<script>
import NewDetail from "@/components/News/NewDetail";

export default {
  name: "NewsDetailPage",
  components: {
    NewDetail
  },
  data() {
    return {};
  }
};
</script>
