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
   "id": "Menu_51434F98_41F5_D148_41C9_985085A2F51F",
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
     "label": "02. 360 HALL",
     "click": "this.mainPlayList.set('selectedIndex', 1)"
    },
    {
     "class": "MenuItem",
     "label": "03. 360 SALA",
     "click": "this.mainPlayList.set('selectedIndex', 2)"
    },
    {
     "class": "MenuItem",
     "label": "04.  360 COMEDOR",
     "click": "this.mainPlayList.set('selectedIndex', 3)"
    },
    {
     "class": "MenuItem",
     "label": "05. 360 COCINA",
     "click": "this.mainPlayList.set('selectedIndex', 4)"
    },
    {
     "class": "MenuItem",
     "label": "06.  360 TERRAZA",
     "click": "this.mainPlayList.set('selectedIndex', 5)"
    },
    {
     "class": "MenuItem",
     "label": "6-2. 360 - JACUZZI- CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 6)"
    },
    {
     "class": "MenuItem",
     "label": "7. 360 MULTIPLE",
     "click": "this.mainPlayList.set('selectedIndex', 7)"
    },
    {
     "class": "MenuItem",
     "label": "8-2. 360 - MULTIPLE - CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 8)"
    },
    {
     "class": "MenuItem",
     "label": "8. 360 ALCOBA PPAL",
     "click": "this.mainPlayList.set('selectedIndex', 9)"
    },
    {
     "class": "MenuItem",
     "label": "9. 360 ALCOBA 3",
     "click": "this.mainPlayList.set('selectedIndex', 10)"
    },
    {
     "class": "MenuItem",
     "label": "7. 360 - CONECTOR - CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 11)"
    },
    {
     "class": "MenuItem",
     "label": "10. 360 - HALL ALCOBAS - CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 12)"
    },
    {
     "class": "MenuItem",
     "label": "11. 360 - ALCOBA 2 - CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 13)"
    },
    {
     "class": "MenuItem",
     "label": "13. 360 - BAÑO AUX - CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 14)"
    },
    {
     "class": "MenuItem",
     "label": "14. 360 - BAÑO PPAL - CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 15)"
    },
    {
     "class": "MenuItem",
     "label": "15. 360 - BAÑO SOCIAL - CASA TS",
     "click": "this.mainPlayList.set('selectedIndex', 16)"
    }
   ],
   "rollOverBackgroundColor": "#000000"
  },
  "id": "panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_4DD0EE1E_41EC_5348_41A2_263571104626",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6, this.camera_4E395287_41F4_3338_4183_C4927FA49377); this.mainPlayList.set('selectedIndex', 1)",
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
        "yaw": 47.39,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230_0_HS_6_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230_t.jpg",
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
   "minWidth": 1,
   "maxWidth": 70,
   "paddingBottom": 0,
   "minHeight": 1,
   "shadow": false,
   "paddingLeft": 0,
   "verticalAlign": "middle",
   "transparencyActive": false,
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
  "id": "panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 0.69,
   "pitch": -0.48
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3EBBB26C_3263_35EE_41B8_97A57A06CEE3",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230, this.camera_51D9A343_41F4_3138_41C4_13C71A45BFF4); this.mainPlayList.set('selectedIndex', 0)",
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
        "yaw": 179.78,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_0_HS_6_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3EBBA26C_3263_35EE_419F_0607D520630E",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617, this.camera_51CDE323_41F4_3178_41CF_59AC06F87598); this.mainPlayList.set('selectedIndex', 2)",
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
        "yaw": 30.05,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_0_HS_7_0.png"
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
      "id": "overlay_3EBB526C_3263_35EE_41C8_6096AAF18228",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230, this.camera_51C7C333_41F4_3158_41C1_B117DAEC91BB); this.mainPlayList.set('selectedIndex', 3)",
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
        "yaw": -15.67,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_0_HS_8_0.png"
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
      "id": "overlay_3EBB426C_3263_35EE_4183_39C5FBA676E2",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED, this.camera_51D39352_41F4_31D8_41AC_2EBC0C0CA9DE); this.mainPlayList.set('selectedIndex', 4)",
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
        "yaw": -51.59,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_0_HS_9_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.44
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_t.jpg",
  "label": "02. 360 HALL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_398BFC87_326C_ED1A_41C7_CC75D3DF4FD6",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6, this.camera_505DB1BC_41F4_3148_41C8_C00072FE4600); this.mainPlayList.set('selectedIndex', 1)",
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
        "yaw": -155.1,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_0_HS_5_0.png"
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
      "id": "overlay_398BEC87_326C_ED1A_411F_07FD4BCD7FE8",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230, this.camera_503571EB_41F4_30C8_41AD_3506FF82621A); this.mainPlayList.set('selectedIndex', 3)",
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
        "yaw": -103.34,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_0_HS_6_0.png"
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
      "id": "overlay_398BDC87_326C_ED1A_41BB_6AFC813BC26B",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F, this.camera_504FA19D_41F4_3148_41CF_E164E5FE0990); this.mainPlayList.set('selectedIndex', 5)",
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
        "yaw": -52.6,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_0_HS_7_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.82
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_398BCC87_326C_ED1A_4193_9CD267822BA8",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE, this.camera_505361CC_41F4_30C8_41C5_6233CA4816E2); this.mainPlayList.set('selectedIndex', 11)",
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
        "yaw": 158.43,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_0_HS_8_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_22E13421_327D_3D16_41B0_C3C52BEB1EB8",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED, this.camera_500BD1FA_41F4_30C8_41BA_9B0BB8AFDBCB); this.mainPlayList.set('selectedIndex', 6)",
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
        "yaw": 5.69,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_0_HS_9_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_4F7FB1BA_41F4_D148_41B1_96AE02559696",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73, this.camera_502171DB_41F4_30C8_41D0_3B7BD7E2827C); this.mainPlayList.set('selectedIndex', 16)",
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
        "yaw": 175.01,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_0_HS_10_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_t.jpg",
  "label": "03. 360 SALA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_39BBF556_326D_1F3A_41C4_B82214C66230",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39BBC556_326D_1F3A_4172_D2816BFFFE38",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED, this.camera_50B2414E_41F4_31CB_4199_1DD5243F38CE); this.mainPlayList.set('selectedIndex', 4)",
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
        "yaw": -97.57,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_0_HS_5_0.png"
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
      "id": "overlay_39BBD556_326D_1F3A_4171_7FD75E4F1D4F",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6, this.camera_50BCE13E_41F4_3148_41B3_6AAD911425F4); this.mainPlayList.set('selectedIndex', 1)",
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
           "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_0_HS_6_0.png"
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
      "id": "overlay_39BA2556_326D_1F3A_41C6_03789F366FEF",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F, this.camera_50A9A11F_41F4_3148_41B9_C5EA589AA251); this.mainPlayList.set('selectedIndex', 5)",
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
        "yaw": -19.69,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_0_HS_7_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.82
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39BA3556_326D_1F3A_41A2_8AE7B3ACB3D2",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617, this.camera_50DA50FF_41F4_30C8_41C9_442F22134906); this.mainPlayList.set('selectedIndex', 2)",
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
        "yaw": 85.57,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_0_HS_8_0.png"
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
      "id": "overlay_39BA0556_326D_1F3A_41B7_3581E457FB23",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 11)",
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
        "yaw": 118.48,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_0_HS_9_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_22799689_327F_3D16_41C0_B825C54969F5",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED, this.camera_5081815D_41F4_31C8_41BD_8EF25A6D3176); this.mainPlayList.set('selectedIndex', 6)",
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
        "yaw": 36.84,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_0_HS_10_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.31
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_4EE607A6_41F4_3178_41C7_CB4FEA855E8A",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 16)",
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
        "yaw": 133.31,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_0_HS_11_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_39BBF556_326D_1F3A_41C4_B82214C66230_t.jpg",
  "label": "04.  360 COMEDOR",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_39BBF556_326D_1F3A_41C4_B82214C66230_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3987352C_326D_3F6F_41A6_F0E5844F89CA",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230, this.camera_511AB073_41F4_2FD8_41CD_E693BDEB86DD); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 8.04,
        "yaw": 90.06,
        "image": {
         "levels": [
          {
           "height": 165,
           "class": "ImageResourceLevel",
           "width": 143,
           "url": "media/panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_0_HS_8_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.97
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3987252C_326D_3F6F_41B9_B491056A6041",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6, this.camera_50EEF082_41F4_2F38_41CF_CFCB7B44C762); this.mainPlayList.set('selectedIndex', 1)",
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
        "yaw": 118.99,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_0_HS_9_0.png"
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
      "id": "overlay_3987D52C_326D_3F6F_41A7_A3E2F2AA9198",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F, this.camera_5101C054_41F4_2FDF_41A5_FC49A006CEC5); this.mainPlayList.set('selectedIndex', 5)",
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
        "yaw": 49.65,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_0_HS_10_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.57
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_t.jpg",
  "label": "05. 360 COCINA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -7.81,
   "pitch": 2.7
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_39B8B126_326D_171A_41C1_D968867F7E5F",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39B8C126_326D_171A_417A_5C3F2FE8E16A",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230, this.camera_5129BFD7_41F5_D0D9_4185_C84A4A190A7F); this.mainPlayList.set('selectedIndex', 3)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 7.85,
        "yaw": 165.34,
        "image": {
         "levels": [
          {
           "height": 166,
           "class": "ImageResourceLevel",
           "width": 140,
           "url": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.69
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39B8D126_326D_171A_41AE_A7021C3A525B",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617, this.camera_5152DFB7_41F5_D158_41BA_D9928CD9B054); this.mainPlayList.set('selectedIndex', 2)",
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
        "yaw": 126.27,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F_0_HS_7_0.png"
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
      "id": "overlay_39B8E126_326D_171A_41B7_76FAE3F0442E",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED, this.camera_513BE015_41F4_2F58_419A_FB70A25DEBCB); this.mainPlayList.set('selectedIndex', 4)",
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
        "yaw": -157.11,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F_0_HS_8_0.png"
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
      "id": "overlay_3D8EA165_327D_771E_41AB_6E84E3867C2C",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED, this.camera_5121BFF6_41F5_D0D8_41CF_841D82192C9C); this.mainPlayList.set('selectedIndex', 6)",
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
        "yaw": 91.6,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F_0_HS_9_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_39B8B126_326D_171A_41C1_D968867F7E5F_t.jpg",
  "label": "06.  360 TERRAZA",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_39B8B126_326D_171A_41C1_D968867F7E5F_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -76.38,
   "pitch": 1.88
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3F9FF22E_3267_356A_41C5_50864D57BAD1",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F, this.camera_51E032F4_41F4_30D8_419B_19D670E6B05E); this.mainPlayList.set('selectedIndex', 5)",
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
        "yaw": -93.8,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_22DEE66B_3263_1DEA_41A5_F948B74F9908",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230, this.camera_51FBE314_41F4_3158_41B6_636DD9355B5C); this.mainPlayList.set('selectedIndex', 3)",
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
        "yaw": -139.52,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_230CF677_3263_1DFA_41B4_DDC95B546094",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617, this.camera_51EE82E5_41F4_30F8_41AC_3C8755BF9D46); this.mainPlayList.set('selectedIndex', 2)",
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
        "yaw": -179.97,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -3.2
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_t.jpg",
  "label": "6-2. 360 - JACUZZI- CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_39869437_326D_1D7A_41AF_375B91E8E3B7",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3986A437_326D_1D7A_41BC_FB045E3817A1",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 12)",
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
        "yaw": -139.02,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3986B437_326D_1D7A_41B3_C477F3D1569F",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE, this.camera_5019920A_41F4_3348_41C7_C5F6A69604E6); this.mainPlayList.set('selectedIndex', 11)",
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
        "yaw": -85.01,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_221357E2_3265_3B1A_41C0_962294A88E71",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E, this.camera_4E280258_41F4_33C8_41C0_99D8E31613DC); this.mainPlayList.set('selectedIndex', 8)",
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
        "yaw": 179.78,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.44
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_39869437_326D_1D7A_41AF_375B91E8E3B7.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_t.jpg",
  "label": "7. 360 MULTIPLE",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_3DC95C9F_3263_6D2A_41BD_71C89313216D",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39869437_326D_1D7A_41AF_375B91E8E3B7, this.camera_51A55362_41F4_31F8_41C7_00D897CF6CF9); this.mainPlayList.set('selectedIndex', 7)",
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
        "yaw": -3.11,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_0_HS_0_0.png"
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
      "id": "overlay_233A537F_3265_3BEA_419E_9360C1E1CD28",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 11)",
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
        "yaw": -50.84,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_23096E86_3265_2D1A_41AC_1B38A98A746F",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BD913E_326F_176B_41C2_28C1D14EB20B, this.camera_51BF2371_41F4_31D8_41A8_01BF6E928A32); this.mainPlayList.set('selectedIndex', 12)",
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
        "yaw": -96.06,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_t.jpg",
  "label": "8-2. 360 - MULTIPLE - CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39B8D6E4_326C_FD1E_416C_8E65154BC54C",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE, this.camera_4E1F42C6_41F4_3338_41AF_D4320B32647C); this.mainPlayList.set('selectedIndex', 11)",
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
        "yaw": -139.02,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": 0.06
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_255396E4_32DD_1D1E_41A0_6E368282C132",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5, this.camera_4E16A2D5_41F4_30D8_41CF_8AC6DE9AE2F8); this.mainPlayList.set('selectedIndex', 15)",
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
        "yaw": 139.08,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.19
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_t.jpg",
  "label": "8. 360 ALCOBA PPAL",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_23978305_325D_1B1E_41B1_985253BBFA87",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BD913E_326F_176B_41C2_28C1D14EB20B, this.camera_50FDF0B1_41F4_2F58_41C6_235495E8D3A2); this.mainPlayList.set('selectedIndex', 12)",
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
        "yaw": -23.71,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_27953591_32AF_3F36_41A4_E31535343654",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA, this.camera_50F360C1_41F4_2F38_41B2_8EFF270F9851); this.mainPlayList.set('selectedIndex', 14)",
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
        "yaw": 61.71,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_t.jpg",
  "label": "9. 360 ALCOBA 3",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39BD5386_326F_3B1A_41B6_2995C19B5BFB",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617, this.camera_4E37D297_41F4_3358_41C2_58A5B21F6B01); this.mainPlayList.set('selectedIndex', 2)",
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
        "yaw": -67.67,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_0_HS_0_0.png"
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
      "id": "overlay_39BD4386_326F_3B1A_41B5_B71CCA0FF4FB",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39869437_326D_1D7A_41AF_375B91E8E3B7, this.camera_4E05C2B6_41F4_3358_41CA_4BB7F5502E8A); this.mainPlayList.set('selectedIndex', 7)",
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
        "yaw": 95.12,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_0_HS_1_0.png"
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
      "id": "overlay_39BD7386_326F_3B1A_41B2_B8C3D4DCE77B",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A, this.camera_4E0C32A6_41F4_3378_41CD_B9589AC6C5EE); this.mainPlayList.set('selectedIndex', 9)",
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
        "yaw": 64.47,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -2.2
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_4E8CC8E8_41F4_50C8_41C6_9454161FAED2",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.mainPlayList.set('selectedIndex', 16)",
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
        "yaw": -112.14,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_0_HS_3_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_t.jpg",
  "label": "7. 360 - CONECTOR - CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 90.42,
   "pitch": -1.58
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_39BD913E_326F_176B_41C2_28C1D14EB20B",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39BDA13E_326F_176B_41C3_43230CF59AF9",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E, this.camera_5079D18D_41F4_3148_41C9_A26AF556D1D9); this.mainPlayList.set('selectedIndex', 8)",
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
        "yaw": -4.61,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39BDB13E_326F_176B_41C1_CFB905AE2307",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2, this.camera_506BF17D_41F4_31C8_41C9_A3CAA5CCAE80); this.mainPlayList.set('selectedIndex', 13)",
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
        "yaw": 19.75,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_0_HS_1_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.94
       }
      ]
     },
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39BDC13E_326F_176B_41C3_099DF74DBCF5",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1, this.camera_5094E16D_41F4_31C8_41C1_9EF97EDF3228); this.mainPlayList.set('selectedIndex', 10)",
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
        "yaw": -175.19,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_0_HS_2_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.19
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_39BD913E_326F_176B_41C2_28C1D14EB20B.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_t.jpg",
  "label": "10. 360 - HALL ALCOBAS - CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_39BAA5B6_326F_7F7A_4193_EFF7C8300C12",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39BD913E_326F_176B_41C2_28C1D14EB20B, this.camera_510CB034_41F4_2F58_41C0_F992E573C2C6); this.mainPlayList.set('selectedIndex', 12)",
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
        "yaw": -119.42,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.69
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2_t.jpg",
  "label": "11. 360 - ALCOBA 2 - CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 67.46,
   "pitch": 2.81
  }
 },
 {
  "hfov": 360,
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_2790D15B_32AD_772A_41B3_C005055FC24A",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1, this.camera_4E25D268_41F4_33C8_41C8_6459D09BCFED); this.mainPlayList.set('selectedIndex', 10)",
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
        "yaw": -141.28,
        "image": {
         "levels": [
          {
           "height": 134,
           "class": "ImageResourceLevel",
           "width": 135,
           "url": "media/panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -5.72
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA_t.jpg",
  "label": "13. 360 - BA\u00d1O AUX - CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_4A6FE63C_41F5_D34F_41C0_56F08D921AF9",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A, this.camera_4E231277_41F4_33D8_41B4_D9ED21CAD21E); this.mainPlayList.set('selectedIndex', 9)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.11,
        "yaw": -100.08,
        "image": {
         "levels": [
          {
           "height": 161,
           "class": "ImageResourceLevel",
           "width": 180,
           "url": "media/panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -1.95
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5_t.jpg",
  "label": "14. 360 - BA\u00d1O PPAL - CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5_camera",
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
  "cardboardMenu": "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
  "id": "panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73",
  "frames": [
   {
    "thumbnailUrl": "media/panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73_t.jpg",
    "class": "SphericPanoramaFrame",
    "overlays": [
     {
      "class": "HotspotPanoramaOverlay",
      "enabledInCardboard": true,
      "id": "overlay_4CBA0CC2_41F7_D738_41C8_ADA4826AE1FA",
      "useHandCursor": true,
      "maps": [],
      "rollOverDisplay": false,
      "areas": [
       {
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617, this.camera_50C6A0E0_41F4_30F8_41CA_363D4FD4F3D0); this.mainPlayList.set('selectedIndex', 2)",
        "mapColor": "image"
       }
      ],
      "data": {
       "label": "Image"
      },
      "items": [
       {
        "class": "HotspotPanoramaOverlayImage",
        "hfov": 10.87,
        "yaw": 31.69,
        "image": {
         "levels": [
          {
           "height": 193,
           "class": "ImageResourceLevel",
           "width": 194,
           "url": "media/panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73_0_HS_0_0.png"
          }
         ],
         "class": "ImageResource"
        },
        "pitch": -0.82
       }
      ]
     }
    ],
    "sphere": {
     "levels": [
      {
       "height": 3217,
       "class": "ImageResourceLevel",
       "width": 6434,
       "url": "media/panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73_hq.jpeg"
      },
      {
       "height": 2001,
       "class": "ImageResourceLevel",
       "width": 4002,
       "url": "media/panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73.jpeg"
      }
     ],
     "class": "ImageResource"
    }
   }
  ],
  "hfovMax": 100,
  "pitch": 0,
  "class": "Panorama",
  "thumbnailUrl": "media/panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73_t.jpg",
  "label": "15. 360 - BA\u00d1O SOCIAL - CASA TS",
  "partial": false,
  "vfov": 180,
  "hfovMin": 100
 },
 {
  "class": "PanoramaCamera",
  "id": "panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73_camera",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -176,
   "pitch": -2.18
  }
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230",
    "camera": "this.panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6",
    "camera": "this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617",
    "camera": "this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230",
    "camera": "this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED",
    "camera": "this.panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F",
    "camera": "this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 6)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED",
    "camera": "this.panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 6, 7)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39869437_326D_1D7A_41AF_375B91E8E3B7",
    "camera": "this.panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 7, 8)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E",
    "camera": "this.panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A",
    "camera": "this.panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1",
    "camera": "this.panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 10, 11)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE",
    "camera": "this.panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BD913E_326F_176B_41C2_28C1D14EB20B",
    "camera": "this.panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2",
    "camera": "this.panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 14)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA",
    "camera": "this.panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 14, 15)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5",
    "camera": "this.panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 15, 16)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73",
    "camera": "this.panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 16, 0)",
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
    "media": "this.panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230",
    "camera": "this.panorama_4DD0DE1E_41EC_5348_41CD_A422174D6230_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 0, 1)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6",
    "camera": "this.panorama_3EBB926C_3263_35EE_41C0_DF14CECF9BA6_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 1, 2)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617",
    "camera": "this.panorama_398A0C87_326C_ED1A_41AA_B0E8147A9617_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 2, 3)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230",
    "camera": "this.panorama_39BBF556_326D_1F3A_41C4_B82214C66230_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 3, 4)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED",
    "camera": "this.panorama_3987052C_326D_3F6F_41BC_28CA4DE2F4ED_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 4, 5)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F",
    "camera": "this.panorama_39B8B126_326D_171A_41C1_D968867F7E5F_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 5, 6)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED",
    "camera": "this.panorama_3E3C5C0E_326D_2D2A_41B1_F139383851ED_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 6, 7)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39869437_326D_1D7A_41AF_375B91E8E3B7",
    "camera": "this.panorama_39869437_326D_1D7A_41AF_375B91E8E3B7_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 7, 8)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E",
    "camera": "this.panorama_398CE55E_326D_3F2A_4182_FD64BEB0933E_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 8, 9)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A",
    "camera": "this.panorama_39B8E6E4_326C_FD1E_41AE_FF6393E5226A_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 9, 10)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1",
    "camera": "this.panorama_2397B305_325D_1B1E_41BB_81C0D3C7C3F1_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 10, 11)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE",
    "camera": "this.panorama_39BCA386_326F_3B1A_41C8_C3E962515BBE_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 11, 12)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BD913E_326F_176B_41C2_28C1D14EB20B",
    "camera": "this.panorama_39BD913E_326F_176B_41C2_28C1D14EB20B_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 12, 13)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2",
    "camera": "this.panorama_39BAB5B6_326F_7F7A_41B2_72260D9DC1E2_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 13, 14)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA",
    "camera": "this.panorama_267A28E0_32AD_1516_41C5_9BBC7AB309EA_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 14, 15)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5",
    "camera": "this.panorama_4A6FF63C_41F5_D34F_41C5_EE62F3527BA5_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 15, 16)"
   },
   {
    "player": "this.MainViewerPanoramaPlayer",
    "media": "this.panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73",
    "camera": "this.panorama_4DC54EAA_41F4_5348_41A6_5BD424084D73_camera",
    "class": "PanoramaPlayListItem",
    "begin": "this.setEndToItemIndex(this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist, 16, 0)"
   }
  ]
 },
 "this.Menu_51434F98_41F5_D148_41C9_985085A2F51F",
 {
  "class": "PanoramaCamera",
  "id": "camera_5152DFB7_41F5_D158_41BA_D9928CD9B054",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 127.4,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_5129BFD7_41F5_D0D9_4185_C84A4A190A7F",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 160.31,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_5121BFF6_41F5_D0D8_41CF_841D82192C9C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 86.2,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_513BE015_41F4_2F58_419A_FB70A25DEBCB",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -130.35,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_510CB034_41F4_2F58_41C0_F992E573C2C6",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -160.25,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_5101C054_41F4_2FDF_41A5_FC49A006CEC5",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 22.89,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_511AB073_41F4_2FD8_41CD_E693BDEB86DD",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 82.43,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50EEF082_41F4_2F38_41CF_CFCB7B44C762",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 128.41,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50FDF0B1_41F4_2F58_41C6_235495E8D3A2",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 4.81,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50F360C1_41F4_2F38_41B2_8EFF270F9851",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 38.72,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50C6A0E0_41F4_30F8_41CA_363D4FD4F3D0",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -4.99,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50DA50FF_41F4_30C8_41C9_442F22134906",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 76.66,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50A9A11F_41F4_3148_41B9_C5EA589AA251",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -14.66,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50BCE13E_41F4_3148_41B3_6AAD911425F4",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 164.33,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_50B2414E_41F4_31CB_4199_1DD5243F38CE",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -89.94,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_5081815D_41F4_31C8_41BD_8EF25A6D3176",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 40.48,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_5094E16D_41F4_31C8_41C1_9EF97EDF3228",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 156.29,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_506BF17D_41F4_31C8_41C9_A3CAA5CCAE80",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 60.58,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_5079D18D_41F4_3148_41C9_A26AF556D1D9",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 83.94,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_504FA19D_41F4_3148_41CF_E164E5FE0990",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -53.73,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_505DB1BC_41F4_3148_41C8_C00072FE4600",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -149.95,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_505361CC_41F4_30C8_41C5_6233CA4816E2",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 112.33,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_502171DB_41F4_30C8_41D0_3B7BD7E2827C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -148.31,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_503571EB_41F4_30C8_41AD_3506FF82621A",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -94.43,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_500BD1FA_41F4_30C8_41BA_9B0BB8AFDBCB",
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
  "id": "camera_5019920A_41F4_3348_41C7_C5F6A69604E6",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -84.88,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E280258_41F4_33C8_41C0_99D8E31613DC",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 176.89,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E25D268_41F4_33C8_41C8_6459D09BCFED",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -118.29,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E231277_41F4_33D8_41B4_D9ED21CAD21E",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -40.92,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E395287_41F4_3338_4183_C4927FA49377",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.22,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E37D297_41F4_3358_41C2_58A5B21F6B01",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -21.57,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E0C32A6_41F4_3378_41CD_B9589AC6C5EE",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 40.98,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E05C2B6_41F4_3358_41CA_4BB7F5502E8A",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 94.99,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E1F42C6_41F4_3338_41AF_D4320B32647C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -115.53,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_4E16A2D5_41F4_30D8_41CF_8AC6DE9AE2F8",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 79.92,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51EE82E5_41F4_30F8_41AC_3C8755BF9D46",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -174.31,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51E032F4_41F4_30D8_419B_19D670E6B05E",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -88.4,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51FBE314_41F4_3158_41B6_636DD9355B5C",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -143.16,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51CDE323_41F4_3178_41CF_59AC06F87598",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 24.9,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51C7C333_41F4_3158_41C1_B117DAEC91BB",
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
  "id": "camera_51D9A343_41F4_3138_41C4_13C71A45BFF4",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -132.61,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51D39352_41F4_31D8_41AC_2EBC0C0CA9DE",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -61.01,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51A55362_41F4_31F8_41C7_00D897CF6CF9",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": -0.22,
   "pitch": 0
  }
 },
 {
  "class": "PanoramaCamera",
  "id": "camera_51BF2371_41F4_31D8_41A8_01BF6E928A32",
  "automaticZoomSpeed": 10,
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "hfov": 100,
   "yaw": 175.39,
   "pitch": 0
  }
 },
 {
  "class": "Photo",
  "label": "1. EXT 1 - CABA\u00d1A VT1",
  "thumbnailUrl": "media/photo_7A1D2634_714C_3CEE_41D0_EA423895C904_t.jpg",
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
  }
 },
 {
  "class": "Photo",
  "label": "2. EXT 2 - CABA\u00d1A VT1",
  "thumbnailUrl": "media/photo_7A6C466E_714D_DD7A_41CB_FFB743A9431B_t.jpg",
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
  }
 },
 {
  "class": "Photo",
  "label": "3. EXT 3 - CABA\u00d1A VT1",
  "thumbnailUrl": "media/photo_7B6E1B33_714C_34EA_41CD_F7D6937C7469_t.jpg",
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
  }
 },
 {
  "class": "Photo",
  "label": "4. INT 1 - CABA\u00d1A VT1",
  "thumbnailUrl": "media/photo_73ECC5F3_781D_1152_41C2_D1268FFECFCC_t.jpg",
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
  }
 },
 {
  "class": "Photo",
  "label": "5. INT 2 - CABA\u00d1A VT1",
  "thumbnailUrl": "media/photo_7394633D_781D_12D6_41A4_A0A677937A18_t.jpg",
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
  }
 },
 {
  "class": "Photo",
  "label": "6. EXT 4 - CABA\u00d1A VT1",
  "thumbnailUrl": "media/photo_72EC7BAE_781D_31F2_41AA_65EDC9E63FD6_t.jpg",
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
  }
 },
 {
  "class": "Photo",
  "label": "7. INT 3- CABA\u00d1A VT1",
  "thumbnailUrl": "media/photo_7237513C_781D_0ED7_41A7_6C2DD36EDB2C_t.jpg",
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
  }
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
  "minWidth": 100,
  "playbackBarHeadShadowHorizontalLength": 0,
  "toolTipTextShadowVerticalLength": 0,
  "progressBottom": 0,
  "playbackBarHeadShadowVerticalLength": 0,
  "playbackBarProgressBorderColor": "#000000",
  "playbackBarHeight": 10,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "shadow": false,
  "toolTipShadowBlurRadius": 3,
  "progressBorderSize": 0,
  "progressHeight": 10,
  "playbackBarHeadWidth": 6,
  "progressBorderRadius": 0,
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
  "minHeight": 50,
  "toolTipFontStyle": "normal",
  "playbackBarHeadHeight": 15,
  "toolTipPaddingLeft": 14,
  "toolTipFontColor": "#FFFFFF",
  "toolTipFontWeight": "normal",
  "toolTipDisplayTime": 600,
  "toolTipFontSize": 13,
  "playbackBarHeadBorderRadius": 0,
  "progressBackgroundColorDirection": "vertical",
  "progressBarBorderRadius": 0,
  "playbackBarProgressBorderSize": 0,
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
      "minWidth": 1,
      "toolTipTextShadowVerticalLength": 0,
      "toolTipTextShadowBlurRadius": 3,
      "toolTip": "Full Screen",
      "maxWidth": 70,
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "minHeight": 1,
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "toolTipFontWeight": "normal",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "toolTipShadowOpacity": 0,
      "verticalAlign": "middle",
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "transparencyActive": true,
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
      "minWidth": 1,
      "toolTipTextShadowVerticalLength": 0,
      "toolTipTextShadowBlurRadius": 3,
      "toolTip": "Audio On/Off",
      "maxWidth": 70,
      "paddingBottom": 0,
      "toolTipBorderSize": 0,
      "minHeight": 1,
      "toolTipFontStyle": "normal",
      "shadow": false,
      "paddingLeft": 0,
      "toolTipPaddingLeft": 14,
      "toolTipFontSize": 13,
      "toolTipFontWeight": "normal",
      "toolTipDisplayTime": 600,
      "toolTipShadowBlurRadius": 3,
      "toolTipOpacity": 0.7,
      "toolTipShadowOpacity": 0,
      "verticalAlign": "middle",
      "toolTipTextShadowColor": "#000000",
      "toolTipShadowColor": "#333333",
      "toolTipFontColor": "#FFFFFF",
      "transparencyActive": true,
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
    "minWidth": 1,
    "scrollBarWidth": 10,
    "paddingBottom": 0,
    "minHeight": 1,
    "shadow": false,
    "paddingLeft": 0,
    "verticalAlign": "middle",
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "right",
    "id": "Container_80D3CF90_8E26_E705_41E0_E47025A2C106",
    "data": {
     "name": "-Hide buttons"
    },
    "scrollBarColor": "#000000",
    "class": "Container",
    "borderSize": 0,
    "contentOpaque": false,
    "layout": "horizontal",
    "borderRadius": 0,
    "creationPolicy": "delayed",
    "backgroundOpacity": 0,
    "paddingTop": 0
   }
  ],
  "gap": 1,
  "scrollBarVisible": "rollOver",
  "width": "22.545%",
  "paddingRight": 0,
  "overflow": "visible",
  "minWidth": 265,
  "paddingBottom": 0,
  "minHeight": 50,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "top": "89%",
  "verticalAlign": "middle",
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
  "layout": "horizontal",
  "borderRadius": 5,
  "creationPolicy": "delayed",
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
  "minWidth": 300,
  "paddingBottom": 0,
  "minHeight": 120,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "top": "3.5%",
  "verticalAlign": "top",
  "propagateClick": false,
  "scrollBarOpacity": 0.5,
  "horizontalAlign": "left",
  "id": "Container_82CEEC30_9220_D3AB_41D9_A91DB817BCCC",
  "scrollBarMargin": 2,
  "data": {
   "name": "--Stickers Container"
  },
  "scrollBarColor": "#000000",
  "class": "Container",
  "borderSize": 0,
  "contentOpaque": false,
  "layout": "vertical",
  "left": "2.14%",
  "creationPolicy": "delayed",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "selectedItemThumbnailShadow": true,
  "right": "2%",
  "selectedItemThumbnailShadowOpacity": 0.73,
  "backgroundColor": [
   "#000000"
  ],
  "itemHorizontalAlign": "center",
  "itemBackgroundColorDirection": "vertical",
  "paddingRight": 15,
  "itemBackgroundColor": [],
  "minWidth": 1,
  "itemLabelHorizontalAlign": "center",
  "selectedItemThumbnailShadowBlurRadius": 10,
  "maxWidth": 150,
  "selectedItemBackgroundColorRatios": [],
  "backgroundColorRatios": [
   0
  ],
  "shadow": false,
  "itemBorderRadius": 0,
  "itemPaddingTop": 3,
  "selectedItemLabelFontWeight": "bold",
  "itemLabelFontFamily": "Arial",
  "itemLabelPosition": "bottom",
  "selectedItemThumbnailShadowHorizontalLength": 0,
  "rollOverItemLabelFontColor": "#FFFFFF",
  "scrollBarMargin": 4,
  "scrollBarOpacity": 1,
  "itemThumbnailShadow": false,
  "scrollBarColor": "#52B7EF",
  "selectedItemBackgroundColor": [],
  "itemBackgroundOpacity": 0,
  "selectedItemBorderRadius": 0,
  "layout": "vertical",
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
  "selectedItemThumbnailShadowVerticalLength": 0,
  "selectedItemBorderSize": 0,
  "selectedItemBackgroundOpacity": 0,
  "itemThumbnailScaleMode": "fit_outside",
  "paddingBottom": 20,
  "paddingLeft": 15,
  "scrollBarWidth": 7,
  "height": "82.127%",
  "minHeight": 1,
  "playList": "this.ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472_playlist",
  "itemPaddingRight": 3,
  "rollOverItemLabelTextDecoration": "underline",
  "selectedItemLabelTextDecoration": "underline",
  "top": "3.5%",
  "verticalAlign": "top",
  "itemLabelTextDecoration": "none",
  "visible": false,
  "itemLabelFontStyle": "normal",
  "propagateClick": false,
  "itemLabelFontWeight": "normal",
  "horizontalAlign": "left",
  "id": "ThumbnailList_862E7BE1_9245_D8B3_41CA_4BB70D195472",
  "data": {
   "name": "-ThumbnailList"
  },
  "itemMode": "normal",
  "itemPaddingBottom": 3,
  "itemThumbnailHeight": 80,
  "selectedItemLabelFontColor": "#FFFFFF",
  "selectedItemLabelFontSize": 12,
  "borderRadius": 3,
  "itemBackgroundColorRatios": [],
  "itemLabelFontSize": 12,
  "scrollBarVisible": "rollOver",
  "backgroundOpacity": 0.25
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
    "minWidth": 1,
    "scrollBarWidth": 10,
    "paddingBottom": 0,
    "minHeight": 1,
    "shadow": false,
    "paddingLeft": 0,
    "verticalAlign": "middle",
    "scrollBarMargin": 2,
    "propagateClick": false,
    "scrollBarOpacity": 0.5,
    "horizontalAlign": "left",
    "id": "Container_8BEA9761_974D_B047_41DA_8D05A7FEFD9B",
    "data": {
     "name": "Container Content"
    },
    "scrollBarColor": "#000000",
    "class": "Container",
    "borderSize": 0,
    "contentOpaque": false,
    "layout": "horizontal",
    "borderRadius": 0,
    "creationPolicy": "delayed",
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
  "minWidth": 1,
  "paddingBottom": 0,
  "minHeight": 1,
  "shadow": false,
  "paddingLeft": 0,
  "scrollBarWidth": 10,
  "verticalAlign": "bottom",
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
  "layout": "vertical",
  "left": "2%",
  "creationPolicy": "delayed",
  "borderRadius": 0,
  "backgroundOpacity": 0,
  "paddingTop": 0
 },
 {
  "width": "5%",
  "paddingRight": 0,
  "height": "5%",
  "maxHeight": 265,
  "minWidth": 1,
  "url": "skin/Image_E75D7FB5_F538_3297_41CA_C93BFF557E4D.png",
  "maxWidth": 485,
  "paddingBottom": 0,
  "scaleMode": "fit_inside",
  "minHeight": 1,
  "shadow": false,
  "paddingLeft": 0,
  "top": "0.98%",
  "verticalAlign": "middle",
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
 "minWidth": 20,
 "paddingBottom": 0,
 "minHeight": 20,
 "shadow": false,
 "paddingLeft": 0,
 "scrollBarWidth": 10,
 "verticalAlign": "top",
 "scrollBarMargin": 2,
 "propagateClick": false,
 "vrPolyfillScale": 0.85,
 "scrollBarOpacity": 0.5,
 "horizontalAlign": "left",
 "id": "rootPlayer",
 "data": {
  "name": "Player463"
 },
 "scrollBarColor": "#000000",
 "class": "Player",
 "borderSize": 0,
 "contentOpaque": false,
 "layout": "absolute",
 "borderRadius": 0,
 "mobileMipmappingEnabled": false,
 "creationPolicy": "delayed",
 "backgroundPreloadEnabled": true,
 "mouseWheelEnabled": true,
 "scripts": {
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "pauseGlobalAudios": function(caller, exclude){  var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if(window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); if(window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; var objs = window.pauseGlobalAudiosState[caller]; if(objs == undefined){ objs = []; window.pauseGlobalAudiosState[caller] = objs; } for (var i = 0, count = audios.length; i<count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); objs.push(a); } } },
  "getKey": function(key){  return window[key]; },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined) return; var objs = window.pauseGlobalAudiosState[caller]; if (objs == undefined) return; delete window.pauseGlobalAudiosState[caller]; if (Object.keys(window.pauseGlobalAudiosState).length > 0) { if (window.restoreGlobalAudiosState == undefined) window.restoreGlobalAudiosState = {}; if (!(caller in window.restoreGlobalAudiosState)) window.restoreGlobalAudiosState[caller] = objs; } else { var restoreFunc = function(objs) { for (var i = 0, count = objs.length; i < count; ++i) { var a = objs[i]; if (a.get('state') == 'paused') a.play(); } }; restoreFunc(objs); if (window.restoreGlobalAudiosState != undefined) { while (window.restoreGlobalAudiosState.length > 0) { restoreFunc(window.restoreGlobalAudiosState.pop()); } window.restoreGlobalAudiosState = undefined; } } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "unregisterKey": function(key){  delete window[key]; },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "registerKey": function(key, value){  window[key] = value; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "autotriggerAtStart": function(playListItem, callback, once){  var onPlaylistBegin = function(event){ callback(); if(once == true) playListItem.unbind('begin', onPlaylistBegin, this); }; playListItem.bind('begin', onPlaylistBegin, this); },
  "existsKey": function(key){  return key in window; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller, exclude){  var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); }
 },
 "paddingTop": 0
})