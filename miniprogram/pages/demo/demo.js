// pages/ceshi/ceshi.js

var dayjs = require('../../miniprogram_npm/miniprogram_npm/dayjs/index')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    mox: 0,
    startX: 0, //开始坐标
    startY: 0,
    list: [{
      name: '发料',
      id: 0
    },
    {
      name: '入库',
      id: 1,

    },
    {
      name: '出库',
      id: 2
    },
    {
      name: '材料',
      id: 3
    },
    ],
    faliao: [],
    slideButtons: [{
      text: '普通',
      src: '/page/weui/cell/icon_love.svg', // icon的路径
    },{
      type: 'warn',
      text: '警示',
      extClass: 'test',
        src: '/page/weui/cell/icon_del.svg', // icon的路径
    }],
    liaopianone: [
    //   {
    //   name: '5TA 823 155B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'A1',
    //   state: '未使用',
    //   id: 0
    // },
    // {
    //   name: '18D 823 105B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'B2',
    //   state: '未使用',
    //   id: 1
    // },
    // {
    //   name: '19D 833 111/112',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'C3',
    //   state: '未使用',
    //   id: 2
    // },
    // {
    //   name: '5TA 823 155B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'D4',
    //   state: '未使用',
    //   id: 3
    // },
    // {
    //   name: '18D 823 105B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'G7',
    //   state: '未使用',
    //   id: 4
    // },
    // {
    //   name: '19D 833 111/112',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'A2',
    //   state: '未使用',
    //   id: 5
    // },
    // {
    //   name: '5TA 823 155B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'B1',
    //   state: '未使用',
    //   id: 6
    // },
    // {
    //   name: '18D 823 105B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'C2',
    //   state: '未使用',
    //   id: 7
    // },
    // {
    //   name: '19D 833 111/112',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'C7',
    //   state: '未使用',
    //   id: 8
    // },
    // {
    //   name: '5TA 823 155B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'B5',
    //   state: '未使用',
    //   id: 9
    // },
    // {
    //   name: '18D 823 105B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'B4',
    //   state: '未使用',
    //   id: 10
    // },
    // {
    //   name: '19D 833 111/112',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'D8',
    //   state: '未使用',
    //   id: 11
    // },
    // {
    //   name: '5TA 823 155B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'G4',
    //   state: '未使用',
    //   id: 12
    // },
    // {
    //   name: '18D 823 105B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'A9',
    //   state: '未使用',
    //   id: 13
    // },
    // {
    //   name: '19D 833 111/112',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'C10',
    //   state: '余卷',
    //   id: 14
    // },
    // {
    //   name: '5TA 823 155B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'D12',
    //   state: '待处理',
    //   id: 15
    // },
    // {
    //   name: '18D 823 105B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'E5',
    //   state: '未使用',
    //   id: 16
    // },
    // {
    //   name: '19D 833 111/112',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'F7',
    //   state: '未使用',
    //   id: 17
    // },
    // {
    //   name: '5TA 823 155B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'D11',
    //   state: '未使用',
    //   id: 18
    // },
    // {
    //   name: '18D 823 105B',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'C12',
    //   state: '待处理',
    //   id: 19
    // },
    // {
    //   name: '19D 833 111/112',
    //   gjh: '11480092301',
    //   zl: '9480',
    //   kuwei: 'A11',
    //   state: '余卷',
    //   id: 20
    // }
    ],
    liaopian: [],
    daisc: [],
    daiscone: [],
    daisctwo:[],
    openjuanliao: [],
    openjuanliaoone: [],
    inx: 0,
    ljh: [],
    wz: [],
    kwz:[],
    ljhx: 0,
    df: true,
    h: [0, 0],
    tantan:false,
    xiala:false,
    yxjl:[false,0],
    // record: [],
    tanchuang:false,
    szinx:0,
    wzw: [false, "隐藏", false],
    show:[false,false,false,false,false]
  },
  show:function(e){
   var arr = e.currentTarget.dataset.data
    var show = this.data.show
for (let i = 0; i < show.length; i++) {
  if(arr === i){
    show[i] = true
  }else{
    show[i] = false
  }
  

}

this.setData({
  show
})
  },
  asd: function (e) {
    this.setData({
      inx: e.currentTarget.dataset.id,
    });
    if (this.data.inx % 2 == 1) {
      this.setData({
        df: false
      })
      // console.log(this.data.df)
    } else {
      this.setData({
        df: true
      })
      // console.log(this.data.df)

    }
    // console.log(e.currentTarget.dataset.id);

  },
  sdd: function (e) {
   var that = this
   var variable = e.currentTarget.dataset.var
// console.log(e.currentTarget.dataset.var)
    // for (var h in this.data.faliao) {
      for (var h in this.data[variable]) {
      if (h == e.currentTarget.dataset.id) {
        var k = h
        // console.log(h)
        // console.log(this.data[variable][h].name)

        wx.navigateTo({
          url: '/pages/lvli/lvli',
          events: {
            // 为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
            acceptDataFromOpenedPage: function(data) {
              // console.log(data)
            },
            someEvent: function(data) {
              // console.log(data)
            }
            
          },
          success: function(res) {
            // 通过eventChannel向被打开页面传送数据

            res.eventChannel.emit('acceptDataFromOpenerPage', { data:that.data[variable][k] })
          }
        })



      }
    }


  },
  sad: function (e) {
    var wz = this.data.wz
    for (var h in this.data.liaopian) {
      if (h == e.currentTarget.dataset.index) {
        for (let i = 0; i < this.data.wz.length; i++) {
          wz[i].tmd = this.data.wz[i].tmd == 1 || this.data.wz[i].tmd == 0.3 ? 0.3 : 0
          if (this.data.liaopian[h].kuwei == this.data.wz[i].wz) {
            wz[i].tmd = 1
          }
        }
        this.setData({
          wz
        })
      }
    }
  },
  handleMovableChange: function (e) {
    // console.log(e.detail.x);
    // console.log(e);
    // if(Math.abs(e.detail.x) >= 10){
    // this.setData({
    //   mox:20
    // })

    // }

  },
  sum:function(e){
    let yx = 0
    let x = new Object
    let k = true
    if (e.length === 0){  
      x.yx = false
      x.yy = 0
      return x
    }
    for (let q = 0; q < e.length; q++) {
      const ele = e[q];
       if (e[0].name !== ele.name){
        k = false
      } else {
        yx = yx + ele.single 
      }
    }
if (k === false){
  x.yx = false
  x.yy = 0
  return x
}else{
  x.yx = true
  x.yy = yx
  return x
}

    // e.forEach(ele => {
     
    // })
console.log(x,yx)

  },
  duoxuan: function (e) {
    // console.log(e)
    var liaopian = this.data.liaopian;
    var values = e.detail.value;
    var choose = [];
    var yx = 0
    // var wz = this.data.wz;
    values.forEach(ele => {
      
    });





    for (let i = 0; i < liaopian.length; i++) {
      for (let j = 0; j < values.length; j++) {
        if (i == values[j]) {
          liaopian[i].checked = true
          this.setData({
            [liaopian[i].checked]: true
          })
          choose = choose.concat(liaopian[i])
          // break
        }else{
          liaopian[i].checked = false
          this.setData({
            [liaopian[i].checked]: false
          })

        }

      }

    }

    // wz.forEach(element => {
    //   element.tmd = element.tmd == 1 || element.tmd == 0.3 ? 0.3 : 0
    // });
    // for (let j = 0; j < choose.length; j++) {
    //   const element = choose[j];
    //   for (let i = 0; i < this.data.wz.length; i++) {
    //     if (choose[j].kuwei == this.data.wz[i].wz) {
    //       wz[i].tmd = 1
    //     }
    //   }
    // }

var xy = this.sum(choose)
// console.log(xy)


    this.setData({
      daisc: choose,
      "yxjl[0]":xy.yx,
      "yxjl[1]":xy.yy,
      // wz
    })
    // console.log(choose, liaopian, this.data.daisc,values)
    this.weizhi()
  },
  weizhi: function () {
    var daisc = this.data.daisc
    var wz = this.data.wz
    wz.forEach(element => {
      element.tmd = element.tmd == 1 || element.tmd == 0.3 ? 0.3 : 0
    });
    for (let j = 0; j < daisc.length; j++) {
      for (let i = 0; i < wz.length; i++) {
        if (daisc[j].kuwei == wz[i].wz) {
          wz[i].tmd = 1
        }
      }
    }
    this.setData({
      wz
    })
  },
  saoma:function(){
    var that = this
    wx.scanCode({
      onlyFromCamera: true,
      success (res) {
        let txt =res.result.replace(/[^A-Za-z0-9]/ig,"")
       that.gjh(txt)


      },
      error(e){
// console.log(e)
      }
    })
  },
  gjh:function(e){
    // console.log(e,this.data.faliao)

    if(e.length > 13 || e.length < 4){
      let ke = "钢卷号条码有误，请重试！"
      this.setData({
        modalName: 'Modal',
        coty:ke
      })
      return
    }

   let q = false;
    this.data.faliao.forEach(ele => {
      // console.log(ele)
      if(ele.gjh === e){
        // console.log("找到的钢卷号" ,ele);
        q = true;
        // break
        this.setData({
          record: ele,
          modalName: 'DialogModal2',
          tanchuang: true
        })
      }

    });

    if (q === false){
      let ke = "没有此待收卷料，请重新输入或扫码！"
      this.setData({
        tanchuang: false,
        modalName: 'Modal',
        coty:ke
      })
    }
  },
  change: function (e) {
    var k = e.detail.value
    var ljh = this.data.ljh
    var liaopian = this.data.liaopianone
    var ak = []
    var ab = []
    var wz = this.data.wz
    wz.forEach(element => {
      if (element.tmd !== 0) {
        element.tmd = 0.3
      }
    });


    liaopian.forEach(element => {
      // element.checked = false
      if (element.name == ljh[k]) {


        ab.push(element)
        ak.push(element.kuwei)
      } else {
        if (ljh[k] === '全部') {
          ak.push(element.kuwei)
        }
      }
    })

    if (ljh[k] === '全部') {
      ab = this.data.liaopianone
    }

    ak.forEach(ele => {
      wz.forEach(element => {
        if (ele == element.wz) {
          element.tmd = 1
        }
      });

    });
    ab.forEach(element => {
      element.checked = false
    });

    this.setData({
      ljhx: e.detail.value,
      wz,
      liaopian: ab,
      'wzw[2]':false
    })


    // console.log(this.data.liaopian)
  },
  tiaozhuan: function () {
  
    var that = this
    wx.navigateTo({
      url: '/pages/demo/demo',
      events: {
        // 为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
        tpdate: function(data) {
          // console.log(data)
   let i = getApp() 
          i.globalData.juanliao.push(data)
          that.chushihua(i.globalData.juanliao)
          wx.showToast({
            title: '添加成功',
          })
        },
        apdate:function(data){
          that.setData({
            szinx:data
          })
        }
      },
      success: function(res) {
        // 通过eventChannel向被打开页面传送数据
        res.eventChannel.emit('accept',that.data.szinx)
      }
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  gaodu: function (e) {
    // console.log(e)
  },
  kuweichushihua:function(){
    var liaopian = this.data.liaopianone
    var wz = []
    var kwz = []
    // var liaopian = this.data.liaopian
    for (let i = 1; i < 106; i++) {
      if (i < 12) {
        wz = wz.concat({
          wz: 'A' + i,
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 15 && i < 26) {
        wz = wz.concat({
          wz: 'B' + (i - 15),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 30 && i < 45) {
        wz = wz.concat({
          wz: 'C' + (i - 30),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 45 && i < 60) {
        wz = wz.concat({
          wz: 'D' + (i - 45),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 60 && i < 76) {
        wz = wz.concat({
          wz: 'E' + (i - 60),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 75 && i < 91) {
        wz = wz.concat({
          wz: 'F' + (i - 75),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 90 && i < 104) {
        wz = wz.concat({
          wz: 'G' + (i - 90),
          ys: '#64dc64',
          tmd: 1
        })
      } else {
        wz = wz.concat({
          wz: ' ',
          ys: '#64dc64',
          tmd: 0
        })
      }
    }
    for (let i = 0; i < liaopian.length; i++) {
      for (let j = 0; j < wz.length; j++) {
        if (liaopian[i].kuwei === wz[j].wz) {
          if (liaopian[i].state === '待处理') {
            wz[j].ys = '#ff8c00'
          } else if (liaopian[i].state === '余卷') {
            wz[j].ys = '#1e90ff'
          } else {
            wz[j].ys = '#006400'
          }


        }

      }

    }
    wz.forEach(ele => {
      if(ele.ys === '#64dc64'&& ele.wz !==' '){
        kwz.push(ele.wz)
      }
    });
    this.setData({
      wz,kwz
    })
    
    console.log(liaopian)
    return liaopian
  },
  huoquqd:function () {
    //获取卷料清单
wx.cloud.callFunction({
  name:'make',
  data:{
    a:'已使用'
  }
}).then(res =>{
//  console.log(res)
  res.result.data.data.forEach(element => {
    element.record[0].time=dayjs(element.record[0].time).format("YYYY-MM-DD HH:mm:ss")
  });
  // let abc = res.result.data.data
this.chushihua(res.result.data.data)
this.setData({
  xiala:false
})
})
  },
chushihua:function (a) {
  let i =  getApp();
  i.globalData.juanliao = a
  var faliao = []
  var liaopianone = []
var daiscone = []

 faliao = this.fenlei(i.globalData.juanliao,"运输中")
 liaopianone = this.fenlei(i.globalData.juanliao,"未使用","余卷","待处理")
 daiscone =this.fenlei(i.globalData.juanliao,"拆包中")
var openjuanliao = this.fenlei(i.globalData.juanliao,"正在生产卷料")[0].pfsc
console.log(openjuanliao)
 this.setData({
   liaopianone
 })

// i.globalData.juanliao.forEach(element => {
//   if(element.state === "运输中")
// });
    var liaopian = this.kuweichushihua()
    // -------------------------------------------------------------------------
    var ljh = ['全部']
    for (let i = 0; i < liaopian.length; i++) {
      let flag = true
      for (let j = 0; j < ljh.length; j++) {
        if (liaopian[i].name == ljh[j]) {
          flag = false
          break
        }
        // liaopian[i]['isTouchMove'] = false //默认隐藏删除按钮
      }
      if (flag) {
        ljh.push(liaopian[i].name)
      }
    }
    console.log(i.globalData.juanliao)
    this.setData({
      faliao,
      liaopianone,
      liaopian,
      daiscone,
      openjuanliao,
      ljh
    })

// console.log(faliao,liaopianone)
     console.log(i.globalData.juanliao,this.data)
},
  fenlei: function (y,k,e,f) {
    let arr = []
    y.forEach(ele => {
      if (ele.state === k||ele.state === e||ele.state === f) {
       arr.push(ele)
      }
    });
    return arr
  },
  top : function(e){
// console.log(e)
  },
  onLoad: function (options) {

this.huoquqd()
 



    let gd = wx.getSystemInfoSync().windowHeight;
    let kd = wx.getSystemInfoSync().windowWidth;
    gd -= 50;
    // console.log(gd, kd);
    this.setData({
      'h[0]': gd * 750 / kd - 35,
      'h[1]': gd - 270
      // 'h[1]':gd*750/kd-570
    });
    // ---------------------------------------------------------------





  },
  shua: function (res) {
    this.setData({
      // bbaa:res.value
     xiala:false

    })
    // console.log(res)
  },



  xshi: function () {
    var wz = this.data.wz
    wz.forEach(element => {
      if (element.tmd !== 0) {
        element.tmd = 1
      }
    });
    this.setData({
      wz
    })
    this.ycang()

  },
  quanxuan: function () {
    var liaopian = this.data.liaopian
    var daisc = this.data.daisc
    for (let i = 0; i < liaopian.length; i++) {
      liaopian[i].checked = (!this.data.wzw[2])

    }
    if (this.data.wzw[2] === false) {
      daisc = liaopian
    } else {
      daisc = []
    }

    var xy = this.sum(daisc)
    this.setData({
      daisc,
      liaopian,
      "yxjl[0]":xy.yx,
      "yxjl[1]":xy.yy,
      'wzw[2]': (!this.data.wzw[2])
    })



    // this.setData({
    //   liaopian
    // })
    this.weizhi()
    // console.log(this.data.liaopian, this.data.daisc,this.data.liaopianone)
  },
  queding:function(){
//     var bb = [];
//     var cc = [];
 
//         this.data.liaopian.forEach(elc=>{
//           this.data.daisc.forEach(ele=>{
//           if(ele.kuwei == elc.kuwei){
//             bb.push(elc)
//           }else{
//             cc.push(elc)
//           }
//         })
//       })

//       this.setData({  daiscone:bb})     
// this.setData({

//   liaopian:cc
// })
var liaopian = this.data.liaopian
var daisc = this.data.daisc
var daiscone = this.daiscone
var wz = this.data.wz
var liaopianone = this.data.liaopianone
if(daisc.length === 0){
  return
}

if( this.data.wzw[2] === true ){ 

  liaopian = []
}else{
for (let i = liaopian.length - 1; i >-1 ; i--) {
  for (let j = daisc.length - 1; j >-1 ; j--) {
   if(liaopian[i].kuwei == daisc[j].kuwei){
     this.shanchu(liaopian,'kuwei',liaopian[i].kuwei)
   }
    
  }
}
}
var id = []
var ar = getApp()
daisc.forEach(ele => {
id.push({_id:ele._id})
ele.record.push({ zt: '拆包中', time: this.timefun(false), address: '开始拆包准备取样送测，操作人：'+ar.globalData.yh_name })
ele.state = "拆包中"  
});

// console.log(id)

const db = wx.cloud.database()
const _ = db.command
db.collection('mian').where(_.or(id))
.update({
  data:{
    state:"拆包中",
    record:_.push({ zt: '拆包中', time: this.timefun(true), address: '开始拆包准备取样送测，操作人：'+ar.globalData.yh_name }),
  }
})
// .get().then(res=>{
//   console.log(res.data)
// })








console.log(liaopianone,daisc)

// if(liaopianone.length === daisc.length){
//   // this.setData({
//   //   modalName:'DialogModal1',
//   //   coty:"已选卷料确定出库？",
//   //   tantan:false
//   // })
//     console.log('完了',liaopianone.length,daisc.length)
//   liaopianone = []

// }else{
for (var i = liaopianone.length - 1; i >= 0; i--) {
	for (var j = daisc.length - 1; j >= 0; j--) {
    if(liaopianone[i].kuwei === daisc[j].kuwei){
      this.shanchu(liaopianone,'kuwei',liaopianone[i].kuwei)
    }
  }
}
// }
daisc.forEach(element => {
  element.checked = false
});

console.log(liaopianone)
this.setData({
  liaopian,
  daiscone:this.data.daiscone.concat(daisc),
  wz,
  liaopianone,
  'wzw[2]':false
})

this.kuweichushihua()

wx.showToast({
  title: '出库成功',
  icon: 'success',
  duration: 500
})

  },
  shanchu: function(a,b,c){
    var d 
    for (var i = 0; i < a.length; i++) {
      if(a[i][b] == c){
       d = a.splice(i,1)
      //  console.log(d)
      break
      }
    }
    return d
  },
  ycang: function (e) {

    if (this.data.wzw[0] == false) {
      this.setData({
        "wzw[0]": true,
        "wzw[1]": "显示",
        "h[1]": this.data.h[1] + 205
      })
    } else {
      this.setData({
        "wzw[0]": false,
        "wzw[1]": "隐藏",
        "h[1]": this.data.h[1] - 205
      })
    }
    // console.log(e)
    // this.xshi()
  },
  hideModal : function(){
    // modalName=='DialogModal2'
    this.setData({
      modalName:'',
      tantan:false,
      tantantxt:''
    })
  },
  hide : function(e){
    var that = this
    // modalName=='DialogModal2'
var id = e.currentTarget.dataset.id
if (id === "X"){
    this.setData({
      modalName:''
    })  
}else if(id === "手选库位"){
  // modalName=='RadioModal'
  this.setData({
    tantan:true,
    modalName:'DialogModal1',
    tanxan:'请输入库位号：'
  })

}else if(id === "扫码入库"){
  wx.scanCode({
    onlyFromCamera: true,
    success (res) {
      // res.result
      let q = false
      let ku = ''
      that.data.kwz.forEach(ele => {
        if(ele === res.result){
          q = true
          ku =  "是否选择放入 " + ele +" 库位？"
          that.setData({
            modalName:'DialogModal1',
            coty:ku,
            ku:ele
          })
        }
      });
      if (q === false){
        ku = "此库位已有卷料，请重新选择！"
        that.setData({
          modalName:'DialogModal1',
          coty:ku
        })
      }
    }
  })

}


    // console.log(e)

  },
  arrd:function (a,b,c,d,e) {
    for (let i = 0; i < a.length; i++) {
      const element = a[i];
      if (a[i][b] === c){
        a[i][d] = e
        return a
      }
    }
  },
  rukucaozuo:function(e){


    var that = this
    var id = e.currentTarget.dataset.id
    if (id === "确定"&&this.data.tantan === false){
    if(this.data.coty === "此库位已有卷料，请重新选择！"){
      this.setData({
      modalName: 'DialogModal2'
      })
    }else if(this.data.coty === "已选卷料确定出库？"){

    }else{
      var record = this.data.record
      var ku = this.data.ku
      var i = getApp();
      
      // console.log(typeof(id),id)
      const db = wx.cloud.database()
      const _ = db.command
      // const todo = db.collection('mian').doc(id)
      // luru.yh_name = i.globalData.yh_name
      
      db.collection('mian').doc(record._id).update({
        // data 传入需要局部更新的数据
        data: {
          // 表示将 done 字段置为 true
          kuwei:ku,
          record:_.push({ zt: '未使用', time: that.timefun(true), address: '到达开卷场地，卷料放在'+ku+'库位，操作人：'+i.globalData.yh_name }),
          state:'未使用'
        },
        success: function(res) {
          // console.log(res)
          that.setData({
            modalName:'Modal',
            coty:'签收成功！'
          })
        let juanliao = i.globalData.juanliao
        // console.log(juanliao,that.data.record)
        for (let j = 0; j < juanliao.length; j++) {
          const element = juanliao[j];
          
        
          // juanliao.forEach(element => {
            if(element._id === record._id){
              element.kuwei = ku
              // element.record = record.record.push({ zt: '未使用', time: that.timefun(false), address: '到达开卷场地，卷料放在'+ku+'库位，操作人：'+i.globalData.yh_name })
              element.record.push({ zt: '未使用', time: that.timefun(false), address: '到达开卷场地，卷料放在'+ku+'库位，操作人：'+i.globalData.yh_name })              
              element.state = '未使用'
              break
            }
          // });
        }
        // console.log(juanliao)
        that.chushihua(juanliao)
    //   setTimeout(() => {
    //  that.huoquqd()
    //   }, 20000);
          // setTimeout(
         
         
          // ,5000)

        }
      })

    }
  }
  else if(id === "取消"&&this.data.tantan === false){
    this.setData({
      modalName: 'DialogModal2'
    })


  }else if(id === "确定"&&this.data.tantan === true){
if(this.data.tanxan === "请输入钢卷号："){
  that.gjh(this.data.tantantxt)
  this.setData({
    tantantxt:''
  })

}else if(this.data.tanxan === "请输入库位号："){
        // res.result
        let q = false
        let ku = ''
        that.data.kwz.forEach(ele => {
          if(ele === that.data.tantantxt){
            q = true
            ku =  "是否选择放入 " + ele +" 库位？"
            that.setData({
              modalName:'DialogModal1',
              coty:ku,
              ku:ele,
              tantan:false
            })
          }
        });
        if (q === false){
          ku = "此库位已有卷料，请重新选择！"
          that.setData({
            modalName:'DialogModal1',
            coty:ku,
            tantan:false
          })
        }
}
  }else if(id === "取消"&&this.data.tantan === true){
    if(this.data.tanxan === "请输入钢卷号："){
      this.setData({ 
        modalName:'',
        tanxan:'',
        tantan:false,
        tantantxt:''
      })

    }

  }
  },
  ydfz:function(e){
// console.log(e.detail.value)
this.setData({
  tantantxt:e.detail.value
})

  },
  tanchuang:function(){
    // this.setData({
    //   // modalName:'DialogModal2'
    //   modalName:'RadioModal'
      
    // })
//     var i = getApp()
// i.globalData.juanliao


    
// var tan
// const db = wx.cloud.database()
// var ab = dayjs(Date()).format("YYYY-MM-DD HH:mm:ss")
// var kk = this.timefun(false)
// var ka = this.timefun(true)
// console.log(db.serverDate(),Date(),ab,kk,ka)
this.setData({
  tantan:true,
  modalName:'DialogModal1',
  tanxan:'请输入钢卷号：'
})




  },
  timefun:function(a) {
    const db = wx.cloud.database()
    if (a === true){
      return db.serverDate()
    }else if (a === false){
      return Date()
    }
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
// console.log("xianshi")
// this.huoquqd()
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },

})




