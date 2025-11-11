<template>
  <q-page>
<!--     <div v-for="video in videoList" :key="video.id" class="q-pa-md">
      <q-btn
        color="secondary"
        class="block full-width"
        icon-right="play_arrow"
        :label="video.title"
        @click="openDialogVideo(video)"
      />
    </div> -->
    <div v-for="(item, index) in items" :key="item._id" class="col-md-3">
<!--      <div v-if="item" class="q-pa-md">
       <video controls width="300">
        <source type="video/mp4" :src="'data:video/mp4;base64,'+item._attachments.filename.data">
      </video>-->

      <q-btn
        color="secondary"
        class="block full-width"
        icon-right="play_arrow"
        :label="'video '+index"
        @click="openDialogVideo(item)"
      />
      </div>

    </div>

    <q-dialog v-model="dialogVideo">
        <q-card v-if="currentVideo">
          <q-card-section>
            <div class="text-h6">Introduction</div>
          </q-card-section>

          <q-card-section>
            <video controls width="100%" autoplay>
              <source
                type="video/mp4"
                :src="'data:video/mp4;base64,'+currentVideo._attachments.filename.data"
              >
            </video>
          </q-card-section>

          <q-card-actions align="right">
            <q-btn flat label="Cerrar" color="primary" v-close-popup/>
          </q-card-actions>
        </q-card>
      </q-dialog>


  </q-page>
</template>

<style>
</style>

<script>
import PouchDB from "pouchdb";

export default {
  name: "PageVideo",
  data() {
    return {
      dialogVideo: false,
      items: [],
      currentVideo: null,
      video: null,
      db: null,
      videoList: [
        {
          id: 1,
          title: "Live Recovery 1",
          src:
            "https://file-examples-com.github.io/uploads/2017/04/file_example_MP4_480_1_5MG.mp4"
        },
        {
          id: 2,
          title: "Live Recovery 2",
          src:
            "https://file-examples-com.github.io/uploads/2017/04/file_example_MP4_640_3MG.mp4"
        }
      ]
    };
  },
  created() {
    this.db = new PouchDB("videos");
    this.view();
  },
  mounted() {},
  methods: {
    openDialogVideo(video) {
      this.dialogVideo = true;
      this.currentVideo = video;
    },

    view: function() {
      let vm = this;
      this.db
        .allDocs({
          include_docs: true,
          attachments: true
        })
        .then(function(response) {
          if (response.rows.length === 0) {
            vm.upload();
          }
          console.log("loading videos");
          console.log(response.rows.length);
          for (var i = 0; i < response.rows.length; i++) {
            vm.items.push(response.rows[i].doc);
            console.log("items");
          }
          console.log(vm.items);
        })
        .catch(function(e) {
          console.log(e);
        });
    },
    upload: function() {
      for (var i = 0; i < this.videoList.length; i++) {
        fetch(this.videoList[i].src)
          .then(res => res.blob()) // Gets the response and returns it as a blob
          .then(blob => {
            // Here's where you get access to the blob
            // And you can use it for whatever you want
            // Like calling ref().put(blob)

            // Here, I use it to make an image appear on the page
            let file = URL.createObjectURL(blob);

            console.log(file);
            this.db
              .post({
                _attachments: {
                  filename: {
                    content_type: "video/mp4",
                    data: blob
                  }
                }
              })
              .then(function() {
                console.log("video subido correctamente");
              })
              .catch(function(e) {
                console.log(e);
              });
          });

        //upload videos
      } //END FOR VIDEOLIST
    }
  }
};
</script>
