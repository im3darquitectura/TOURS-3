TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "hfov": 360,
  "cardboardMenu": {
   "class": "Menu",
   "fontFamily": "Arial",
   "selectedFontColor": "#FFFFFF",
   "label": "Media",
   "backgroundColor": "#404040",
   "fontColor": "#FFFFFF",
   "rollOverOpacity": 0.8,
   "id": "Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
   "opacity": 0.4,
   "rollOverFontColor": "#FFFFFF",
   "selectedBackgroundColor": "#202020",
   "children": [
    {
     "class": "MenuItem",
     "label": "01. 360 ACCESO",
     "click": "this.mainPlayList.set('selectedIndex', 0)"
    },
    {
     "class": "MenuItem",
     "label": "02. 360 HALL ACCESO",
     "click": "this.mainPlayList.set('selectedIndex', 1)"
    },
    {
     "class": "MenuItem",
     "label": "03. 360 SALA",
     "click": "this.mainPlayList.set('selectedIndex', 2)"
    },
    {
     "class": "MenuItem",
     "label": "07.  360 TERRAZA",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "class": "MenuItem",
     "label": "8. 360  BBQ - SB",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    },
    {
     "class": "MenuItem",
     "label": "09. 360 PUENTE",
     "click": "this.mainPlayList.set('selectedIndex', 5)"
    },
    {
     "class": "MenuItem",
     "label": "10. 360  HALL HAB- SB",
     "click": "this.mainPlayList.set('selectedIndex', 6)"
    },
    {
     "class": "MenuItem",
     "label": "11. 360  HALL HAB PPALES - SB",
     "click": "this.mainPlayList.set('selectedIndex', 7)"
    },
    {
     "class": "MenuItem",
     "label": "12. 360  ESTUDIO - SB",
     "click": "this.mainPlayList.set('selectedIndex', 8)"
    },
    {
     "class": "MenuItem",
     "label": "14.  360  PPAL",
     "click": "this.mainPlayList.set('selectedIndex', 9)"
    },
    {
     "class": "MenuItem",
     "label": "15. 360 ALCOBA 2",
     "click": "this.mainPlayList.set('selectedIndex', 10)"
    },
    {
     "class": "MenuItem",
     "label": "16. 360 ALCOBA 3",
     "click": "this.mainPlayList.set('selectedIndex', 11)"
    },
    {
     "class": "MenuItem",
     "label": "17. 360 ALCOBA 4",
     "click": "this.mainPlayList.set('selectedIndex', 12)"
    },
    {
     "class": "MenuItem",
     "label": "18. 360 ORATORIO - CASA SB",
     "click": "this.mainPlayList.set('selectedIndex', 13)"
    },
    {
     "class": "MenuItem",
     "label": "4. 360  BAÑO SOCIAL - SB",
     "click": "this.mainPlayList.set('selectedIndex', 14)"
    },
    {
     "class": "MenuItem",
     "label": "19. 360  BAÑO PPAL - SB",
     "click": "this.mainPlayList.set('selectedIndex', 15)"
    }
   ],
   "rollOverBackgroundColor": "#000000"
  },
  "id": "panorama_91211906_9AFB_06CC_41DA_667F08D1F71F",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_91210906_9AFB_06CC_41D4_8D76C2A01542",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_90E209C5_9B0B_194C_41DE_307821A95D1F, this.camera_9F00FBE1_8F1B_2A8D_41B5_7EA51CF01355); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 13.47,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_91211906_9AFB_06CC_41DA_667F08D1F71F_0_HS_6_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.82
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_91211906_9AFB_06CC_41DA_667F08D1F71F_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_91211906_9AFB_06CC_41DA_667F08D1F71F_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_91211906_9AFB_06CC_41DA_667F08D1F71F.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_91211906_9AFB_06CC_41DA_667F08D1F71F_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "01. 360 ACCESO",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "viewerArea": "this.MainViewer",
  "class": "PanoramaPlayer",
  "touchControlMode": "drag_acceleration",
  "buttonCardboardView": {
   "iconURL": "skin/IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37.png",
   "width": "17.15%",
   "paddingRight": 0,
   "height": "76.75%",
   "mode": "push",
   "maxHeight": 70,
   "paddingBottom": 0,
   "minWidth": 1,
   "maxWidth": 70,
   "shadow": false,
   "transparencyActive": false,
   "verticalAlign": "middle",
   "minHeight": 1,
   "paddingLeft": 0,
   "propagateClick": false,
   "cursor": "hand",
   "horizontalAlign": "center",
   "id": "IconButton_FAA56A93_EB1E_792C_41B3_1467377FDD37",
   "data": {
    "name": "IconButton8475"
   },
   "class": "IconButton",
   "borderSize": 0,
   "borderRadius": 0,
   "backgroundOpacity": 0,
   "paddingTop": 0
  },
  "id": "MainViewerPanoramaPlayer",
  "gyroscopeEnabled": true,
  "mouseControlMode": "drag_rotation",
  "preloadEnabled": false,
  "displayPlaybackBar": true,
  "gyroscopeVerticalDraggingEnabled": false
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_91211906_9AFB_06CC_41DA_667F08D1F71F_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -28.01,
   "pitch": 1.97
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_90E209C5_9B0B_194C_41DE_307821A95D1F",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_90E219C5_9B0B_194C_41CD_4FE8F8280836",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_91211906_9AFB_06CC_41DA_667F08D1F71F, this.camera_80F65B93_8F1B_2A8E_4198_1D739305EBE6); this.mainPlayList.set('selectedIndex', 0)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 138.08,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_0_HS_6_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.57
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_90E229C5_9B0B_194C_41E1_E72859E4C337",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34, this.camera_80FD9B74_8F1B_2B8A_41C6_662EEB2DCBEC); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -3.86,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_0_HS_7_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_90E239C5_9B0B_194C_41DA_1A91E6548B9B",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8, this.camera_80CBEB64_8F1B_2B8B_41CC_4FE6690518B0); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 6.65,
        "yaw": -68.43,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_0_HS_12_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 28.95
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_96C5B163_9B19_0944_41C6_BCB0D754ED59",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 13)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 50.65,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_0_HS_14_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_959D6CFA_9B1B_3F44_41B1_A157EEE91C75",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 11)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 41.61,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_0_HS_15_0.png"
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
    "thumbnailUrl": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "02. 360 HALL ACCESO",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_9129807E_9AFB_073F_41B9_0E92D3E6D620",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_90E209C5_9B0B_194C_41DE_307821A95D1F, this.camera_809AAAE7_8F1B_2A95_41DD_D699654748FE); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 168.23,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_0_HS_5_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_9129907E_9AFB_073F_41E2_419060DAB8E0",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7, this.camera_80B9BB16_8F1B_2BB6_41C1_FBA81515F53C); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 15.23,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_0_HS_10_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_95AEEF3B_9B1B_3AC4_41E1_A8AE37F45CE0",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9444C879_9B1F_0744_41C7_5B76E3060C21, this.camera_80863B06_8F1B_2B97_41E0_1017D3D40A5E); this.mainPlayList.set('selectedIndex', 11)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 116.22,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_0_HS_11_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_95C6F6E2_9B1B_0B44_41CE_884A7EE7D937",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B, this.camera_80608AD8_8F1B_2ABA_41BB_FF51C47FD982); this.mainPlayList.set('selectedIndex', 13)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 124.51,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_0_HS_12_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_800461BD_8F1F_56FA_41E0_49B2BD3FC16A",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16, this.camera_808C1AF7_8F1B_2A76_41DF_B3E0778BC83F); this.mainPlayList.set('selectedIndex', 14)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 131.8,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_0_HS_13_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "03. 360 SALA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 87.07,
   "pitch": -0.62
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_95C69AB6_9B09_1BCC_417E_61766DAC8850",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34, this.camera_9E4CEA5B_8F1B_35BE_41C1_EBF87B801AB1); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -163.39,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_0_HS_5_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_95DA82D6_9B19_0B4C_41DA_986BFC76760A",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36, this.camera_9E42CA7A_8F1B_2A7E_41D6_06D9401FEC00); this.mainPlayList.set('selectedIndex', 4)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -61.39,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_0_HS_11_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.82
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "07.  360 TERRAZA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -91.6,
   "pitch": 2.1
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_9439865D_9B19_0B7C_41E1_BF34F514CC26",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7, this.camera_9E045A1C_8F1B_35BA_41AE_59904BECF104); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 127.78,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "8. 360  BBQ - SB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_97FD2C00_9B09_1EC3_41E0_A1EF76444B5B",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_90E209C5_9B0B_194C_41DE_307821A95D1F, this.camera_80E81BA3_8F1B_2A8E_41CD_422A238B8890); this.mainPlayList.set('selectedIndex', 1)",
        "mapColor": "image"
       },
       {
        "class": "HotspotPanoramaOverlayArea"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -106.86,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_0_HS_11_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.7
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_97FD1C00_9B09_1EC3_41DD_650587DF3C3E",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8, this.camera_9F147BC2_8F1B_2A8E_41DF_1D5DFE66D8CC); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 87.83,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_0_HS_12_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.82
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_9602EC00_9B09_1EC3_41CC_51A1286DA1C8",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F, this.camera_80E26BB2_8F1B_2A8F_4188_3435239335F8); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -61.89,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_0_HS_13_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.82
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "09. 360 PUENTE",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 5.8,
   "pitch": 2.81
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_94B398FC_9B17_073C_41D4_17C707E7414D",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773, this.camera_9E3ABA2C_8F1B_359A_41DB_F2BF36798E0A); this.mainPlayList.set('selectedIndex', 10)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -1.35,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.57
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8BA95E24_9B17_1ACC_41DF_7841ABE6B8C3",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A, this.camera_9E5E9A4B_8F1B_359E_41DB_48C2A1754E23); this.mainPlayList.set('selectedIndex', 8)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -170.92,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 2.32
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8A2CCC81_9B09_7FC4_41D5_F051A1EC69F0",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8, this.camera_9E286A3B_8F1B_35FD_41D1_D08C946F2E80); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 132.3,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_0_HS_2_0.png"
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
    "thumbnailUrl": "media/panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "10. 360  HALL HAB- SB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8B4E5AA6_9B09_1BCC_41D8_BD6721B710F5",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8, this.camera_80AA9B35_8F1B_2BF5_41CA_0B44E141CF43); this.mainPlayList.set('selectedIndex', 5)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -88.77,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.07
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8B10E163_9B09_0944_41D7_E23E163F3B34",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C, this.camera_80B3FB26_8F1B_2B96_41DE_DD384D277454); this.mainPlayList.set('selectedIndex', 9)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -0.09,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.07
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8B82E258_9B0B_0B44_41E1_4BFB604CBDE0",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF, this.camera_80DCDB45_8F1B_2B8A_41DE_6958DCA0CFE0); this.mainPlayList.set('selectedIndex', 12)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -179.97,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.57
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "11. 360  HALL HAB PPALES - SB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8BE54ECD_9B0B_1B5C_41C7_6644062C3272",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F, this.camera_9F49CC2F_8F1B_2D95_41C6_70A8993F551E); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 14.98,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.32
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "12. 360  ESTUDIO - SB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_951EBBAE_9B09_F9DC_41DF_63F0F7D75FF6",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8, this.camera_806EAAB8_8F1B_2AFB_41DA_90D0CCF79303); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -153.59,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_0_HS_13_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.57
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_80E203FF_8F19_5A76_41D4_2DF3591A8E7E",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36, this.camera_806A5AC8_8F1B_2A9A_41D8_9A8E4D13BAE0); this.mainPlayList.set('selectedIndex', 15)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -164.39,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_0_HS_14_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.57
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "14.  360  PPAL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.56,
   "pitch": -4.1
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8A539005_9B09_06CD_41D1_9B3BB10300D7",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F, this.camera_9F2DBC00_8F1B_2D8B_41E1_490721D1E25C); this.mainPlayList.set('selectedIndex', 6)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": 164.96,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773_0_HS_7_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 1.57
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "15. 360 ALCOBA 2",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_9444C879_9B1F_0744_41C7_5B76E3060C21",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8A6F5649_9B09_0B44_41DD_A95E3078C3BE",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34, this.camera_9F550C20_8F1B_2D8A_41D6_90C53BAEF330); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.59,
        "yaw": -173.94,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_9444C879_9B1F_0744_41C7_5B76E3060C21_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.2
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_9444C879_9B1F_0744_41C7_5B76E3060C21_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_9444C879_9B1F_0744_41C7_5B76E3060C21_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_9444C879_9B1F_0744_41C7_5B76E3060C21.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_9444C879_9B1F_0744_41C7_5B76E3060C21_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "16. 360 ALCOBA 3",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_9444C879_9B1F_0744_41C7_5B76E3060C21_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_8F43250F_9B39_0EDC_41C3_89E616395A0D",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8, this.camera_80D69B55_8F1B_2B8A_41CF_672C66B5BB54); this.mainPlayList.set('selectedIndex', 7)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.6,
        "yaw": -65.66,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 2.32
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "17. 360 ALCOBA 4",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_89C5EC61_9B0B_FF44_419D_465DF09B236A",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34, this.camera_9F352BF1_8F1B_2A8A_41C4_521E6F4C9A80); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.56,
        "yaw": 126.02,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 5.84
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "18. 360 ORATORIO - CASA SB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_81BDBCB1_8F19_2E8A_41CF_A0478B363F09",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34, this.camera_9F0EEBD2_8F1B_2A8E_41DD_A023B3588A06); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.85,
        "yaw": 179.66,
        "image": {
         "levels": [
          {
           "height": 175,
           "class": "ImageResourceLevel",
           "width": 194,
           "url": "media/panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.33
       }
      ]
     }
    ],
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "4. 360  BA\u00d1O SOCIAL - SB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0,
   "pitch": 0
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
  "id": "panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36",
  "frames": [
   {
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_81B5B626_8F1F_3D97_41E1_C99CF0E00D50",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C, this.camera_9F212C10_8F1B_2D8A_41E0_C063E6E9341F); this.mainPlayList.set('selectedIndex', 9)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.58,
        "yaw": 147.63,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36_0_HS_0_0.png"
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
    "thumbnailUrl": "media/panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36_t.jpg",
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "thumbnailUrl": "media/panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36_t.jpg",
  "pitch": 0,
  "class": "Panorama",
  "label": "19. 360  BA\u00d1O PPAL - SB",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.65,
   "pitch": -1.26
  }
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_91211906_9AFB_06CC_41DA_667F08D1F71F",
    "camera": "this.panorama_91211906_9AFB_06CC_41DA_667F08D1F71F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_90E209C5_9B0B_194C_41DE_307821A95D1F",
    "camera": "this.panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34",
    "camera": "this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7",
    "camera": "this.panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36",
    "camera": "this.panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8",
    "camera": "this.panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F",
    "camera": "this.panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8",
    "camera": "this.panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A",
    "camera": "this.panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C",
    "camera": "this.panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773",
    "camera": "this.panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_9444C879_9B1F_0744_41C7_5B76E3060C21",
    "camera": "this.panorama_9444C879_9B1F_0744_41C7_5B76E3060C21_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF",
    "camera": "this.panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B",
    "camera": "this.panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16",
    "camera": "this.panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36",
    "camera": "this.panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 0)",
    "end": "this.trigger('tourEnded')"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "items": [
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_91211906_9AFB_06CC_41DA_667F08D1F71F",
    "camera": "this.panorama_91211906_9AFB_06CC_41DA_667F08D1F71F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_90E209C5_9B0B_194C_41DE_307821A95D1F",
    "camera": "this.panorama_90E209C5_9B0B_194C_41DE_307821A95D1F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34",
    "camera": "this.panorama_9129B07E_9AFB_073F_41BB_41E618CEAC34_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7",
    "camera": "this.panorama_95C68AB6_9B09_1BCC_41D5_9941B62E4CA7_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36",
    "camera": "this.panorama_978706E5_9B09_0B4C_41D4_C4A7350E6F36_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8",
    "camera": "this.panorama_97FD4C00_9B09_1EC3_41D5_7EDFC643A0A8_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F",
    "camera": "this.panorama_973E702D_9B09_06DC_41C8_A4BE8A9A286F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8",
    "camera": "this.panorama_909D33B1_9B09_09C4_41C1_2DE114CA9EE8_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A",
    "camera": "this.panorama_9097EFC6_9B09_394C_41C2_E6DA2EE98F0A_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C",
    "camera": "this.panorama_951EDBAD_9B09_F9DC_41D3_D2F50BBF865C_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773",
    "camera": "this.panorama_95E089D0_9B09_3944_41C1_6F18E9DBE773_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_9444C879_9B1F_0744_41C7_5B76E3060C21",
    "camera": "this.panorama_9444C879_9B1F_0744_41C7_5B76E3060C21_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF",
    "camera": "this.panorama_8F43150F_9B39_0EDC_41E2_27F1677CF1CF_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 13)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B",
    "camera": "this.panorama_8AB409DB_9B09_7944_41D5_42CB42C46E3B_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 13, 14)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16",
    "camera": "this.panorama_841BF2C0_8F1B_3A8A_41C9_258ADAC1CC16_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 14, 15)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36",
    "camera": "this.panorama_85964723_8F1B_5B8D_41E0_6A422DA95E36_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 15, 0)"
   }
  ]
 },
 "this.Menu_9FE139ED_8F1B_3695_41E0_888501A3EAAF",
 {
  "class": "PanoramaCamera",
  "id": "camera_9E045A1C_8F1B_35BA_41AE_59904BECF104",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 118.61,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9E3ABA2C_8F1B_359A_41DB_F2BF36798E0A",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -15.04,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9E286A3B_8F1B_35FD_41D1_D08C946F2E80",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 118.11,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9E5E9A4B_8F1B_359E_41DB_48C2A1754E23",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -165.02,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9E4CEA5B_8F1B_35BE_41C1_EBF87B801AB1",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -164.77,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9E42CA7A_8F1B_2A7E_41D6_06D9401FEC00",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -52.22,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_806EAAB8_8F1B_2AFB_41DA_90D0CCF79303",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 179.91,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_806A5AC8_8F1B_2A9A_41D8_9A8E4D13BAE0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -32.37,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80608AD8_8F1B_2ABA_41BB_FF51C47FD982",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -53.98,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_809AAAE7_8F1B_2A95_41DD_D699654748FE",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 176.14,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_808C1AF7_8F1B_2A76_41DF_B3E0778BC83F",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.34,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80863B06_8F1B_2B97_41E0_1017D3D40A5E",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 6.06,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80B9BB16_8F1B_2BB6_41C1_FBA81515F53C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 16.61,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80B3FB26_8F1B_2B96_41DE_DD384D277454",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 26.41,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80AA9B35_8F1B_2BF5_41CA_0B44E141CF43",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -92.17,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80DCDB45_8F1B_2B8A_41DE_6958DCA0CFE0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 114.34,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80D69B55_8F1B_2B8A_41CF_672C66B5BB54",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0.03,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80CBEB64_8F1B_2B8B_41CC_4FE6690518B0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 73.14,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80FD9B74_8F1B_2B8A_41C6_662EEB2DCBEC",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -11.77,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80F65B93_8F1B_2A8E_4198_1D739305EBE6",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -166.53,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80E81BA3_8F1B_2A8E_41CD_422A238B8890",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 111.57,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_80E26BB2_8F1B_2A8F_4188_3435239335F8",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -47.7,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F147BC2_8F1B_2A8E_41DF_1D5DFE66D8CC",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 91.23,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F0EEBD2_8F1B_2A8E_41DD_A023B3588A06",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -48.2,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F00FBE1_8F1B_2A8D_41B5_7EA51CF01355",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -41.92,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F352BF1_8F1B_2A8A_41C4_521E6F4C9A80",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -55.49,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F2DBC00_8F1B_2D8B_41E1_490721D1E25C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 178.65,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F212C10_8F1B_2D8A_41E0_C063E6E9341F",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 15.61,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F550C20_8F1B_2D8A_41D6_90C53BAEF330",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -63.78,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_9F49CC2F_8F1B_2D95_41C6_70A8993F551E",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 9.08,
   "pitch": 0
  }
 },
 {
  "class": "Photo",
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "width": 160,
  "id": "photo_7A1D2634_714C_3CEE_41D0_EA423895C904",
  "duration": 5000,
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
  "thumbnailUrl": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904_t.jpg"
 },
 {
  "class": "Photo",
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B",
  "duration": 5000,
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
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg"
 },
 {
  "class": "Photo",
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "width": 1600,
  "id": "photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469",
  "duration": 5000,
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
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg"
 },
 {
  "class": "Photo",
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC",
  "duration": 5000,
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
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg"
 },
 {
  "class": "Photo",
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7394633D_781D_12D6_41A4_A0A677937A18",
  "duration": 5000,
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
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg"
 },
 {
  "class": "Photo",
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6",
  "duration": 5000,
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
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg"
 },
 {
  "class": "Photo",
  "label": "7. INT 3- CABA\u00d1A VT1",
  "width": 4000,
  "id": "photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C",
  "duration": 5000,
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
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg"
 }
], "children": [
 {
  "progressBackgroundOpacity": 1,
  "toolTipBackgroundColor": "#000000",
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "paddingRight": 0,
  "playbackBarBorderRadius": 0,
  "playbackBarOpacity": 1,
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "toolTipTextShadowBlurRadius": 3,
  "progressBarOpacity": 1,
  "toolTipTextShadowVerticalLength": 0,
  "progressBottom": 0,
  "playbackBarProgressBorderColor": "#000000",
  "minWidth": 100,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "progressBorderRadius": 0,
  "toolTipShadowBlurRadius": 3,
  "progressBorderSize": 0,
  "progressHeight": 10,
  "playbackBarHeight": 10,
  "shadow": false,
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
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "toolTipPaddingTop": 9,
  "playbackBarHeadShadowHorizontalLength": 0,
  "toolTipBorderColor": "#767676",
  "toolTipTextShadowHorizontalLength": 0,
  "playbackBarProgressOpacity": 1,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "class": "ViewerArea",
  "borderSize": 0,
  "progressBackgroundColorRatios": [
   0
  ],
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarRight": 0,
  "playbackBarHeadShadowVerticalLength": 0,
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
  "width": "100%",
  "height": "100%",
  "toolTipBorderSize": 0,
  "paddingBottom": 0,
  "paddingLeft": 0,
  "toolTipFontWeight": "normal",
  "toolTipFontStyle": "normal",
  "playbackBarHeadHeight": 15,
  "toolTipPaddingLeft": 14,
  "toolTipFontColor": "#FFFFFF",
  "progressBackgroundColorDirection": "vertical",
  "minHeight": 50,
  "toolTipFontSize": 13,
  "playbackBarProgressBorderSize": 0,
  "playbackBarHeadBorderRadius": 0,
  "toolTipDisplayTime": 600,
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
      "pressedIconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA_pressed.png",
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA.png",
      "toolTipBackgroundColor": "#000000",
      "width": "17.48%",
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "maxHeight": 70,
      "toolTipTextShadowBlurRadius": 3,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Full Screen",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "minWidth": 1,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "maxWidth": 70,
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "shadow": false,
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "verticalAlign": "middle",
      "minHeight": 1,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "paddingLeft": 0,
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "id": "IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon fullscreen"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "class": "IconButton",
      "borderSize": 0,
      "borderRadius": 0,
      "toolTipFontColor": "#FFFFFF",
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     },
     {
      "pressedIconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930_pressed.png",
      "toolTipBorderRadius": 1,
      "iconURL": "skin/IconButton_8105A313_8E22_BF0B_41E1_331C6035A930.png",
      "toolTipBackgroundColor": "#000000",
      "width": "17.15%",
      "paddingRight": 0,
      "height": "76.75%",
      "mode": "toggle",
      "maxHeight": 70,
      "toolTipTextShadowBlurRadius": 3,
      "toolTipTextShadowVerticalLength": 0,
      "toolTip": "Audio On/Off",
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "minWidth": 1,
      "toolTipFontWeight": "normal",
      "toolTipFontStyle": "normal",
      "maxWidth": 70,
      "toolTipShadowBlurRadius": 3,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "shadow": false,
      "toolTipDisplayTime": 600,
      "toolTipOpacity": 0.7,
      "transparencyActive": true,
      "toolTipShadowOpacity": 0,
      "verticalAlign": "middle",
      "minHeight": 1,
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "paddingLeft": 0,
      "propagateClick": false,
      "cursor": "hand",
      "horizontalAlign": "center",
      "toolTipPaddingTop": 9,
      "id": "IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
      "toolTipBorderColor": "#767676",
      "toolTipPaddingRight": 14,
      "data": {
       "name": "Icon audio"
      },
      "toolTipTextShadowHorizontalLength": 0,
      "toolTipFontFamily": "Arial",
      "class": "IconButton",
      "borderSize": 0,
      "borderRadius": 0,
      "toolTipFontColor": "#FFFFFF",
      "toolTipPaddingBottom": 9,
      "backgroundOpacity": 0,
      "toolTipTextShadowOpacity": 1,
      "toolTipShadowSpread": 0,
      "paddingTop": 0
     }
    ],
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "width": "75.269%",
    "paddingRight": 0,
    "height": "100%",
    "overflow": "visible",
    "paddingBottom": 0,
    "minWidth": 1,
    "scrollBarWidth": 10,
    "shadow": false,
    "verticalAlign": "middle",
    "minHeight": 1,
    "paddingLeft": 0,
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "right",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "data": {
     "name": "-Hide buttons"
    },
    "layout": "horizontal",
    "scrollBarColor": "#000000",
    "class": "Container",
    "borderSize": 0,
    "contentOpaque": false,
    "creationPolicy": "delayed",
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "width": "22.545%",
  "paddingRight": 0,
  "overflow": "visible",
  "paddingBottom": 0,
  "minWidth": 265,
  "scrollBarWidth": 10,
  "shadow": false,
  "top": "89%",
  "verticalAlign": "middle",
  "minHeight": 50,
  "paddingLeft": 0,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_807F782A_8E23_A905_41DE_623121285A09",
  "scrollBarMargin": 2,
  "data": {
   "name": "--Settings Button Set"
  },
  "horizontalAlign": "right",
  "scrollBarColor": "#000000",
  "class": "Container",
  "borderSize": 0,
  "contentOpaque": false,
  "creationPolicy": "delayed",
  "borderRadius": 5,
  "layout": "horizontal",
  "backgroundOpacity": 0,
  "right": 25,
  "paddingTop": 0
 },
 {
  "gap": 10,
  "scrollBarVisible": "rollOver",
  "width": "21%",
  "paddingRight": 0,
  "height": "25%",
  "overflow": "visible",
  "paddingBottom": 0,
  "minWidth": 300,
  "scrollBarWidth": 10,
  "shadow": false,
  "top": "3.5%",
  "verticalAlign": "top",
  "minHeight": 120,
  "paddingLeft": 0,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "horizontalAlign": "left",
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "scrollBarMargin": 2,
  "data": {
   "name": "--Stickers Container"
  },
  "layout": "vertical",
  "scrollBarColor": "#000000",
  "class": "Container",
  "borderSize": 0,
  "contentOpaque": false,
  "creationPolicy": "delayed",
  "borderRadius": 0,
  "left": "2.14%",
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "selectedItemThumbnailShadow": true,
  "right": "2%",
  "backgroundColor": [
   "#000000"
  ],
  "itemHorizontalAlign": "center",
  "itemBackgroundColorDirection": "vertical",
  "paddingRight": 15,
  "selectedItemThumbnailShadowVerticalLength": 0,
  "itemBackgroundColor": [],
  "itemLabelHorizontalAlign": "center",
  "selectedItemThumbnailShadowBlurRadius": 10,
  "backgroundColorRatios": [
   0
  ],
  "minWidth": 1,
  "maxWidth": 150,
  "itemBorderRadius": 0,
  "selectedItemBackgroundColorRatios": [],
  "shadow": false,
  "itemPaddingTop": 3,
  "selectedItemLabelFontWeight": "bold",
  "itemLabelFontFamily": "Arial",
  "itemLabelPosition": "bottom",
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarMargin": 4,
  "scrollBarOpacity": 1,
  "itemThumbnailShadow": false,
  "scrollBarColor": "#52B7EF",
  "selectedItemBackgroundColor": [],
  "itemBackgroundOpacity": 0,
  "selectedItemBorderRadius": 0,
  "class": "ThumbnailList",
  "itemThumbnailWidth": 80,
  "borderSize": 0,
  "rollOverItemLabelFontWeight": "bold",
  "itemLabelGap": 9,
  "itemLabelFontColor": "#FFFFFF",
  "backgroundColorDirection": "vertical",
  "paddingTop": 20,
  "gap": 10,
  "itemThumbnailBorderRadius": 50,
  "itemPaddingLeft": 3,
  "selectedItemLabelFontStyle": "italic",
  "itemVerticalAlign": "middle",
  "itemOpacity": 1,
  "itemThumbnailOpacity": 1,
  "selectedItemBorderSize": 0,
  "selectedItemBackgroundOpacity": 0,
  "itemThumbnailScaleMode": "fit_outside",
  "paddingBottom": 20,
  "paddingLeft": 15,
  "scrollBarWidth": 7,
  "height": "82.127%",
  "itemPaddingRight": 3,
  "verticalAlign": "top",
  "rollOverItemLabelTextDecoration": "underline",
  "minHeight": 1,
  "selectedItemLabelTextDecoration": "underline",
  "top": "3.5%",
  "itemLabelFontWeight": "normal",
  "itemLabelTextDecoration": "none",
  "visible": false,
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "itemLabelFontStyle": "normal",
  "propagateClick": false,
  "itemPaddingBottom": 3,
  "horizontalAlign": "left",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "data": {
   "name": "-ThumbnailList"
  },
  "itemMode": "normal",
  "layout": "vertical",
  "borderRadius": 3,
  "selectedItemLabelFontColor": "#FFFFFF",
  "selectedItemLabelFontSize": 12,
  "itemThumbnailHeight": 80,
  "itemBackgroundColorRatios": [],
  "itemLabelFontSize": 12,
  "scrollBarVisible": "rollOver",
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "backgroundOpacity": 0.25,
  "selectedItemThumbnailShadowOpacity": 0.73
 },
 {
  "children": [
   {
    "gap": 10,
    "scrollBarVisible": "rollOver",
    "width": "100%",
    "paddingRight": 0,
    "height": "55.435%",
    "overflow": "visible",
    "paddingBottom": 0,
    "minWidth": 1,
    "scrollBarWidth": 10,
    "shadow": false,
    "verticalAlign": "middle",
    "minHeight": 1,
    "paddingLeft": 0,
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "left",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "data": {
     "name": "Container Content"
    },
    "layout": "horizontal",
    "scrollBarColor": "#000000",
    "class": "Container",
    "borderSize": 0,
    "contentOpaque": false,
    "creationPolicy": "delayed",
    "borderRadius": 0,
    "backgroundOpacity": 0,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "width": "37.394%",
  "paddingRight": 0,
  "height": 92,
  "overflow": "visible",
  "paddingBottom": 0,
  "minWidth": 1,
  "scrollBarWidth": 10,
  "shadow": false,
  "verticalAlign": "bottom",
  "minHeight": 1,
  "paddingLeft": 0,
  "scrollBarMargin": 2,
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "bottom": "3%",
  "id": "Container_8A3F064F_9747_905B_41D4_9169FB3EB41E",
  "data": {
   "name": "-Discover Container"
  },
  "horizontalAlign": "left",
  "scrollBarColor": "#000000",
  "class": "Container",
  "borderSize": 0,
  "contentOpaque": false,
  "creationPolicy": "delayed",
  "borderRadius": 0,
  "layout": "vertical",
  "left": "2%",
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "width": "5%",
  "paddingRight": 0,
  "height": "5%",
  "maxHeight": 265,
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "paddingBottom": 0,
  "minWidth": 1,
  "maxWidth": 485,
  "scaleMode": "fit_inside",
  "shadow": false,
  "top": "0.98%",
  "verticalAlign": "middle",
  "minHeight": 1,
  "paddingLeft": 0,
  "propagateClick": false,
  "horizontalAlign": "center",
  "id": "Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D",
  "data": {
   "name": "Image21736"
  },
  "class": "Image",
  "borderSize": 0,
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "right": "0.6%",
  "paddingTop": 0
 }
], 
 "start": "this.syncPlaylists([this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA].forEach(function(component) { component.set('visible', false); }) }",
 "gap": 10,
 "buttonToggleMute": "this.IconButton_8105A313_8E22_BF0B_41E1_331C6035A930",
 "scrollBarVisible": "rollOver",
 "width": "100%",
 "paddingRight": 0,
 "height": "100%",
 "overflow": "visible",
 "buttonToggleFullscreen": "this.IconButton_807BAF04_8E22_670D_41B7_872D69E5EABA",
 "paddingBottom": 0,
 "minWidth": 20,
 "scrollBarWidth": 10,
 "shadow": false,
 "verticalAlign": "top",
 "minHeight": 20,
 "paddingLeft": 0,
 "scrollBarMargin": 2,
 "propagateClick": false,
 "vrPolyfillScale": 0.85,
 "scrollBarOpacity": 0.5,
 "horizontalAlign": "left",
 "id": "rootPlayer",
 "data": {
  "name": "Player463"
 },
 "layout": "absolute",
 "scrollBarColor": "#000000",
 "class": "Player",
 "borderSize": 0,
 "contentOpaque": false,
 "creationPolicy": "delayed",
 "borderRadius": 0,
 "mobileMipmappingEnabled": false,
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scripts": {
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "registerKey": function(key, value){  window[key] = value; },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getKey": function(key){  return window[key]; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "unregisterKey": function(key){  delete window[key]; },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "existsKey": function(key){  return key in window; },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } }
 },
 "paddingTop": 0
})