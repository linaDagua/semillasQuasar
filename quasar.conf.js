// Configuration for your app
// https://quasar.dev/quasar-cli/quasar-conf-js
const path = require('path')
module.exports = function (ctx) {
  return {
    // app boot file (/src/boot)
    // --> boot files are part of "main.js"
    boot: [
      'i18n',
      'axios',
      'vuelidate'
    ],

    css: [
      'app.styl'
    ],

    extras: [
      // 'ionicons-v4',
      // 'mdi-v3',
      'fontawesome-v5',
      // 'eva-icons',
      // 'themify',
      // 'roboto-font-latin-ext', // this or either 'roboto-font', NEVER both!

      'roboto-font', // optional, you are not bound to it
      'material-icons' // optional, you are not bound to it
    ],

    framework: {
      // iconSet: 'ionicons-v4',
      // lang: 'de', // Quasar language

      // all: true, // --- includes everything; for dev only!
config: {
        brand: {
          primary: "#37474f",
          //primary: "#263238",
          secondary: "#37474f",
          accent: "#8bc34a",
          primary_dark: "#102027",
          dark: "#102027",

          positive: "#21BA45",
          negative: "#C10015",
          info: "#31CCEC",
          warning: "#F2C037",
        },
      },
      components: [
        'QAvatar',
        'QBanner',
        'QBadge',
        'QExpansionItem',
        'QLayout',
        'QFooter',
        'QHeader',
        'QDrawer',
        'QDialog',
        'QOptionGroup',
        'QCheckbox',
        'QPageContainer',
        'QPage',
        'QPopupProxy',
        'QToolbar',
        'QToolbarTitle',
        'QSeparator',
        'QSpinnerDots',
        'QTime',
        'QBtn',
        'QIcon',
        'QImg',
        'QCard',
        'QCardSection',
        'QCardActions',
        'QChip',
        'QList',
        'QItem',
        'QItemSection',
        'QItemLabel',
        'QField',
        'QForm',
        'QInput',
        'QMenu',
        'QRadio',
        'QSelect',
        'QScrollArea',
        'QDate',
        'QStepper',
        'QStepperNavigation',
        'QStep',
        'QTabs',
        'QTable',
        'QTabPanels',
        'QTabPanel',
        'QToggle',
        'QTooltip',
        'QTab',
        'QRouteTab',
        'QSpinnerHourglass',
        'QFile',
        'QInfiniteScroll',
        'QFab',
        'QFabAction',
        'QPageSticky',
      ],

      directives: [
        'Ripple',
        'ClosePopup'
      ],

      // Quasar plugins
      plugins: [
        'Notify',
        'Dialog',
        'Loading'
      ]
    },

    supportIE: false,

    build: {
      env: {
        __ENV__: JSON.stringify('dev'),
        __VERSION__: 0.01
      },
      scopeHoisting: true,
      // vueRouterMode: 'history',
      // vueCompiler: true,
      // gzip: true,
      // analyze: true,
      // extractCSS: false,
      extendWebpack (cfg) {
        cfg.resolve.alias = {
          ...cfg.resolve.alias,
          '@': path.resolve(__dirname, './src')
        }
      }
    },

    devServer: {
      // https: true,
      // port: 8080,
      open: true // opens browser window automatically
    },

    // animations: 'all', // --- includes all animations
    animations: [],

    ssr: {
      pwa: false
    },

    pwa: {
      // workboxPluginMode: 'InjectManifest',
      // workboxOptions: {}, // only for NON InjectManifest
      manifest: {
        theme_color: "#7173a8",
        background_color: "#ffffff",
        display: "standalone",
        name: "Semillas de vida",
        short_name: "Semillas de vida",
        description: "Aplicación para el control de registro de los niños",
        icons: [
          {
            'src': 'statics/icons/icon-128x128.png',
            'sizes': '128x128',
            'type': 'image/png'
          },
          {
            'src': 'statics/icons/icon-192x192.png',
            'sizes': '192x192',
            'type': 'image/png'
          },
          {
            'src': 'statics/icons/icon-256x256.png',
            'sizes': '256x256',
            'type': 'image/png'
          },
          {
            'src': 'statics/icons/icon-384x384.png',
            'sizes': '384x384',
            'type': 'image/png'
          },
          {
            'src': 'statics/icons/icon-512x512.png',
            'sizes': '512x512',
            'type': 'image/png'
          }
        ]
      }
    },

    cordova: {
      // id: 'org.cordova.quasar.app',
      // noIosLegacyBuildFlag: true, // uncomment only if you know what you are doing
    },

    electron: {
      // bundler: 'builder', // or 'packager'

      extendWebpack (cfg) {
        // do something with Electron main process Webpack cfg
        // chainWebpack also available besides this extendWebpack
      },

      packager: {
        // https://github.com/electron-userland/electron-packager/blob/master/docs/api.md#options

        // OS X / Mac App Store
        // appBundleId: '',
        // appCategoryType: '',
        // osxSign: '',
        // protocol: 'myapp://path',

        // Windows only
        // win32metadata: { ... }
      },

      builder: {
        // https://www.electron.build/configuration/configuration

        // appId: 'pwa'
      }
    }
  }
}
