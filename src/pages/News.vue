<template>
  <q-page>
    <q-infinite-scroll @load="loadMore" ref="infiniteScroll">
      <q-list bordered v-if="arrayNews.length">
        <q-item-label header>{{$t('news')}}</q-item-label>
        <new-item
          :single-new="singleNew"
          v-for="singleNew in arrayNews"
          :key="singleNew.id"
          @onForward="goNewsDetail(singleNew)"
        />
      </q-list>

      <template v-slot:loading>
        <div class="row justify-center q-my-md">
          <q-spinner-dots color="primary" size="2em" />
        </div>
      </template>
    </q-infinite-scroll>
  </q-page>
</template>

<script>
import NewItem from "@/components/News/NewItem";
import { mapState, mapActions, mapMutations } from "vuex";

export default {
  name: "NewsPage",
  components: {
    NewItem
  },
  async mounted() {
    this.setStart(0);
    this.$q.loading.show();
    setTimeout(async () => {
      try {
        const { data } = await this.paginatedNews();
        this.setNews(data);
      } catch (e) {
        this.$q.notify({
          type: "negative",
          message: e.response.data.message,
          position: "bottom"
        });
      } finally {
        this.$q.loading.hide();
      }
    });
  },
  computed: {
    ...mapState("news", ["news", "start", "limit", "offlineNews"]),
    ...mapState("app", ["isOnline"]),
    arrayNews() {
      if (this.isOnline) {
        return this.news;
      }
      return this.offlineNews;
    }
  },
  methods: {
    ...mapActions("news", ["paginatedNews"]),
    ...mapMutations("news", [
      "setNews",
      "setSingleNew",
      "setStart",
      "setOfflineNews"
    ]),

    loadMore(index, done) {
      this.setStart(this.news.length);
      if (this.isOnline) {
        setTimeout(() => {
          this.paginatedNews().then(news => {
            this.setNews(news.data);
            if ( ! news.data.length) {
              done(true);
              this.$refs.infiniteScroll.stop() 
            } else {
              done()
            }
          });
        }, 3000);
      } else {
        setTimeout(() => {
          done(true);
          this.$refs.infiniteScroll.stop() 
        }, 1500);
      }
    },
    goNewsDetail (singleNew) {
      this.setSingleNew(singleNew)
      this.$router.push({name: 'news-detail', params: {id: singleNew.id}})
    }
  },
  watch: {
    isOnline(val) {
      if (val) {
        this.$refs.infiniteScroll.resume();
      }
    }
  }
};
</script>

