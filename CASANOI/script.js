TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "cardboardMenu": {
   "fontFamily": "Arial",
   "selectedFontColor": "#FFFFFF",
   "label": "Media",
   "backgroundColor": "#404040",
   "fontColor": "#FFFFFF",
   "rollOverOpacity": 0.8,
   "id": "Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
   "opacity": 0.4,
   "class": "Menu",
   "rollOverFontColor": "#FFFFFF",
   "selectedBackgroundColor": "#202020",
   "children": [
    {
     "label": "0.  360  PARQUEADERO  - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 0)",
     "class": "MenuItem"
    },
    {
     "label": "1. 360 ACCESO",
     "click": "this.mainPlayList.set('selectedIndex', 1)",
     "class": "MenuItem"
    },
    {
     "label": "2. 360 COMEDOR",
     "click": "this.mainPlayList.set('selectedIndex', 2)",
     "class": "MenuItem"
    },
    {
     "label": "3. 360 SALON",
     "click": "this.mainPlayList.set('selectedIndex', 3)",
     "class": "MenuItem"
    },
    {
     "label": "4. 360 TERRAZA",
     "click": "this.mainPlayList.set('selectedIndex', 4)",
     "class": "MenuItem"
    },
    {
     "label": "5. 360 HAB PPAL",
     "click": "this.mainPlayList.set('selectedIndex', 5)",
     "class": "MenuItem"
    },
    {
     "label": "6.  SALON TV - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 6)",
     "class": "MenuItem"
    },
    {
     "label": "7.  HAB 2 - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 7)",
     "class": "MenuItem"
    },
    {
     "label": "8.  baño HAB 2 - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 8)",
     "class": "MenuItem"
    },
    {
     "label": "9.  HAB 3 - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 9)",
     "class": "MenuItem"
    },
    {
     "label": "10.  baño HAB 3 - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 10)",
     "class": "MenuItem"
    },
    {
     "label": "10.  cocina - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 11)",
     "class": "MenuItem"
    },
    {
     "label": "11.  baño PPAL - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 12)",
     "class": "MenuItem"
    },
    {
     "label": "12.  360  MESANINNE - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 13)",
     "class": "MenuItem"
    },
    {
     "label": "13.  HALL HABITACIONES - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 14)",
     "class": "MenuItem"
    },
    {
     "label": "14.  baño SOCIAL - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 15)",
     "class": "MenuItem"
    },
    {
     "label": "15.  360  PISCINA  - CASA NOI",
     "click": "this.mainPlayList.set('selectedIndex', 16)",
     "class": "MenuItem"
    }
   ],
   "rollOverBackgroundColor": "#000000"
  },
  "id": "panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_428338E5_4F96_F66A_4196_33301F043733",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413, this.camera_B60FB709_BDC4_9E9B_41D4_BB834CD1CB46); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -95.05,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_40FA43D5_4FBA_7AAA_41B8_BE72F0140B24",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8, this.camera_B61576F6_BDC4_9F89_41DC_9E5A14895656); this.mainPlayList.set('selectedIndex', 16)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.59,
        "yaw": 5.18,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.95
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_t.jpg",
  "label": "0.  360  PARQUEADERO  - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "gyroscopeEnabled": true,
  "touchControlMode": "drag_acceleration",
  "mouseControlMode": "drag_rotation",
  "id": "MainViewerPanoramaPlayer",
  "displayPlaybackBar": true,
  "class": "PanoramaPlayer",
  "preloadEnabled": false,
  "gyroscopeVerticalDraggingEnabled": false,
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "paddingRight": 0,
   "height": "76.75%",
   "mode": "push",
   "width": "17.15%",
   "maxHeight": 70,
   "paddingBottom": 0,
   "paddingLeft": 0,
   "verticalAlign": "middle",
   "class": "IconButton",
   "transparencyActive": false,
   "maxWidth": 70,
   "shadow": false,
   "propagateClick": false,
   "cursor": "hand",
   "minWidth": 1,
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "data": {
    "name": "IconButton8475"
   },
   "horizontalAlign": "center",
   "minHeight": 1,
   "borderSize": 0,
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "paddingTop": 0
  },
  "viewerArea": "this.MainViewer"
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -87.98,
   "class": "PanoramaCameraPosition",
   "pitch": 5.58
  },
  "id": "panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_42B54EB9_4F99_AADA_4197_0F4972F4BD32",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C, this.camera_B16D88A5_BDC4_938B_41D3_7571E4341036); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -0.34,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_42B4BEB9_4F99_AADA_41C3_5F65D7893923",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0, this.camera_B11BB8C7_BDC4_9397_41B5_371D6636B4C4); this.mainPlayList.set('selectedIndex', 0)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 96.63,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.45
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_t.jpg",
  "label": "1. 360 ACCESO",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41F4718F_519E_D6B6_41BD_9E895F822379",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E, this.camera_B1B69806_BDC4_9289_41DC_D196A39EB058); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 38.34,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_0_HS_5_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41F4418F_519E_D6B6_41B3_9FC0BE7332CB",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413, this.camera_B19C77A3_BDC4_9D8F_41D2_29D6A60BFB34); this.mainPlayList.set('selectedIndex', 1)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 179.78,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_0_HS_6_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41F4218F_519E_D6B6_4185_5D28D5D1590E",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D, this.camera_B18A47BB_BDC4_9DFF_41DE_BCA87CB80D0D); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 19.25,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41F4018F_519E_D6B6_41A7_24C1B29C3A80",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59, this.camera_B153784A_BDC4_9299_41D6_932C15B0FE7D); this.mainPlayList.set('selectedIndex', 11)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 76.78,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_0_HS_9_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41F4118F_519E_D6B6_41B6_5D4C00FD3E66",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9, this.camera_B1A4A820_BDC4_9289_41B4_8252A1A9D0D0); this.mainPlayList.set('selectedIndex', 14)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -75.96,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_0_HS_10_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41F4E18F_519E_D6B6_41CD_B5A933A30EBF",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B, this.camera_B1B8C7E8_BDC4_9D99_41D6_4966E55F5D4A); this.mainPlayList.set('selectedIndex', 15)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 97.13,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_0_HS_11_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_t.jpg",
  "label": "2. 360 COMEDOR",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0.69,
   "class": "PanoramaCameraPosition",
   "pitch": -0.48
  },
  "id": "panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B768BDE8_BCBF_23DE_41B7_B13955311BD4",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C, this.camera_B626A740_BDC4_9E89_41CB_95E266751595); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 8.01,
        "yaw": -129.77,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 193,
           "width": 143,
           "url": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B7684DE8_BCBF_23DE_41CF_E6F0E4B7261C",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D, this.camera_B1F1D776_BDC4_9E89_41B9_00E5CD40C526); this.mainPlayList.set('selectedIndex', 4)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -105.35,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_0_HS_8_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B7685DE8_BCBF_23DE_41E0_65FADEB73C60",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1, this.camera_B1D4A752_BDC4_9E89_41E1_D6D7366FA929); this.mainPlayList.set('selectedIndex', 13)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 6.95,
        "yaw": 170.99,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_0_HS_14_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 23.93
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B7686DE9_BCBF_23DE_41B1_EE3BBC5D02D2",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8, this.camera_B1C36764_BDC4_9E89_41D0_369D17170D25); this.mainPlayList.set('selectedIndex', 16)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 43.12,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_0_HS_15_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_t.jpg",
  "label": "3. 360 SALON",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0.23,
   "class": "PanoramaCameraPosition",
   "pitch": -7.55
  },
  "id": "panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_40264FCC_4F9A_6ABA_41AE_710F8D5CA6F7",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E, this.camera_B66FD6D0_BDC4_9F89_41DE_3899BB8738BE); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 88.34,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.07
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_40266FCC_4F9A_6ABA_419F_1FBD24B6A7DF",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C, this.camera_B61A36E3_BDC4_9F8F_41D5_428DE663BD00); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 179.78,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_0_HS_10_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.31
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_t.jpg",
  "label": "4. 360 TERRAZA",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41FA6008_4F9A_D5BA_41C2_5B231E4B5BEC",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9, this.camera_B6BC8627_BDC4_9E97_41CC_63780E65D066); this.mainPlayList.set('selectedIndex', 14)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 149.89,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41FA7008_4F9A_D5BA_41B4_E3A191E0CBDD",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2, this.camera_B6B0D63A_BDC4_9EF9_41E3_3F9434E56593); this.mainPlayList.set('selectedIndex', 12)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 165.21,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_t.jpg",
  "label": "5. 360 HAB PPAL",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -97.5,
   "class": "PanoramaCameraPosition",
   "pitch": -9.19
  },
  "id": "panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_40CBF56F_4F9A_7E76_41D0_13B6374C1C8D",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9, this.camera_B10A58E5_BDC4_938B_41C4_E3DF0C696EF5); this.mainPlayList.set('selectedIndex', 14)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 74.52,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80_t.jpg",
  "label": "6.  SALON TV - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -85.52,
   "class": "PanoramaCameraPosition",
   "pitch": -1.01
  },
  "id": "panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_B663F977_BDCB_F577_41E5_80E64480676C",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B663F977_BDCB_F577_41E5_80E64480676C_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B663E977_BDCB_F577_41D4_AB46AFAB2B97",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9, this.camera_B141C867_BDC4_9297_41D1_2D27003E0142); this.mainPlayList.set('selectedIndex', 14)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 69.5,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B663F977_BDCB_F577_41E5_80E64480676C_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B663D977_BDCB_F577_41C7_E9F52383BB8B",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B, this.camera_B17F8888_BDC4_9399_41D4_8F17A50CBBDA); this.mainPlayList.set('selectedIndex', 8)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 27.79,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B663F977_BDCB_F577_41E5_80E64480676C_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B663F977_BDCB_F577_41E5_80E64480676C_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B663F977_BDCB_F577_41E5_80E64480676C.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B663F977_BDCB_F577_41E5_80E64480676C_t.jpg",
  "label": "7.  HAB 2 - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_B663F977_BDCB_F577_41E5_80E64480676C_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B63B915D_BDCD_B2BB_41D8_EB2DA74F8AEB",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B663F977_BDCB_F577_41E5_80E64480676C, this.camera_B106D90D_BDC4_929B_41DE_C8B08080CCA9); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.58,
        "yaw": 116.22,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -4.21
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B_t.jpg",
  "label": "8.  ba\u00f1o HAB 2 - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_B60173A5_BDCC_958B_41E2_277BD70EF444",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B60143A5_BDCC_958B_41BA_0CF81B0AA06A",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9, this.camera_B63C671C_BDC4_9EB9_41C5_9A8C495BD561); this.mainPlayList.set('selectedIndex', 14)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 18.25,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B601A3A6_BDCC_9589_41DC_76E70AF9514E",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673, this.camera_B629372E_BDC4_9E99_415F_456D777A2601); this.mainPlayList.set('selectedIndex', 10)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -33.76,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B60173A5_BDCC_958B_41E2_277BD70EF444.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_t.jpg",
  "label": "9.  HAB 3 - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B66B0AF3_BDCC_B78F_41B2_62D317B7A21D",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B60173A5_BDCC_958B_41E2_277BD70EF444, this.camera_B1EE5789_BDC4_9D9B_41E0_1D0B2F65428C); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.57,
        "yaw": 116.47,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -4.96
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673_t.jpg",
  "label": "10.  ba\u00f1o HAB 3 - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_41420D1C_4F9E_EFDA_41CD_B71C6DD8470B",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C, this.camera_B0D08964_BDC4_9289_41DA_2940B9A21693); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -91.54,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59_t.jpg",
  "label": "10.  cocina - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 58.53,
   "class": "PanoramaCameraPosition",
   "pitch": 2.06
  },
  "id": "panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_B66FA28D_BDCB_B79B_41CF_C3734C9A2254",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3, this.camera_B122994D_BDC4_929B_41B2_5F9CFE7DECDE); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.58,
        "yaw": 65.22,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.96
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2_t.jpg",
  "label": "11.  ba\u00f1o PPAL - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_413AC083_4FAA_B6AE_4161_1BA621DF7754",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E, this.camera_B134992B_BDC4_929F_41E3_8D20F643301F); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.49,
        "yaw": -6.88,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -9.99
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1_t.jpg",
  "label": "12.  360  MESANINNE - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -179.92,
   "class": "PanoramaCameraPosition",
   "pitch": -1.29
  },
  "id": "panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_42D09C32_4FAA_ADEE_41C7_D4D6A7DFAB58",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3, this.camera_B642E699_BDC4_9FBB_41E5_78D1E52C2A89); this.mainPlayList.set('selectedIndex', 5)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -0.09,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.82
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_42D77C32_4FAA_ADEE_41D1_04D4E0057705",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80, this.camera_B65E1672_BDC4_9E89_41D1_6AADEFB6BA29); this.mainPlayList.set('selectedIndex', 6)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -91.29,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_42D75C32_4FAA_ADEE_41A1_F94711F5B03F",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B663F977_BDCB_F577_41E5_80E64480676C, this.camera_B67B76AB_BDC4_9F9F_41D8_7F00C71C6CC6); this.mainPlayList.set('selectedIndex', 7)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -171.93,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_0_HS_2_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_42D73C32_4FAA_ADEE_41CA_F087DDC70BD8",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B60173A5_BDCC_958B_41E2_277BD70EF444, this.camera_B67576BE_BDC4_9FF9_41E4_0BD4A1ADEBF3); this.mainPlayList.set('selectedIndex', 9)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -179.97,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_0_HS_3_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_42D70C32_4FAA_ADEE_41B5_23AE1F64933C",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C, this.camera_B6482685_BDC4_9F8B_41C0_2E2D3FFA73CF); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 102.15,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_0_HS_4_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_t.jpg",
  "label": "13.  HALL HABITACIONES - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_40D595AA_4FAA_5EFE_41CB_AF786980894F",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C, this.camera_B15465F6_BDC4_9D89_41E2_24D1A66F3029); this.mainPlayList.set('selectedIndex', 2)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -86.76,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B_t.jpg",
  "label": "14.  ba\u00f1o SOCIAL - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
  "id": "panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_t.jpg",
    "overlays": [
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_4171B2AE_519A_FAF7_41D3_E9ADF131C5CD",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E, this.camera_B6AA364D_BDC4_9E9B_41E6_321A493F99B1); this.mainPlayList.set('selectedIndex', 3)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": -153.34,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_0_HS_0_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.07
       }
      ]
     },
     {
      "rollOverDisplay": false,
      "enabledInCardboard": true,
      "maps": [],
      "id": "overlay_4171A2AF_519A_FAF6_41C7_C37914DF2D71",
      "class": "HotspotPanoramaOverlay",
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "areas": [
       {
        "mapColor": "image",
        "click": "this.startPanoramaWithCamera(this.panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0, this.camera_B6A42661_BDC4_9E8B_41D6_FE18F991F8A0); this.mainPlayList.set('selectedIndex', 0)",
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "items": [
       {
        "hfov": 7.6,
        "yaw": 108.43,
        "class": "HotspotPanoramaOverlayImage",
        "image": {
         "levels": [
          {
           "height": 134,
           "width": 135,
           "url": "media/panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_0_HS_1_0.png",
           "class": "ImageResourceLevel"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "width": 6434,
       "url": "media/panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_hq.jpeg",
       "class": "ImageResourceLevel"
      },
      {
       "height": 2001,
       "width": 4002,
       "url": "media/panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8.jpeg",
       "class": "ImageResourceLevel"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "thumbnailUrl": "media/panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_t.jpg",
  "label": "15.  360  PISCINA  - CASA NOI",
  "partial": false,
  "class": "Panorama",
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -41.72,
   "class": "PanoramaCameraPosition",
   "pitch": -4.79
  },
  "id": "panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_camera",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "id": "mainPlayList",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "media": "this.panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "media": "this.panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "media": "this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "media": "this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "media": "this.panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)",
    "media": "this.panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)",
    "media": "this.panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)",
    "media": "this.panorama_B663F977_BDCB_F577_41E5_80E64480676C",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B663F977_BDCB_F577_41E5_80E64480676C_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)",
    "media": "this.panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)",
    "media": "this.panorama_B60173A5_BDCC_958B_41E2_277BD70EF444",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)",
    "media": "this.panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)",
    "media": "this.panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)",
    "media": "this.panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)",
    "media": "this.panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)",
    "media": "this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)",
    "media": "this.panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_camera",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 0)",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "class": "PlayList",
  "items": [
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)",
    "media": "this.panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_428318E5_4F96_F66A_41C6_7ED83580A6D0_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)",
    "media": "this.panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_42B55EB9_4F99_AADA_41C2_5A05B2B9E413_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)",
    "media": "this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_41F4618F_519E_D6B6_41CD_1FC4600D6F4C_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)",
    "media": "this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B768ADE8_BCBF_23DE_419D_FB5BBD937C2E_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)",
    "media": "this.panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_40261FCC_4F9A_6ABA_41BB_40CD679BF70D_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)",
    "media": "this.panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_41FA5008_4F9A_D5BA_41CF_11148677C2E3_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)",
    "media": "this.panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_40CBC56F_4F9A_7E76_41C5_6872908F3D80_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)",
    "media": "this.panorama_B663F977_BDCB_F577_41E5_80E64480676C",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B663F977_BDCB_F577_41E5_80E64480676C_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)",
    "media": "this.panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B63BE15D_BDCD_B2BB_41E1_2E334A2F769B_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)",
    "media": "this.panorama_B60173A5_BDCC_958B_41E2_277BD70EF444",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B60173A5_BDCC_958B_41E2_277BD70EF444_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)",
    "media": "this.panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B66B1AF3_BDCC_B78F_41E4_7E8EEA6C9673_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)",
    "media": "this.panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_41427D1C_4F9E_EFDA_41AA_8648BB8BBA59_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 13)",
    "media": "this.panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_B66FB28D_BDCB_B79B_41DF_FAE704280CF2_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 13, 14)",
    "media": "this.panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_413AE083_4FAA_B6AE_41CB_2D5B6052F2D1_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 14, 15)",
    "media": "this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_42D0BC32_4FAA_ADEE_41CA_2CF509BDE7E9_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 15, 16)",
    "media": "this.panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_40D5B5AA_4FAA_5EFE_41D0_50510BF36B9B_camera",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 16, 0)",
    "media": "this.panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8",
    "class": "PanoramaPlayListItem",
    "camera": "this.panorama_417192AE_519A_FAF6_41A1_DF6A6D13DCA8_camera",
    "player": "this.MainViewerPanoramaPlayer"
   }
  ]
 },
 "this.Menu_B1B1B5C5_BDC4_9D8B_41B4_26174F1091DA",
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -82.87,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B15465F6_BDC4_9D89_41E2_24D1A66F3029",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 179.91,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B6BC8627_BDC4_9E97_41CC_63780E65D066",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -114.78,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B6B0D63A_BDC4_9EF9_41E3_3F9434E56593",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -136.88,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B6AA364D_BDC4_9E9B_41E6_321A493F99B1",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -174.82,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B6A42661_BDC4_9E8B_41D6_FE18F991F8A0",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -105.48,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B65E1672_BDC4_9E89_41D1_6AADEFB6BA29",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 104.04,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B6482685_BDC4_9F8B_41C0_2E2D3FFA73CF",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -30.11,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B642E699_BDC4_9FBB_41E5_78D1E52C2A89",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -110.5,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B67B76AB_BDC4_9F9F_41D8_7F00C71C6CC6",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -161.75,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B67576BE_BDC4_9FF9_41E4_0BD4A1ADEBF3",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 74.65,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B66FD6D0_BDC4_9F89_41DE_3899BB8738BE",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -160.75,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B61A36E3_BDC4_9F8F_41D5_428DE663BD00",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -71.57,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B61576F6_BDC4_9F89_41DC_9E5A14895656",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -83.37,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B60FB709_BDC4_9E9B_41D4_BB834CD1CB46",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 0.03,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B63C671C_BDC4_9EB9_41C5_9A8C495BD561",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -63.53,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B629372E_BDC4_9E99_415F_456D777A2601",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -141.66,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B626A740_BDC4_9E89_41CB_95E266751595",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 173.12,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B1D4A752_BDC4_9E89_41E1_D6D7366FA929",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 26.66,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B1C36764_BDC4_9E89_41D0_369D17170D25",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -91.66,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B1F1D776_BDC4_9E89_41B9_00E5CD40C526",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 146.24,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B1EE5789_BDC4_9D9B_41E0_1D0B2F65428C",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 179.66,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B19C77A3_BDC4_9D8F_41D2_29D6A60BFB34",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -0.22,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B18A47BB_BDC4_9DFF_41DE_BCA87CB80D0D",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 93.24,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B1B8C7E8_BDC4_9D99_41D6_4966E55F5D4A",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 50.23,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B1B69806_BDC4_9289_41DC_D196A39EB058",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -77.85,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B1A4A820_BDC4_9289_41B4_8252A1A9D0D0",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 88.46,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B153784A_BDC4_9299_41D6_932C15B0FE7D",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 8.07,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B141C867_BDC4_9297_41D1_2D27003E0142",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -63.78,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B17F8888_BDC4_9399_41D4_8F17A50CBBDA",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -0.22,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B16D88A5_BDC4_938B_41D3_7571E4341036",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 84.95,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B11BB8C7_BDC4_9397_41B5_371D6636B4C4",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": 88.71,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B10A58E5_BDC4_938B_41C4_E3DF0C696EF5",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -152.21,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B106D90D_BDC4_929B_41DE_C8B08080CCA9",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -9.01,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B134992B_BDC4_929F_41E3_8D20F643301F",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -14.79,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B122994D_BDC4_929B_41B2_5F9CFE7DECDE",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "initialPosition": {
   "hfov": 100,
   "yaw": -103.22,
   "class": "PanoramaCameraPosition",
   "pitch": 0
  },
  "id": "camera_B0D08964_BDC4_9289_41DA_2940B9A21693",
  "class": "PanoramaCamera",
  "automaticZoomSpeed": 10
 },
 {
  "thumbnailUrl": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904_t.jpg",
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "width": 160,
  "id": "photo_7A1D2634_714C_3CEE_41D0_EA423895C904",
  "class": "Photo",
  "height": 80,
  "image": {
   "levels": [
    {
     "url": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "duration": 5000
 },
 {
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg",
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B",
  "class": "Photo",
  "height": 800,
  "image": {
   "levels": [
    {
     "url": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "duration": 5000
 },
 {
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg",
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469",
  "class": "Photo",
  "height": 800,
  "image": {
   "levels": [
    {
     "url": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "duration": 5000
 },
 {
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg",
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC",
  "class": "Photo",
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "duration": 5000
 },
 {
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg",
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7394633D_781D_12D6_41A4_A0A677937A18",
  "class": "Photo",
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "duration": 5000
 },
 {
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg",
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6",
  "class": "Photo",
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "duration": 5000
 },
 {
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg",
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C",
  "class": "Photo",
  "height": 2000,
  "image": {
   "levels": [
    {
     "url": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C.jpg",
     "class": "ImageResourceLevel"
    }
   ],
   "class": "ImageResource"
  },
  "duration": 5000
 }
], "children": [
 {
  "toolTipBackgroundColor": "#000000",
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "paddingRight": 0,
  "progressBackgroundOpacity": 1,
  "playbackBarBorderRadius": 0,
  "playbackBarOpacity": 1,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "toolTipTextShadowBlurRadius": 3,
  "progressBarOpacity": 1,
  "toolTipTextShadowVerticalLength": 0,
  "progressBottom": 0,
  "playbackBarHeadShadowHorizontalLength": 0,
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeight": 10,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "progressBorderRadius": 0,
  "toolTipShadowBlurRadius": 3,
  "progressBorderSize": 0,
  "progressHeight": 10,
  "playbackBarHeadWidth": 6,
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "toolTipOpacity": 0.7,
  "toolTipTextShadowColor": "#000000",
  "toolTipShadowColor": "#333333",
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "playbackBarBackgroundColorDirection": "vertical",
  "progressLeft": 0,
  "minWidth": 100,
  "shadow": false,
  "toolTipBorderColor": "#767676",
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarProgressOpacity": 1,
  "toolTipPaddingTop": 9,
  "minHeight": 50,
  "toolTipTextShadowHorizontalLength": 0,
  "borderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarRight": 0,
  "progressBarBorderSize": 0,
  "playbackBarBorderSize": 0,
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "playbackBarBackgroundOpacity": 1,
  "transitionDuration": 500,
  "playbackBarProgressBorderRadius": 0,
  "playbackBarLeft": 0,
  "paddingTop": 0,
  "toolTipBorderRadius": 1,
  "playbackBarHeadShadowBlurRadius": 3,
  "toolTipShadowSpread": 0,
  "playbackBarBorderColor": "#FFFFFF",
  "height": "100%",
  "width": "100%",
  "playbackBarHeadShadowVerticalLength": 0,
  "toolTipBorderSize": 0,
  "paddingBottom": 0,
  "paddingLeft": 0,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "playbackBarHeadHeight": 15,
  "toolTipPaddingLeft": 14,
  "toolTipFontSize": 13,
  "progressBackgroundColorDirection": "vertical",
  "class": "ViewerArea",
  "toolTipDisplayTime": 600,
  "toolTipFontColor": "#FFFFFF",
  "playbackBarProgressBorderSize": 0,
  "playbackBarHeadBorderRadius": 0,
  "progressBarBorderRadius": 0,
  "top": 0,
  "propagateClick": false,
  "playbackBarHeadBorderColor": "#000000",
  "progressBarBackgroundColorRatios": [
   0
  ],
  "toolTipShadowOpacity": 0,
  "toolTipPaddingRight": 14,
  "playbackBarBottom": 5,
  "progressOpacity": 1,
  "progressRight": 0,
  "progressBarBackgroundColorDirection": "vertical",
  "progressBarBorderColor": "#000000",
  "id": "MainViewer",
  "playbackBarHeadShadow": true,
  "playbackBarHeadShadowColor": "#000000",
  "left": 0,
  "playbackBarHeadOpacity": 1,
  "transitionMode": "blending",
  "toolTipFontFamily": "Arial",
  "toolTipPaddingBottom": 9,
  "borderRadius": 0,
  "toolTipTextShadowOpacity": 1,
  "progressBorderColor": "#000000",
  "playbackBarHeadBorderSize": 0,
  "playbackBarProgressBackgroundColorDirection": "vertical"
 },
 {
  "children": [
   {
    "children": [
     "this.IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
     {
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "toolTipBackgroundColor": "#000000",
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "width": "17.48%",
      "toolTipTextShadowBlurRadius": 3,
      "maxHeight": 70,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Full Screen",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "class": "IconButton",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "maxWidth": 70,
      "shadow": false,
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "cursor": "hand",
      "minWidth": 1,
      "toolTipPaddingTop": 9,
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "horizontalAlign": "center",
      "toolTipFontFamily": "Arial",
      "minHeight": 1,
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "borderSize": 0,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     },
     {
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "toolTipBackgroundColor": "#000000",
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "width": "17.15%",
      "toolTipTextShadowBlurRadius": 3,
      "maxHeight": 70,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Audio On/Off",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "verticalAlign": "middle",
      "class": "IconButton",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "toolTipTextShadowColor": "#000000",
      "maxWidth": 70,
      "shadow": false,
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "propagateClick": false,
      "cursor": "hand",
      "minWidth": 1,
      "toolTipPaddingTop": 9,
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon audio"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "horizontalAlign": "center",
      "toolTipFontFamily": "Arial",
      "minHeight": 1,
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "borderSize": 0,
      "borderRadius": 0,
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     }
    ],
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "paddingRight": 0,
    "height": "100%",
    "width": "75.269%",
    "scrollBarColor": "#000000",
    "overflow": "visible",
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "paddingBottom": 0,
    "verticalAlign": "middle",
    "class": "Container",
    "shadow": false,
    "paddingLeft": 0,
    "propagateClick": false,
    "minWidth": 1,
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "data": {
     "name": "-Hide buttons"
    },
    "horizontalAlign": "right",
    "creationPolicy": "delayed",
    "minHeight": 1,
    "contentOpaque": false,
    "borderSize": 0,
    "borderRadius": 0,
    "layout": "horizontal",
    "backgroundOpacity": 0,
    "scrollBarWidth": 10,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarWidth": 10,
  "paddingRight": 0,
  "width": "22.545%",
  "overflow": "visible",
  "scrollBarColor": "#000000",
  "scrollBarMargin": 2,
  "paddingBottom": 0,
  "class": "Container",
  "paddingLeft": 0,
  "verticalAlign": "middle",
  "scrollBarVisible": "rollOver",
  "top": "89%",
  "scrollBarOpacity": 0.5,
  "shadow": false,
  "propagateClick": false,
  "minWidth": 265,
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "data": {
   "name": "--Settings Button Set"
  },
  "bottom": "3%",
  "creationPolicy": "delayed",
  "minHeight": 50,
  "contentOpaque": false,
  "borderSize": 0,
  "borderRadius": 5,
  "horizontalAlign": "right",
  "right": 25,
  "layout": "horizontal",
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "scrollBarVisible": "rollOver",
  "paddingRight": 0,
  "height": "25%",
  "width": "21%",
  "scrollBarColor": "#000000",
  "overflow": "visible",
  "scrollBarOpacity": 0.5,
  "scrollBarMargin": 2,
  "paddingBottom": 0,
  "paddingLeft": 0,
  "verticalAlign": "top",
  "class": "Container",
  "top": "3.5%",
  "shadow": false,
  "propagateClick": false,
  "minWidth": 300,
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "data": {
   "name": "--Stickers Container"
  },
  "horizontalAlign": "left",
  "creationPolicy": "delayed",
  "minHeight": 120,
  "contentOpaque": false,
  "borderSize": 0,
  "left": "2.14%",
  "layout": "vertical",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "scrollBarWidth": 10,
  "paddingTop": 0
 },
 {
  "itemLabelHorizontalAlign": "center",
  "itemBorderRadius": 0,
  "backgroundColor": [
   "#000000"
  ],
  "itemLabelPosition": "bottom",
  "rollOverItemLabelFontWeight": "bold",
  "itemThumbnailScaleMode": "fit_outside",
  "paddingRight": 15,
  "itemLabelFontStyle": "normal",
  "scrollBarColor": "#52B7EF",
  "scrollBarMargin": 4,
  "backgroundColorRatios": [
   0
  ],
  "itemThumbnailShadow": false,
  "scrollBarOpacity": 1,
  "itemBackgroundColor": [],
  "selectedItemBackgroundColor": [],
  "itemBackgroundOpacity": 0,
  "rollOverItemLabelFontColor": "#FFFFFF",
  "itemThumbnailWidth": 80,
  "itemLabelTextDecoration": "none",
  "rollOverItemLabelTextDecoration": "underline",
  "shadow": false,
  "itemLabelFontWeight": "normal",
  "minWidth": 1,
  "selectedItemLabelFontWeight": "bold",
  "itemThumbnailBorderRadius": 50,
  "itemVerticalAlign": "middle",
  "minHeight": 1,
  "borderSize": 0,
  "itemBackgroundColorDirection": "vertical",
  "itemPaddingLeft": 3,
  "selectedItemLabelFontColor": "#FFFFFF",
  "selectedItemLabelFontStyle": "italic",
  "itemThumbnailOpacity": 1,
  "backgroundColorDirection": "vertical",
  "selectedItemBorderSize": 0,
  "scrollBarWidth": 7,
  "paddingTop": 20,
  "gap": 10,
  "itemPaddingRight": 3,
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "selectedItemBackgroundOpacity": 0,
  "selectedItemLabelFontSize": 12,
  "itemPaddingBottom": 3,
  "selectedItemLabelTextDecoration": "underline",
  "height": "82.127%",
  "itemBackgroundColorRatios": [],
  "selectedItemBackgroundColorRatios": [],
  "itemPaddingTop": 3,
  "paddingBottom": 20,
  "paddingLeft": 15,
  "class": "ThumbnailList",
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "verticalAlign": "top",
  "selectedItemBorderRadius": 0,
  "itemThumbnailHeight": 80,
  "itemLabelGap": 9,
  "itemLabelFontFamily": "Arial",
  "itemMode": "normal",
  "maxWidth": 150,
  "visible": false,
  "top": "3.5%",
  "propagateClick": false,
  "itemLabelFontSize": 12,
  "horizontalAlign": "left",
  "scrollBarVisible": "rollOver",
  "itemHorizontalAlign": "center",
  "layout": "vertical",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "selectedItemThumbnailShadow": true,
  "data": {
   "name": "-ThumbnailList"
  },
  "itemLabelFontColor": "#FFFFFF",
  "itemOpacity": 1,
  "borderRadius": 3,
  "selectedItemThumbnailShadowBlurRadius": 10,
  "right": "2%",
  "selectedItemThumbnailShadowOpacity": 0.73,
  "selectedItemThumbnailShadowVerticalLength": 0,
  "backgroundOpacity": 0.25
 },
 {
  "children": [
   {
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "paddingRight": 0,
    "height": "55.435%",
    "width": "100%",
    "scrollBarColor": "#000000",
    "overflow": "visible",
    "scrollBarOpacity": 0.5,
    "scrollBarMargin": 2,
    "paddingBottom": 0,
    "verticalAlign": "middle",
    "class": "Container",
    "shadow": false,
    "paddingLeft": 0,
    "propagateClick": false,
    "minWidth": 1,
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "data": {
     "name": "Container Content"
    },
    "horizontalAlign": "left",
    "creationPolicy": "delayed",
    "minHeight": 1,
    "contentOpaque": false,
    "borderSize": 0,
    "borderRadius": 0,
    "layout": "horizontal",
    "backgroundOpacity": 0,
    "scrollBarWidth": 10,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "paddingRight": 0,
  "height": 92,
  "width": "37.394%",
  "scrollBarColor": "#000000",
  "overflow": "visible",
  "scrollBarOpacity": 0.5,
  "scrollBarMargin": 2,
  "paddingBottom": 0,
  "paddingLeft": 0,
  "verticalAlign": "bottom",
  "class": "Container",
  "shadow": false,
  "propagateClick": false,
  "minWidth": 1,
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "data": {
   "name": "-Discover Container"
  },
  "bottom": "3%",
  "creationPolicy": "delayed",
  "minHeight": 1,
  "contentOpaque": false,
  "borderSize": 0,
  "left": "2%",
  "horizontalAlign": "left",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "layout": "vertical",
  "scrollBarWidth": 10,
  "paddingTop": 0
 },
 {
  "paddingRight": 0,
  "height": "5%",
  "width": "5%",
  "maxHeight": 265,
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "class": "Image",
  "paddingLeft": 0,
  "verticalAlign": "middle",
  "top": "0.98%",
  "maxWidth": 485,
  "shadow": false,
  "propagateClick": false,
  "minWidth": 1,
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "data": {
   "name": "Image21736"
  },
  "horizontalAlign": "center",
  "minHeight": 1,
  "borderSize": 0,
  "borderRadius": 0,
  "right": "0.6%",
  "backgroundOpacity": 0,
  "paddingTop": 0
 }
], 
 "scripts": {
  "existsKey": function(key){  return key in window; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "registerKey": function(key, value){  window[key] = value; },
  "getKey": function(key){  return window[key]; },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "unregisterKey": function(key){  delete window[key]; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); }
 },
 "gap": 10,
 "scrollBarVisible": "rollOver",
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "paddingRight": 0,
 "height": "100%",
 "width": "100%",
 "mobileMipmappingEnabled": false,
 "overflow": "visible",
 "scrollBarOpacity": 0.5,
 "scrollBarColor": "#000000",
 "scrollBarMargin": 2,
 "vrPolyfillScale": 0.85,
 "paddingBottom": 0,
 "paddingLeft": 0,
 "verticalAlign": "top",
 "class": "Player",
 "shadow": false,
 "propagateClick": false,
 "minWidth": 20,
 "id": "rootPlayer",
 "data": {
  "name": "Player463"
 },
 "horizontalAlign": "left",
 "creationPolicy": "delayed",
 "minHeight": 20,
 "contentOpaque": false,
 "borderSize": 0,
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "borderRadius": 0,
 "layout": "absolute",
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scrollBarWidth": 10,
 "paddingTop": 0
})