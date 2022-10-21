// pages/ceshi/ceshapp.js
var app = getApp()
var dayjs = require('../../miniprogram_npm/miniprogram_npm/dayjs/index')
const wx2 = require('../../utils/request.js') //添加引用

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
    // faliao: [],




    liaopianone: [
    ],
    // liaopian: [],
    daisc: [],
    // daiscone: [],
    daisctwo: [],
    // openjuanliao: '',
    openjuanliaoone: [],
    jiazai:false,
    inx: 0,
    inxt: 0,
    ljh: [],
    wz: [],
    kwz: [],
    ljhx: 0,
    h: [0, 0,0,0],
    tantan: false,
    xiala: false,
    yxjl: [false, 0],
    // record: [],
    tanchuang: false,
    szinx: 0,
    tuiliao: false,
    wzw: [false, "隐藏", false],
    show: [false, false, false, false, false],
    states:false,
    yidong:false
  },
  show: function (e) {
    var arr = e.target.dataset.data
    var fa = e.target.dataset.var
    var variable = this.data[fa]
    // var daiscone = this.data.daiscone

    // for (let i = 0; i < variable.length; i++) {
    //   if(arr === i){
    //     variable[i].arr = true
    //   }else{
    //     variable[i].arr = false
    //   }
    //   // console.log(e)
    // }
    variable = app.show(variable, arr)
console.log(variable)
    this.setData({
      [fa]: variable
    })
  },
  faliaoshanchu: function (e) {
    console.log(e)
    var id = this.data.faliao[e.target.dataset.data]._id
    var that = this
    var faliao = this.data.faliao
    wx2.requestSync(
      app.globalData.url+"deleteMian",
       {
        id:id
      }, null,'GET').then(res=>{
        if(res.data === 1){
        //   wx.navigateBack({
        //     delta: 1
        // })
       
        faliao.splice(e.target.dataset.data,1)
        this.setData({
          faliao
        })
        wx.showToast({
          title: '删除成功',
          icon: 'success',
          duration: 2000
        })
          // const eventChannel = that.getOpenerEventChannel()
          // eventChannel.emit('acceptDataFromOpenedPage', {data: id,juan:that.data.juan});
        }else{
          wx.showToast({
            title: '删除失败',
            icon: 'error',
            duration: 2000
          })
        }
        console.log(res)
      })
  },
  slideButtonTap: async function (e) {
    // var ar = getApp()
    var f = e.currentTarget.dataset.data
    var that = this
    var daiscone = that.data.daiscone
    var openjuanliao = that.data.openjuanliao
    var liaopianone = that.data.liaopianone
    // const db = wx.cloud.database()
    // const _ = db.command
    if(e.detail.index){
    xuanzeshengchan(e.currentTarget.dataset.data)
    }else{
      
    chehui()
    }
   async function chehui(params) {

      // console.log("撤回哦")
      // daiscone[f].record
      var zt
      var kk
      var gjh
      // console.log(daiscone[f].record[1].address)
      for (let i = daiscone[f].record.length; i > 0 ; i--) {
        const ele = daiscone[f].record[i-1].address;
        if (ele.indexOf("卷料放在")>0&&daiscone[f].record[i-1].zt==="余卷") {
          kk = ele.match(/[a-g]\d{1,2}/gi)
          zt = "余卷"
          console.log(kk[0])
          break
        }else if(ele.indexOf("卷料放在")>0&&daiscone[f].record[i-1].zt==="未使用"){
          kk = ele.match(/[a-g]\d{1,2}/gi)
          zt = "未使用"
          console.log(kk[0])
          break
        }
        // console.log(ele)
      }
      // console.log(kk,zt)
     console.log(that.data.kwz.indexOf(kk[0]),zt,kk) 
    //  console.log(that.data.kwz.indexOf("A2")) 
    if (that.data.kwz.indexOf(kk[0])>=0) {
      let ree = await wx.showModal({
        // title: '提示',
        content: '是否撤回至库位'+kk[0]+'？',
        cancelText: '否',
        confirmText: '是',
        // editable:true,
        // placeholderText:'请输入'
      })
      console.log(ree)
      if (ree.confirm) {
        console.log('用户点击确定')
      } else if (ree.cancel) {
        console.log('用户点击取消')
        return
      }
    }else{
      wx.showToast({
        title: '原库位被占无法撤回！',
        icon:'none'
      })
      return
    }
    wx2.requestSync( //NO.4
      app.globalData.url+"updateMian",
      {
        _id: daiscone[f]._id,
        kuwei: kk[0],
        gjh: daiscone[f].gjh,
        // record: [{ zt: '生产中', time: '', address: '正在生产中，操作人：' + app.globalData.yh_name }],
        state: zt
      }, null, 'POST').then(rea => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
        console.log("成功",rea)
    if (rea.data) {

        wx.showToast({
          title: '撤回成功！',
          icon:'success'
        })
      
    } else {
      return
    }
        daiscone[f].arr = undefined
        daiscone[f].kuwei = kk[0],
        daiscone[f].state = zt
        console.log(that.data.openjuanliao)
        that.shanchu(daiscone,"_id",daiscone[f]._id)
        that.setData({
          // liaopianone,
          daiscone
        })
      }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
        console.log("error:" + res);
        wx.showToast({
          title: '系统出错。',
          icon:'error'
        })
      })
  return
      db.collection('mian').where({
        gjh:daiscone[f].gjh
      }).count().then(res=>{
console.log(res)
        if (res.total) {


        
      db.collection('mian').where({
        gjh:daiscone[f].gjh
      }).get().then(res=>{
         wx2.requestSync( //NO.4
          app.globalData.url+"updateMian",
          {
            _id: daiscone[f]._id,
            kuwei: res.data[0].kuwei,
            gjh: daiscone[f].gjh,
            // record: [{ zt: '生产中', time: '', address: '正在生产中，操作人：' + app.globalData.yh_name }],
            state: res.data[0].state
          }, null, 'POST').then(rea => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
            console.log("成功",rea)
        if (rea.data) {
          db.collection('mian').where({
            gjh:daiscone[f].gjh  
          }).remove().then(a=>{
            wx.showToast({
              title: '撤回成功！',
              icon:'success'
            })
          })
        } else {
          return
        }
            daiscone[f].arr = undefined
            // daiscone[f]._id = undefined
            // daiscone[f].record.push({ zt: '生产中', time: that.timefun(false), address: '正在生产中，操作人：' + app.globalData.yh_name })
            daiscone[f].kuwei = res.data[0].kuwei
            daiscone[f].state = res.data[0].state
            console.log(that.data.openjuanliao)
            // openjuanliao.push(daiscone[f])
            // liaopianone = liaopianone.concat(that.shanchu(daiscone,"_id",daiscone[f]._id))

            that.shanchu(daiscone,"_id",daiscone[f]._id)
            that.setData({
              // liaopianone,
              daiscone
            })
          }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
            console.log("error:" + res);
            wx.showToast({
              title: '系统出错。',
              icon:'error'
            })
          })
        console.log(res,res.data[0].kuwei)
      })
        } else {
          wx.showToast({
            title: '无法撤回！',
            icon:'error'
            
          })
        }

      })

    }
  async function xuanzeshengchan(f) {
      // var that = this
    // var openjuanliao = that.data.openjuanliao
    // var f = e.currentTarget.dataset.data
    console.log(e, f)

 await wx.request({
      url: app.globalData.url+"getMian",
      data:{
        key:"_id",
        value:daiscone[f]._id,
        op:"="
      },
      method:"GET",
     success:function(res){
       abc(!res.data[0].qualified.good,daiscone[f].state,res.data[0].state)
        console.log(res)
        }
      // method:_method,
//       success:function(res){
//       if(res.statusCode === 200){
//         res.data[0].qualified.good
//       }
// console.log(res)
//       }
    })
// console.log(abc)
// await wx2.requestSync(
//   app.globalData.url+"getMian",
//   {
//     key:"_id",
//     value:daiscone[f]._id,
//     op:"="
//   },null,'GET').then(res=>{
    
//   })
    }
    
async function abc (a,b,c){
console.log('传参',a)
if(b!==c){
  that.setData({
    modalName: 'Modal',
    coty: '请刷新试试看!'
  })
  return
} 
if(a){
  that.setData({
    modalName: 'Modal',
    coty: '卷料未出实验报告!'
  })
  return
}
    let ree = await wx.showModal({
      // title: '提示',
      content: '卷料规格是否合格？',
      cancelText: '不合格',
      confirmText: '合格',
      // editable:true,
      // placeholderText:'请输入'
    })
    console.log(ree)
    if (ree.confirm) {
      console.log('用户点击确定')
    } else if (ree.cancel) {
      console.log('用户点击取消')
      return
    }
// return
await wx2.requestSync( //NO.4
  app.globalData.url+"updateMian",
  {
    _id: daiscone[f]._id,
    kuwei: "",
    gjh: daiscone[f].gjh,
    record: [{ zt: '生产中', time: '', address: '正在生产中，操作人：' + app.globalData.yh_name }],
    state: '生产中'
  }, null, 'POST').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
    console.log("成功",res)
    // let p = new Promise((resolve,reject) => {setTimeout(reject, 5000);});

    daiscone[f].arr = undefined
    // daiscone[f]._id = undefined
    daiscone[f].record.push({ zt: '生产中', time:Date(), address: '正在生产中，操作人：' + app.globalData.yh_name })
    daiscone[f].state = '生产中'
    console.log(that.data.openjuanliao)
    // openjuanliao.push(daiscone[f])
    openjuanliao = openjuanliao.concat(that.shanchu(daiscone,"_id",daiscone[f]._id))
    console.log()
    console.log(daiscone,openjuanliao)

    // that.dandushuaxi()
    // var dada = app.chaojifenlei("order/getProducing",'','')
    // console.log(dada)
    that.setData({
      openjuanliao,
      daiscone
    })


  }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
    console.log("error:" + res);
    wx.showToast({
      title: '系统出错。',
      icon:'error'
    })
  });
    }
   
  },
  stop: async function (e) {
    // var app. = getApp()
    var that = this
    // const db = wx.cloud.database()
    // const _ = db.command
    let inx = e.detail.index
    let f = e.target.dataset.data
    let openjuanliao = this.data.openjuanliao
    // var escjuan = openjuanliao.splice(f,1)
    var escjuan = openjuanliao.slice(f, f + 1)
    escjuan[0].arr = undefined

    //  this.setData({
    //   openjuanliao
    // })
    if (inx === 0) {//置顶
      escjuan[0].arr = false
      escjuan[0].arr = undefined
      console.log("置顶", escjuan[0])
          wx.request({
      url: app.globalData.url+"order/topProducing",
      data:{
        id:escjuan[0]._id
      },
      method:"GET",
      // method:_method,
      success:function(res){
        if(res.data === 1){
        console.log(res)
        var openjuanliao = that.data.openjuanliao
        openjuanliao.splice(f, 1)
        openjuanliao.unshift(escjuan[0])
        app.globalData.openjuanliao = openjuanliao
        that.setData({
          openjuanliao
        })
        console.log(app.globalData.openjuanliao)
                }else{
                  console.log('失败') 
                }
      }
    })



      return
      db.collection('mian').where({ _id: _.eq("notdelete") })
        .update({
          data: {
            pfsc: _.pull({ _id: escjuan[0]._id })
          },
          success: function (res) {

            console.log(res)
            db.collection('mian').where({ _id: _.eq("notdelete") })
              .update({
                data: {
                  pfsc: _.unshift(escjuan[0])
                },
                success: function (res) {
                  console.log(res)
                  var openjuanliao = that.data.openjuanliao
                  openjuanliao.splice(f, 1)
                  openjuanliao.unshift(escjuan[0])
                  app.globalData.openjuanliao = openjuanliao
                  that.setData({
                    openjuanliao
                  })
                  console.log(app.globalData.openjuanliao)
                }
              })

          }
        })          // console.log(e)

    } else if (inx === 1) {//退料

      //   db.collection('mian').where({_id:_.eq("notdelete")})
      //   .update({
      //     data:{
      //       pfsc:_.pull({_id:escjuan[0]._id})
      //     },
      //     success: function(res) {

      //       var liaopian = that.data.liaopian
      //       escjuan[0].state = "余卷"
      //       // escjuan[0].kuwei = "C4"
      //       escjuan[0].record.push({ zt: '余卷', time: that.timefun(false), address: '，操作人：'+app.globalData.yh_name })

      //     db.collection('mian').add({
      //     data:escjuan[0],
      //     success:function(res){
      //         var liaopianone = that.data.liaopianone
      //     console.log("新增成功")
      //           liaopianone.push(scjuan[0])
      //       that.setData({
      //         liaopianone
      //       })
      // }
      // })    
      //     }})

     await wx.request({
        url: app.globalData.url+"getMian",
        data:{
          key:"_id",
          value:escjuan[0]._id,
          op:"="
        },
        method:"GET",
       success:function(res){
         fuabc(escjuan[0].state,res.data[0].state)
          console.log(res)
          }

      })
async function fuabc (a,b) {
  console.log(a,b)
  if(a !== b){
    that.setData({
      modalName: 'Modal',
      coty: '请刷新试试看!'
    })
    return
  }else{
    that.setData({
      txtone: "退料钢卷详细信息",
      record: escjuan[0],
      modalName: 'DialogModal2',
      tanchuang: true,
      tuiliao: true,

    })
  }
}

      console.log(escjuan)

      console.log("退料", this.data.tuiliao)

    }



    console.log(e)
  },
  asd: async function (e) {
    // this.huoquqd()
    console.log(this.data.openjuanliao,e.currentTarget.dataset.id)
    
    // var openjuanliao = this.data.openjuanliao
    // this.data.openjuanliao = app.globalData.openjuanliao
    var openjuanliao = this.data.openjuanliao
    var daiscone = this.data.daiscone
    this.setData({
      inx: e.currentTarget.dataset.id,
    });
    if (e.currentTarget.dataset.id !== 2 && openjuanliao !== undefined) {//复位滑动框
      openjuanliao.forEach(ent => {
        ent.arr = false
      });
      daiscone.forEach(ele => {
        ele.arr = false
      });
      this.setData({
        openjuanliao,
        daiscone
      });
    }
    var dada 
    if (e.currentTarget.dataset.id === 0) {
      dada = await app.chaojifenlei("getMian", "=", "运输中")
      console.log(dada)
      var faliao = dada.res
      this.setData({
        faliao,
        jiazai:dada.jiazai
      })
    }else if(e.currentTarget.dataset.id === 1){
    dada = await app.chaojifenlei("getMian","=","未使用") 
    var liaopianone = dada.res 
    dada = await app.chaojifenlei("getMian","=","余卷") 
    liaopianone = liaopianone.concat(dada.res)
    dada = await app.chaojifenlei("getMian","=","待处理") 
    liaopianone = liaopianone.concat(dada.res)
    var ljh = this.xuanzelist(liaopianone)
    this.kuweichushihua(liaopianone)
    var view = await this.scrollview('.coont')
    console.log(view)
    var view1 = await this.scrollview('#biaotou1')
    var view2 = await this.scrollview('.weizhidahezi')
    // console.log(view2,"位置大盒子")   
    console.log(view1,'全选确认')
    if (!this.data.box) {
      this.setData({
        box:view1.top - view.top - view.height,
        box1:view1.top + view1.height
      })
    }
    var box = (view1.top - view.top - view.height) * this.data.wid
    this.setData({
      liaopianone,
      liaopian:liaopianone,
      ljh,
      "h[1]":(this.data.gd - view1.top -view1.height) * this.data.wid    
      // wz
    })
    app.globalData.juanliao = liaopianone
    }else if(e.currentTarget.dataset.id === 2 ||e.currentTarget.dataset.id === 3){
    try {
    dada = await app.chaojifenlei("order/getProducing","=","生产中") 
    console.log(dada)
    var openjuanliao = dada.res      
    } catch (error) {
      this.setData({
        openjuanliaojiazai:true
      })
    }
    try {
    dada = await app.chaojifenlei("getMian","=","已送测") 
    var daiscone = dada.res  
    dada = await app.chaojifenlei("getMian","=","拆包中") 
    daiscone = daiscone.concat(dada.res)
  } catch (error) {
    this.setData({
      daisconejiazai:true
    })
  }
    this.setData({
      openjuanliao,
      daiscone
    })
    app.globalData.openjuanliao = openjuanliao
    }


  },

  sdd: function (e) {
    var that = this
    var variable = e.currentTarget.dataset.var
    if (variable === "openjuanliao") {
      var juan = "juan"
    } else {
      var juan = undefined
    }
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
            acceptDataFromOpenedPage: function (data) {
              console.log(data)
              // for (var ne in this.data[data.juan]) {
              //   if(ne._id === data.data){
              //   }
              // }

              var juju = that.data[data.juan]
              for (let ne = 0; ne < juju.length; ne++) {
                // const element = array[ne];
                if (juju[ne]._id === data.data) {
                  juju.splice(ne, 1)
                  break
                }
              }
              that.setData({
                [data.juan]: juju
              })
              that.kuweichushihua()
            },
            someEvent: function (data) {
              // console.log(data)
            }

          },
          success: function (res) {
            // 通过eventChannel向被打开页面传送数据

            res.eventChannel.emit('acceptDataFromOpenerPage', { data: that.data[variable][k], juan: variable })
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
  sum: function (e) {
    let yx = 0
    let x = new Object
    let k = true
    if (e.length === 0) {
      x.yx = false
      x.yy = 0
      return x
    }
    for (let q = 0; q < e.length; q++) {
      const ele = e[q];
      if (e[0].name !== ele.name) {
        k = false
      } else {
        yx = yx + ele.single.shengyu
      }
    }
    if (k === false) {
      x.yx = false
      x.yy = 0
      return x
    } else {
      x.yx = true
      x.yy = yx
      return x
    }

    // e.forEach(ele => {

    // })
    console.log(x, yx)

  },
  duoxuan: function (e) {
    // console.log(e)
    var liaopian = this.data.liaopian;
    var values = e.detail.value;
    console.log(e.detail.value, this.data.daiscone)
    var choose = [];
    var yx = 0
    // var wz = this.data.wz;
    // values.forEach(ele => {

    // });




console.log(values.length)
    for (let i = 0; i < liaopian.length; i++) {
      // if (values.length) {
        
      // }
      for (let j = 0; j < values.length; j++) {
        if (i == values[j]) {
          // liaopian[i].checked = true
          console.log(i,values[j],"对比")
          // this.setData({
          //   [liaopian[i].checked]: true
          // })
          choose = choose.concat(liaopian[i])
          // break
        } else {
          // liaopian[i].checked = false
          // this.setData({
          //   [liaopian[i].checked]: false
          // })

        }

      }

    }
console.log(liaopian)
    var xy = this.sum(choose)
    // console.log(xy)


    this.setData({
      // liaopian,
      daisc: choose,
      "yxjl[0]": xy.yx,
      "yxjl[1]": xy.yy,
      // wz
    })
    // console.log(choose, liaopian, this.data.daisc,values)
    this.weizhi()
  },
  yidong:function(){
    
    var wz = this.data.wz
    if (this.data.yidong) {
      this.kuweichushihua()
      this.setData({
        yidong:false,
        states:false
      })
      return
    }
    wz.forEach(element => {
      if (element.tmd !== 0&&element.ys === "#64dc64") {
        element.tmd = 1
      }else if(element.tmd !== 0&&element.tmd===0.3){
        element.tmd = 0.2
      }
    });
    wx.showToast({
      title: '请选择需要移动的目标库位！',
      icon:'none',
      duration:1000
    })
    this.setData({
      wz,
      yidong:true
    })
  },
  jiaodian:function (e) {
    console.log(e)
  },
  weizhi: function () {
    var daisc = this.data.daisc
    var wz = this.data.wz
    if(daisc.length ===0&&this.data.ljhx ==0){
      wz.forEach(element => {
        element.tmd = element.tmd === 1 || element.tmd === 0.3 ? 1 : 0
      }); 
    }else{
      wz.forEach(element => {
      element.tmd = element.tmd === 1 || element.tmd === 0.3 ? 0.3 : 0
    });    
    }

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
  saoma: function () {
    if(!app.quanxianyanzhen(64)){
      console.log("无权限")
    return   
    }
    var that = this
    wx.scanCode({
      onlyFromCamera: true,
      success(res) {

        // let txt =res.result.replace(/[^A-Za-z0-9]/ig,"")
        let txt = app.erweima(res.result)
        console.log(txt)
        that.gjh(txt.coilnumber)
      },
      error(e) {
        // console.log(e)
      }
    })
  },
  gjh: function (e) {
    // console.log(e,this.data.faliao)

    if (e.length > 15 || e.length < 4) {
      let ke = "钢卷号条码有误，请重试！"
      this.setData({
        modalName: 'Modal',
        coty: ke
      })
      return
    }

    let q = false;
    this.data.faliao.forEach(ele => {
      // console.log(ele)
      if (ele.gjh === e) {
        // console.log("找到的钢卷号" ,ele);
        q = true;
        // break
        this.setData({
          txtone: "钢卷详细信息",
          record: ele,
          modalName: 'DialogModal2',
          tanchuang: true
        })
      }

    });

    if (q === false) {
      let ke = "没有此待收卷料，请重新输入或扫码！"
      this.setData({
        tanchuang: false,
        modalName: 'Modal',
        coty: ke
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
      'wzw[2]': false
    })


    // console.log(this.data.liaopian)
  },
  tiaozhuan: function () {
    if(!app.quanxianyanzhen(32)){
      console.log("无权限")
    return   
    }
    var that = this
    wx.navigateTo({
      url: '/pages/zeng/zeng',
      events: {
        // 为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
        tpdate: function (data) {
          console.log(data,that.data.faliao,"这是改之前")
          //  let i = getApp() 
          // that.chushihua(app.globalData.juanliao)
          that.setData({
            faliao:that.data.faliao.concat(data) 
          })
          wx.showToast({
            title: '添加成功',
          })
          console.log(that.data.faliao,"这是改之后")
        },
        apdate: function (data) {
          that.setData({
            szinx: data
          })
        }
      },
      success: function (res) {
        // 通过eventChannel向被打开页面传送数据
        res.eventChannel.emit('accept', that.data.szinx)
      }
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  gaodu: function (e) {
    // console.log(e)
  },
  shiyan: async function (a) {
//    var liaopian = this.data.liaopian
//    liaopian[2].checked = true
// this.setData({
//  liaopian
// })
    // this.kuweichushihua([this.data.liaopianone[3]])
    // Component({
      // queryMultipleNodes (){

      // }
    // })
    // var txt = this.scrollview()
// console.log(txt) 
// var txtx = await this.scrollview('.biaotou')
// console.log(txtx)
  },
  scrollview: async function (h) {
    var x = await new Promise((resolve,reject) => {
      const query = wx.createSelectorQuery().in(this)
    query.select(h).boundingClientRect(
        function(res){
        // res.top // 这个组件内 #the-id 节点的上边界坐标
        // console.log(res)
        resolve(res)
      }
      ).exec()
      })
      var tt = x
      console.log(x)
      return tt
  },
  kuweichushihua: function (a) {
    if (a === undefined){
    var liaopian = this.data.liaopianone
    }else{
      var liaopian = a
    }

    var wz = JSON.parse(JSON.stringify(this.data.initializewz))
    var kwz = []
    // console.log(this.data.initializewz)
    // var liaopian = this.data.liaopian
    for (let i = 0; i < liaopian.length; i++) {
      liaopian[i].checked = false
      for (let j = 0; j < wz.length; j++) {
// console.log(liaopian[i].kuwei === wz[j].wz)
        if (liaopian[i].kuwei === wz[j].wz) {
          // console.log(liaopian[i])
          if (liaopian[i].state === '待处理') {
            wz[j].ys = '#ff8c00'
            console.log("待处理")
          } else if (liaopian[i].state === '余卷') {
            wz[j].ys = '#1e90ff'
            console.log("余卷",wz[j])
          } else {
            // console.log(liaopian[i])
            wz[j].ys = '#006400'
          }


        }

      }

    }
    wz.forEach(ele => {
      if (ele.ys === '#64dc64' && ele.wz !== ' ') {
        kwz.push(ele.wz)
      }
    });
    this.setData({
      wz, kwz,liaopian
    })

    console.log("显示位置",liaopian,wz,this.data.initializewz, this.data.tuiliao)
    return
  },
//   huoquqd: async function (e) {
// console.log(e.currentTarget.dataset.name)
// var data = e.currentTarget.dataset.name
// await wx2.requestSync(
//   app.globalData.url+"getMian",
//    {
//     key:"state",
//     value:data,
//     op:"="
//   },null,'GET').then(res=>{ 
// console.log(res)

//     })
//     var that = this
//     // -------------------------------------------------------
//     var feeds = wx.getStorageSync('data')
// if(feeds){
//   this.setData({
//     faliao: feeds.faliao,
//     liaopianone: feeds.liaopianone,
//     liaopian: feeds.liaopian,
//     daiscone: feeds.daiscone,
//     ljh: feeds.ljh,
//     // xiala: feeds.xiala
//   })

//   app.huoquqd().then(res => {
//     console.log(res)
//     // this.chushihua(res.data)
//     //  this.chushihua()  
//     try {
//         wx.setStorageSync('data', res)
//     } catch (error) {
      
//     }
//   console.log(res.daiscone)
//     this.setData({
//       faliao: res.faliao,
//       liaopianone: res.liaopianone,
//       liaopian: res.liaopian,
//       daiscone: res.daiscone,
//       ljh: res.ljh,
//       xiala: res.xiala
//     })

//   })
  
//   this.kuweichushihua()


// }else{
//      app.huoquqd().then(res => {
//       console.log(res)
//       // this.chushihua(res.data)
//       //  this.chushihua()  
//       try {
//           wx.setStorageSync('data', res)
//       } catch (error) {
        
//       }
    
//       this.setData({
//         faliao: res.faliao,
//         liaopianone: res.liaopianone,
//         liaopian: res.liaopian,
//         daiscone: res.daiscone,
//         // openjuanliao: res.openjuanliao,
//         ljh: res.ljh,

//         // faliao :app.faliao,
//         // liaopianone :app.liaopianone,
//         // liaopian :app.liaopian,
//         // daiscone :app.daiscone,
//         // openjuanliao :app.openjuanliao,
//         // ljh :app.ljh,

//         xiala: res.xiala
//       })


//     })
//         that.kuweichushihua()  
// }



//     this.setData({
//       openjuanliao:app.globalData.openjuanliao
//     })
//     // -------------------------------------------------------------
//     // app.huoquqd().then(res=>{
//     //   console.log(res)
//     // })
//     //  var kaa = app.huoquqd()
//     // console.log(kaa)




//     // let p = new Promise((resolve,reject) => {setTimeout(reject, 5000);});
//     // setTimeout(console.log, 0, p); // Promise <pending>
//     // setTimeout(console.log, 6000, p); // 11 秒后再检查状态
//     //获取卷料清单
//     // wx.cloud.callFunction({
//     //   name:'make',
//     //   data:{
//     //     a:'已使用'
//     //   }
//     // }).then(res =>{
//     //  console.log(res)
//     //   res.result.data.data.forEach(element => {
//     //     element.record[0].time=dayjs(element.record[0].time).format("YYYY-MM-DD HH:mm:ss")
//     //   });
//     //   // let abc = res.result.data.data
//     // this.chushihua(res.result.data.data)
//     // this.setData({
//     //   xiala:false
//     // })
//     // })
//   },

huoquqd: async function(e) {
var data = e.target.dataset.name
var datao = e.target.dataset.var
if(data === "生产中"){
var api = "order/getProducing"
}else{
  var api = "getMian" 
}

var dada = await app.chaojifenlei(api,"=",data)
this.setData({
   [datao]:dada.res,
   xiala:dada.xiala
})


console.log(dada)
},
chaojifenlei: async function(name,api,){//name就是状态 "运输中"或者"生产中",data就是变量名,状态给到对应的变量
// console.log(e)
var datad = new Object
var that = this
await wx2.requestSync(
  app.globalData.url+api,
   {
    key:"state",
    value:name,
    op:"="
  },null,'GET').then(res=>{ 
console.log(res)
res.data.forEach(element => {
  element.record[0].time = dayjs(element.record[0].time).format("YYYY-MM-DD HH:mm:ss")
});
// that.setData({
//   [data]:res.data,
//   xiala:false
// })

datad.res = res.data
datad.xiala = false

    })
    return datad
},



  
  chushihua: function (a) {
    // let i =  getApp();
    // app.globalData.juanliao = a
    // console.log(a)
    // var faliao = []
    // var liaopianone = []
    // var daiscone = []
    // faliao = this.fenlei(app.globalData.juanliao, "运输中")
    // liaopianone = this.fenlei(app.globalData.juanliao, "未使用", "余卷", "待处理")
    // daiscone = this.fenlei(app.globalData.juanliao, "拆包中", "已送测")
    // var openjuanliao = this.fenlei(app.globalData.juanliao, "正在生产卷料")[0].pfsc
    // app.globalData.openjuanliao = openjuanliao

    // console.log(openjuanliao, daiscone)
    // this.setData({
    //   liaopianone
    // })

    // // app.globalData.juanliao.forEach(element => {
    // //   if(element.state === "运输中")
    // // });
    // var liaopian = this.kuweichushihua()
    // // -------------------------------------------------------------------------
    // var ljh = ['全部']
    // for (let i = 0; i < liaopian.length; i++) {
    //   let flag = true
    //   for (let j = 0; j < ljh.length; j++) {
    //     if (liaopian[i].name == ljh[j]) {
    //       flag = false
    //       break
    //     }
    //     // liaopian[i]['isTouchMove'] = false //默认隐藏删除按钮
    //   }
    //   if (flag) {
    //     ljh.push(liaopian[i].name)
    //   }
    // }
    // console.log(app.globalData.juanliao)
    // this.setData({
    //   faliao,
    //   liaopianone,
    //   liaopian,
    //   daiscone,
    //   openjuanliao,
    //   ljh
    // })

    // // console.log(faliao,liaopianone)
    // console.log(app.globalData.juanliao, this.data)
    var initializewz =[]
    for (let i = 1; i < 106; i++) {
      if (i < 12) {
        initializewz = initializewz.concat({
          wz: 'A' + i,
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 15 && i < 26) {
        initializewz = initializewz.concat({
          wz: 'B' + (i - 15),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 30 && i < 45) {
        initializewz = initializewz.concat({
          wz: 'C' + (i - 30),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 45 && i < 60) {
        initializewz = initializewz.concat({
          wz: 'D' + (i - 45),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 60 && i < 76) {
        initializewz = initializewz.concat({
          wz: 'E' + (i - 60),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 75 && i < 91) {
        initializewz = initializewz.concat({
          wz: 'F' + (i - 75),
          ys: '#64dc64',
          tmd: 1
        })
      } else if (i > 90 && i < 104) {
        initializewz = initializewz.concat({
          wz: 'G' + (i - 90),
          ys: '#64dc64',
          tmd: 1
        })
      } else {
        initializewz = initializewz.concat({
          wz: ' ',
          ys: '#64dc64',
          tmd: 0
        })
      }
    }
    // let wz = JSON.parse(JSON.stringify(initializewz))
    this.setData({
      initializewz,
      // wz:initializewz
    })

  },
  fenlei: function (y, k, e, f) {
    let arr = []
    y.forEach(ele => {
      if (ele.state === k || ele.state === e || ele.state === f) {
        arr.push(ele)
      }
    });
    return arr
  },
  xuanzeqi: function (e) {
    console.log(e)
    // var inxt = e.detail.value
    this.setData({
      inxt: e.detail.value,
      property:''
    })



  },
  fnshanchu:function (params) {
    this.setData({
      property:''
    })
  },
  xuanzelist: function(a){
    var liaopian = a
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
    return ljh
    // this.setData({
    //   ljh
    // })
  },
  dandushuaxi: async function(){
    var dada = await app.chaojifenlei("getMian","=","已送测") 
    var daiscone = dada.res 
    dada = await app.chaojifenlei("getMian","=","拆包中") 
    daiscone = daiscone.concat(dada.res)
    this.setData({
      daiscone,
      xiala:dada.xiala
    })
  },
  dandushux: async function(){
    var dada = await app.chaojifenlei("getMian","=","未使用") 
    var liaopianone = dada.res 
    dada = await app.chaojifenlei("getMian","=","余卷") 
    liaopianone = liaopianone.concat(dada.res)
    dada = await app.chaojifenlei("getMian","=","待处理") 
    liaopianone = liaopianone.concat(dada.res)
    this.kuweichushihua(liaopianone)
    var ljh = this.xuanzelist(liaopianone)
    this.setData({
      liaopianone,
      liaopian:liaopianone,
      ljh,
      ljhx:0,
      xiala:dada.xiala
    })
  },
  quanxian:function(a) {
    if(app.quanxianyanzhen(a,1)){
      console.log("有权限")
      if(app.globalData.yh_qx&8){
        this.setData({
        slideButtons: [{
          type: 'wdefault',
          text: '撤回',
          extClass: 'test',
          // src: '/page/weui/cell/icon_del.svg', // icon的路径
        },{
          type: 'warn',
          text: '选择生产',
          extClass: 'test',
          // src: '/page/weui/cell/icon_del.svg', // icon的路径
        }],
        slideButtone: [{
          type: 'wdefault',
          text: '置顶',
          extClass: 'test',
          // src: '/page/weui/cell/icon_del.svg', // icon的路径
        },
        {
          type: 'warn',
          // type: 'wdefault',
          text: '退料',
          extClass: 'test',
          // src: '/page/weui/cell/icon_del.svg', // icon的路径
        }]
      })
      }
      if(app.globalData.yh_qx&32){
        this.setData({
          faliaoButtone:[{
            type: 'warn',
            text: '删除',
            extClass: 'test',
            // src: '/page/weui/cell/icon_del.svg', // icon的路径
          }],
        })
      }

    }
  },
  
  onLoad: async function (options) {
    // wx.hideShareMenu({
    //   menus: ['shareAppMessage', 'shareTimeline']
    // })
    let gd = wx.getSystemInfoSync().windowHeight;
    console.log(gd,"1498")
    wx.hideShareMenu()
          // console.log("没有用户",app.globalData.yh_qx)
      //          wx.showToast({
      //   title: app.globalData.yh_qx,
      //   icon: 'error',
      //   duration: 2000
      // })
    if (app.globalData.yh_qx ===undefined) {

      wx.reLaunch({
        url: '../index1/index1.wxml'
      })
    }
    try {
    // wx.showLoading({
    //   title: '数据拉取中',
    // })
    // this.huoquqd()
    // var dada = await app.chaojifenlei("getMian","!=","已完成")
    // console.log(dada)
    var dada = await app.chaojifenlei("getMian","=","运输中")
    console.log(dada)
    var faliao = dada.res
    this.chushihua()
    this.setData({
      faliao,
    })
    // dada = await app.chaojifenlei("getMian","=","未使用") 
    // var liaopianone = dada.res 
    // dada = await app.chaojifenlei("getMian","=","余卷") 
    // liaopianone = liaopianone.concat(dada.res)
    // dada = await app.chaojifenlei("getMian","=","待处理") 
    // liaopianone = liaopianone.concat(dada.res)
    // dada = await app.chaojifenlei("getMian","=","已送测") 
    // var daiscone = dada.res  
    // dada = await app.chaojifenlei("getMian","=","拆包中") 
    // daiscone = daiscone.concat(dada.res)
    // console.log(liaopianone)
    // dada = await app.chaojifenlei("order/getProducing","=","生产中") 
    // console.log(dada)
    // var openjuanliao = dada.res

    // var ljh = this.xuanzelist(liaopianone)

    // let wz = JSON.parse(JSON.stringify(initializewz))
    // let wz = initializewz
    // console.log(initializewz)
    // this.setData({
    //   //  faliao,
    //    liaopianone,
    //    daiscone,
    //    openjuanliao,
    //    liaopian:liaopianone,
    //    ljh,
 
    //   //  wz
    //   //  xiala:dada.xiala
    // })
    // this.kuweichushihua(liaopianone)

    // app.globalData.juanliao = liaopianone
    // app.globalData.openjuanliao = openjuanliao
    // ---------------------------------------------------------------
    // wx.hideLoading()
    // wx.showToast({
    //   title: '拉取成功',
    //   icon: 'success',
    //   duration: 2000
    // })
    } catch (error) {
      // wx.hideLoading()
      // wx.showToast({
      //   title: '拉取失败',
      //   icon: 'error',
      //   duration: 2000
      // })
      this.setData({
        faliaojiazai:true
      })
  console.log(error)    
    }
    dada = await app.chaojifenlei("getMian","=","未使用") 
    var liaopianone = dada.res 
    for (let i = 0; i < liaopianone.length; i++) {
      liaopianone[i].checked = false
    }
    dada = await app.chaojifenlei("getMian","=","余卷") 
    liaopianone = liaopianone.concat(dada.res)
    dada = await app.chaojifenlei("getMian","=","待处理") 
    liaopianone = liaopianone.concat(dada.res)
    var ljh = this.xuanzelist(liaopianone)
    this.kuweichushihua(liaopianone)
 
    this.setData({
      liaopianone,
      liaopian:liaopianone,
      ljh,
      // wz
    })
  },
  shua: function (res) {
    if(!app.quanxianyanzhen(32)){
      console.log("无权限")
    return   
    }
    var that = this
 wx.scanCode({
  onlyFromCamera: true,
  success(res){

    asdww(res.result)
  }
})
async function asdww(eqa) {
  // console.log(res)
  wx.showLoading({
    title: '识别中...',
  })
  try {
  var txt = JSON.parse(eqa)  
  } catch (error) {
    wx.hideLoading()
    wx.showToast({
      title: '二维码识别错误',
      icon: 'error',
      duration: 2000 
    }) 
    return
  }

var ljh = app.globalData.ljh
// var qualified = { qfqd: 0, klqd: 0, ysl: 0, r: 0, n: 0, ra: 0, pc: 0, btz: 0, dxl: 0, good: false }
console.log(txt)
var biaoji = 0
var cxt = []
for (let i = 0; i < txt.length; i++) {
  const eletxt = txt[i];
    for (let j = 0; j < ljh.length; j++) {
      const eleljh = ljh[j];
      if (eletxt.name === eleljh.partId && eletxt.gys === eleljh.supplier) {
        biaoji++
        eletxt.gg = eleljh.materialSpecification
        eletxt.kuwei = ""
        eletxt.gjh = eletxt.gjh.replace(/-|_/g, "")
        eletxt.clph = eleljh.materialId
        eletxt.state = "运输中"
        eletxt.single={zongshu:parseInt(Number(eletxt.zl) / eleljh.quotaPer),yingkui:Number(0),shengyu:parseInt(Number(eletxt.zl) / eleljh.quotaPer)}
        eletxt.record = [{address:"仓库已发出，此卷料可生产" + eletxt.single.zongshu +"件，操作人："+ app.globalData.yh_name,time:'',zt:'运输中'}]
        eletxt.qualified = { qfqd: 0, klqd: 0, ysl: 0, r: 0, n: 0, ra: 0, pc: 0, btz: 0, dxl: 0, good: false }  
        cxt = cxt.concat(eletxt)
        break
      }
    }
}
console.log(cxt)
if(cxt.length === 0){
  wx.hideLoading()
 wx.showToast({
  title: '未识别到卷料',
  icon: 'error',
  duration: 2000 
}) 
return
}else if(cxt.length){
  wx.hideLoading()
var  buer = await wx.showModal({
  title:'识别到' + cxt.length + '个卷料',
  // cancelColor: 'cancelColor',
  content:'是否录入发料？'
})
if (buer.confirm) {
  console.log('用户点击是')
  wx.showLoading({
    title: '录入中...',
  })
} else if (buer.cancel) {
  console.log('用户点击否')
  return
}

}

// return
//  txt.forEach(ele => {
  var rs = []
  var len = cxt.length
  var sum = 0
   for (let i = 0; i < cxt.length; i++) {
     const ele = cxt[i];
     
   
  console.log(ele)

 await wx2.requestSync(
    // "http://172.28.136.139:8080/addMian",
    //  {key:"试一下"}, null).then(res=>{ 
    //    console.log(res)   
    //  }) 
    //任务成功执行的操作，对应Promise中的 resolve(res)函数
    app.globalData.url+"addMian",
    ele, null, 'POST').then(res => {
      console.log(res)
      if (res.data === -1) {
        // wx.hideLoading()
        rs = rs.concat(ele.gjh)
       
        // wx.showToast({
        //   title: '钢卷号'+ ele.gjh +'重复录入',
        //   icon: 'none',
        //   duration:2500
        // })
        // break
      } else {
        sum++
        // wx.hideLoading()
        // wx.showToast({
        //   title: '添加成功',
        // })
      ele._id = res.data
      ele.record = [{ zt: '运输中', time: dayjs(Date()).format("YYYY-MM-DD HH:mm:ss"), address: '仓库已发出，此卷料可生产' + ele.single.zongshu + '件，操作人：' + app.globalData.yh_name }]
    //  const eventChannel = this.getOpenerEventChannel()
    //   eventChannel.emit('tpdate', luru);  
    that.setData({
      faliao:that.data.faliao.concat(ele)
    })   
      }
    })

};
if (len === sum){
  wx.hideLoading()
  wx.showModal({
    title: '录入结果',
    content:'录入成功',
    showCancel:false
  })
}else if(len > sum && sum !== 0){
  console.log(len - sum+'卷没录')
  wx.hideLoading()
  wx.showModal({
    title: '录入结果',
    content:sum + '卷添加成功\n'+ (len - sum) + '卷添加失败',
    showCancel:false
  })
}else if (sum === 0){
  console.log("失败" + sum)
  wx.hideLoading()
  wx.showModal({
    title: '录入结果',
    content:'录入失败',
    showCancel:false
  })
}
  // that.setData({
  //   faliao:that.data.faliao.concat(txt)
  // })
}
  },
  fngangjuanhao: function (txt) {//钢卷号供应商判断
    if (txt.length === 11) { //固定11位钢卷号 分别有宝钢 广州JFE 武钢
        
    }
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
   
  //  this.animation = wx.createAnimation({
  //     delay: 400,
  //     timingFunction:'ease'
  //   })
  //   this.animation.translateY("-200rpx").step()
  //   console.log(this.animation)
  //   this.setData({
  //     animationdata:this.animation.export()
  //   })
console.log(this.data.animationdata)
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
      "yxjl[0]": xy.yx,
      "yxjl[1]": xy.yy,
      'wzw[2]': (!this.data.wzw[2])
    })



    // this.setData({
    //   liaopian
    // })
    this.weizhi()
    // console.log(this.data.liaopian, this.data.daisc,this.data.liaopianone)
  },
  queding: async function () {
    if(!app.quanxianyanzhen(64)){
      console.log("无权限")
    return   
    }
   if(!this.data.daisc.length){
     console.log("无选择")
     return
   }
    let ree = await wx.showModal({
      // title: '提示',
      content: '是否确定出库？',
      cancelText: '否',
      confirmText: '是',
      // editable:true,
      // placeholderText:'请输入'
    })

    console.log(ree)
    if (ree.confirm) {
      console.log('用户点击是')
    } else if (ree.cancel) {
      console.log('用户点击否')
      return
    }
    // const db = wx.cloud.database()
    // const _ = db.command
    var liaopian = this.data.liaopian  //列表显示的卷料数量
    var daisc = this.data.daisc   // 选择的卷料列表
    var daiscone = this.data.daiscone    //所有的开包卷料列表
    var wz = this.data.wz
    var liaopianone = this.data.liaopianone
    console.log(this.data.daisc)
    if (daisc.length === 0) {
      return
    }
    if (this.data.wzw[2] === true) {
      liaopian = []
    } else {
      for (let i = liaopian.length - 1; i > -1; i--) {
        for (let j = daisc.length - 1; j > -1; j--) {
          if (liaopian[i].kuwei == daisc[j].kuwei) {
            this.shanchu(liaopian, 'kuwei', liaopian[i].kuwei)
            break
          }
        }
      }
    }
    var id = []
    var id1 = []
    // var ar = getApp()
    console.log(this.data.daisc)
    daisc.forEach(ele => {
      if (ele.state === "余料") {
        id1.push({ _id: ele._id,gjh:ele.gjh,kuwei:ele.kuwei,state:ele.state })
        // ele.record.push({ zt: '拆包中', time: this.timefun(false), address: '余料重新生产，无须拆包，操作人：' + app.globalData.yh_name })
        // ele.state = "拆包中"
      } else {
        id.push({ _id: ele._id,gjh:ele.gjh,kuwei:ele.kuwei,state:ele.state  })
        // ele.record.push({ zt: '拆包中', time: this.timefun(false), address: '开始拆包准备取样送测，操作人：' + app.globalData.yh_name })
        // ele.state = "拆包中"
      }
    });

    // console.log(id)

    // const db = wx.cloud.database()
    // const _ = db.command
    console.log(id, id.length, "这里",id,id1)
let inxa = id.length + id1.length
    if (id.length != 0) {

      //------------------------------------------------------------------------------------------------------
      // console.log(id)
      // db.collection('mian').where(_.or(id))
      //   .update({
      //     data: {
      //       state: "拆包中",
      //       record: _.push({ zt: '拆包中', time: this.timefun(true), address: '开始拆包准备取样送测，操作人：' + app.globalData.yh_name }),
      //     }
      //   })
        //-------------------------------------------------------------------------------------------------
for (let i = 0; i < id.length; i++) {
  const ele = id[i];
            await wx2.requestSync( //NO.4
              app.globalData.url+"updateMian",
          {
            _id: ele._id,
            kuwei: "",
            gjh: ele.gjh,
            record: [{ zt: '拆包中', time:'', address: '开始拆包准备取样送测，操作人：' + app.globalData.yh_name }],
            state: '拆包中'
          },
           null, 'POST').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
//             db.collection('mian').add({
//               data:{
//                 gjh:ele.gjh,
//                 kuwei:ele.kuwei,
//                 state:ele.state
//               }
//             }).then(res=>{
// console.log(res)

//             })
             inxa--
            console.log(inxa)            

          }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
            console.log("error:" + res.errMsg);
            wx.showToast({
              title: '系统出错。'
            })
          });
        };
        
      




    }
    if (id1.length != 0) {
      //------------------------------------------------------------------------------------------------------
      // console.log(id1)
      // db.collection('mian').where(_.or(id1))
      //   .update({
      //     data: {
      //       state: "拆包中",
      //       record: _.push({ zt: '拆包中', time: this.timefun(true), address: '余料重新生产，无须拆包，操作人：' + app.globalData.yh_name }),
      //     }
      //   })
      //------------------------------------------------------------------------------------------------------
      for (let i = 0; i < id1.length; i++) {
        const ele = id1[i];
        await wx2.requestSync( //NO.4
          app.globalData.url+"updateMian",
      {
        _id: ele._id,
        kuwei: "",
        gjh: ele.gjh,
        record: [{ zt: '拆包中', time:'', address: '余料重新生产，无须拆包，操作人：' + app.globalData.yh_name }],
        state: '拆包中'
      },
       null, 'POST').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
//         db.collection('mian').add({
//           data:{
//             gjh:ele.gjh,
//             kuwei:ele.kuwei,
//             state:ele.state
//           }
//         }).then(res=>{
// console.log(res)

//         })
         inxa--
        console.log(inxa)  
      }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
        console.log("error:" + res.errMsg);
        wx.showToast({
          title: '系统出错。'
        })
      });
    }


    }
    console.log(inxa)
if (inxa<=0){
this.setData({
  modalName: 'Modal',
  coty: '卷料出库成功!'
})
}else{
  this.setData({
    modalName: 'Modal',
    coty: '卷料出库失败!'
  })
}
    // .get().then(res=>{
    //   console.log(res.data)
    // })








    console.log(liaopianone, daisc)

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
        if (liaopianone[i].kuwei === daisc[j].kuwei) {
          console.log(liaopianone, liaopianone[i].kuwei)
          this.shanchu(liaopianone, 'kuwei', liaopianone[i].kuwei)
          break
        }
      }
    }
    // }
    daisc.forEach(element => {
      element.checked = false
    });

    console.log(liaopianone,daisc)
    this.setData({
      liaopian,
      // daiscone: this.data.daiscone.concat(daisc),
      wz,
      liaopianone,
      'wzw[2]': false,
      'yxjl[0]':false,
      states:false
    })

    this.kuweichushihua(liaopianone)

    // wx.showToast({
    //   title: '出库成功',
    //   icon: 'success',
    //   duration: 500
    // })

  },
  shanchu: function (a, b, c) { //this.shanchu(liaopian, 'kuwei', liaopian[i].kuwei) a是数组名称,b是属性名称,c是属性值,输出d是删除的数组.
    var d
    // console.log(a)
    for (var i = 0; i < a.length; i++) {
      if (a[i][b] == c) {
        d = a.splice(i, 1)
        //  console.log(a)
        break
      }
    }
    return d
  },
  ycang: async function (e) {
    this.animation = wx.createAnimation({
      delay: 5,
      // timingFunction:'ease'
      timingFunction:'ease'
    })
    this.animatione = wx.createAnimation({
      delay: 5,
      // timingFunction:'ease'
      timingFunction:'ease'
    })
    this.animationf = wx.createAnimation({
      delay: 5,
      // timingFunction:'ease'
      timingFunction:'ease'
    })
    var view = await this.scrollview('.coont')
    console.log(view)
    var view1 = await this.scrollview('#biaotou1')
    var view2 = await this.scrollview('.weizhidahezi')
    console.log(view2,"位置大盒子")   
    var box = (view1.top - view.top - view.height) * this.data.wid
    console.log(box,"大盒子高度")
    console.log(view1.top - view.top - view.height)
    if (this.data.wzw[0] == false) {
      this.animation.translateY("-200rpx").scale(1,0).step()

      //  this.animatione.translateY("-"+ (360 *this.data.wid)+ "rpx").step() 
      this.animatione.translateY("-"+ box+ "rpx").step() 
       this.animationf.opacity(1).step()   
      this.setData({
        animationdata:this.animation.export(),
        animationdate:this.animatione.export(),  
        animationdatf:this.animationf.export(),      
        "wzw[0]": true,
        "wzw[1]": "显示",
        "h[1]":(this.data.gd - this.data.box1 + this.data.box) * this.data.wid

        // "h[1]": this.data.h[1] + 368 * this.data.wid
        // "h[1]":(this.data.gd - view1.top -view1.height *2+box) * this.data.wid
      })
    // this.scrollHeight(view1.top - view.top - view.height)
    console.log("隐藏")
    } else {
      this.animation.translateY("0rpx").scale(1,1).step()
        this.animatione.translateY("0rpx").step()  
        this.animationf.opacity(0).step()    
      this.setData({
        animationdata:this.animation.export(),
        animationdate:this.animatione.export(), 
        animationdatf:this.animationf.export(),
        "wzw[0]": false,
        "wzw[1]": "隐藏",
        "h[1]":(this.data.gd - this.data.box1) * this.data.wid
        // "h[1]": this.data.h[1] - 368 * this.data.wid
        // "h[1]":(this.data.gd - view1.top -view1.height *2-box) * this.data.wid
      })
      console.log("显示")
      // this.scrollHeight(-this.data.box)

    }
    // console.log(e)
    // this.xshi()
  },
  hideModal: function () {
    // modalName=='DialogModal2'
    this.setData({
      modalName: '',
      tantan: false,
      tantantxt: '',
      tuiliao:false
    })
  },
  hide: function (e) {

    var that = this
    // modalName=='DialogModal2'
    var id = e.currentTarget.dataset.id
    if (id === "X") {
      this.setData({
        modalName: '',
        tuiliao: false,
        tantantxt: ""
      })
    } else if (id === "手选库位") {
      // modalName=='RadioModal'
      if (this.data.txtone === "退料钢卷详细信息") {
        this.setData({
          tantan: true,
          modalName: 'DialogModal1',
          tanxan: '请输入退料库位号：'
        })
      } else {
        this.setData({
          tantan: true,
          modalName: 'DialogModal1',
          tanxan: '请输入库位号：'
        })

      }

    } else if (id === "扫码入库") {
      wx.scanCode({
        onlyFromCamera: true,
        success(res) {
          // res.result
          let q = false
          let ku = ''



          that.data.kwz.forEach(ele => {
            if (ele === res.result) {
              q = true
              ku = "是否选择放入 " + ele + " 库位？"
              that.setData({
                modalName: 'DialogModal1',
                tantan:false,
                coty: ku,
                ku: ele
              })
            }
          });
          if (q === false) {
            ku = "此库位已有卷料，请重新选择！"
            that.setData({
              modalName: 'DialogModal1',
              coty: ku
            })
          }
        }
      })

    }


    // console.log(e)

  },
  xuanzejuanliao: async function (e) {
    // this.data.states
    // if (this.data.states) {
 
    //   return
    // }else{
    // this.setData({
    //   states:this.data.states?false:true
    // })      
    // }
    if(!app.quanxianyanzhen(64,1)){
      console.log("无权限")
    return   
    }else{
      console.log("有权限")
    }
    var that = this
    console.log(e.target.dataset.wz)
    var inx = e.target.dataset.wz
    var wz = this.data.wz
    //   if (states&&inx.tmd === 1&&inx.ys === '#006400') {
      
    // }  
    if((inx.ys === '#64dc64'&&!this.data.yidong)||(this.data.states&&inx.tmd === 1&&inx.ys !== '#64dc64')){
      this.kuweichushihua()
      this.setData({
       states:false,
       liaopian:this.data.liaopianone,
       ljhx:0,
       yidong:false,
       daisc:[]
     })    
      return
    }else if(inx.ys!=='#64dc64'&&this.data.yidong){

      return
      // this.setData({
      //   states:true
      // })   
    }else if(inx.ys==='#64dc64'&&this.data.yidong){
    let ree = await wx.showModal({
      // title: '提示',
      content: '是否移动至库位'+inx.wz+'？',
      cancelText: '否',
      confirmText: '是',
      // editable:true,
      // placeholderText:'请输入'
    })
    console.log(ree)
    if (ree.confirm) {
      console.log('用户点击确定')
      await wx2.requestSync( //NO.4
        app.globalData.url+"updateMian",
    {
      _id:this.data.daisc[0]._id ,
      kuwei: inx.wz,
      gjh: this.data.daisc[0].gjh,
      record: [{ zt: this.data.daisc[0].state, time:'', address: '对卷料进行移动操作，移动后卷料放在'+ inx.wz +'库位，操作人：' + app.globalData.yh_name }],
      state: this.data.daisc[0].state
    },
     null, 'POST').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
         console.log("操作状态",res)
         var liaopianone = that.data.liaopianone
         for (let i = 0; i < liaopianone.length; i++) {
           const liao = liaopianone[i];
           if (liao.kuwei === that.data.daisc[0].kuwei) {
             liao.kuwei = inx.wz
         that.setData({
          yidong:false,
          states:false,
          liaopianone
        })      
        that.kuweichushihua()
             break               
           }
         }

         that.dandushuaxi()

    }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
      console.log("error:" + res.errMsg);
      wx.showToast({
        title: '系统出错。'
      })
    });





      return
    } else if (ree.cancel) {
      console.log('用户点击取消')
      this.kuweichushihua()
      this.setData({
       states:false,
       liaopian:this.data.liaopianone,
       ljhx:0,
       yidong:false
     })    
      return
    }
    }

    wz.forEach(element => {
      if (element.tmd !== 0&&element.wz !== inx.wz) {
        element.tmd = 0.3
      }else if(element.tmd !== 0&&element.wz === inx.wz){
        element.tmd = 1
      }
    });
    for (let i = 0; i < this.data.liaopianone.length; i++) {
      const liao = this.data.liaopianone[i];
      // liao.checked=liao.checked?false:true
      if(liao.kuwei === inx.wz){
        liao.checked=true
        var liaopian = []
        liaopian.push(liao)
        var daisc = liaopian.concat()  
        break
      }
    }
    
    this.setData({
      wz,
      liaopian,
      states:true,
      ljhx:0,
      daisc
    })
  },
  arrd: function (a, b, c, d, e) {
    for (let i = 0; i < a.length; i++) {
      const element = a[i];
      if (a[i][b] === c) {
        a[i][d] = e
        return a
      }
    }
  },
  fnProperty:function () {
    var that = this

    wx.scanCode({
      onlyFromCamera: true,
      success(res){
        var daiscone = that.data.daiscone
        console.log(res.result) 
        var txt = JSON.parse(res.result)
        var exis = false
        wx.showLoading({
          title: '识别中..',
        })
        for (let inxt = 0; inxt < daiscone.length; inxt++) {
          const element = daiscone[inxt];
          if(element.gjh == txt.gjh){
            console.log(inxt)
            wx.hideLoading()
            that.setData({
              property:txt,
              inxt
            })
            exis = true
            break
          }
        }
if(!exis){
  wx.hideLoading()
  wx.showToast({
    title: '此卷未送测',
    icon:"error"
  })
}
        console.log(txt)
      }
    })
  },
  tijiao: async function (e) {
    if(!app.quanxianyanzhen(16)){
      return
    }
    console.log(e)
    // var i = getApp();
    var that = this
    var qualified = e.detail.value
    qualified.good = true
    // const db = wx.cloud.database()
    // const _ = db.command
    var daiscone = this.data.daiscone
    var inxt = this.data.inxt
    console.log(qualified)
// return
    for (const key in qualified) {
      // console.log(Object.hasOwnProperty.call(qualified, key), qualified, key)  //返回一个布尔值，指示对象自身属性中是否具有指定的属性（也就是，是否有指定的键）
      if (Object.hasOwnProperty.call(qualified, key)) {
        const element = qualified[key];
        if (element === '') {
          // console.log('中断', e.currentTarget.dataset.target)
          let ke = "请填写完整信息！"
          wx.showToast({
            title: ke,
            icon:"error"
          })
          return
        }
      }
    }
    // console.log(JSON.stringify(qualified))
    // return
    wx.showLoading({
      title: '登记中..',
    })
    console.log(qualified)
    await wx2.requestSync( //NO.4
      app.globalData.url+"updateMian",
      {
        _id: daiscone[inxt]._id,
        gjh: daiscone[inxt].gjh,
        record: [{ zt: '已送测', time:'', address: 'huanhang屈服强度：' + qualified.qfqd + 'huanhang抗拉强度：' + qualified.klqd + 'huanhang延伸率：' + qualified.ysl + 'huanhangR值：' + qualified.r + 'huanhangN值：' + qualified.n + 'huanhang粗糙度PC值：' + qualified.pc + 'huanhang粗糙度Ra值：' + qualified.ra + 'huanhang厚度：' + qualified.btz + 'huanhang镀锌量：' + qualified.dxl + 'huanhang材料预警：' + qualified.defect + 'huanhang操作人：' + app.globalData.yh_name }],
        state: '已送测',
        qualified:qualified
      }, null, 'POST').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
        wx.hideLoading()
        that.setData({
          modalName: 'Modal',
          coty: '登记成功！',
          property:''
        })
        console.log(res)
        // let juanliao = app.globalData.juanliao
        // console.log(juanliao, that.data.record)
        // for (let j = 0; j < juanliao.length; j++) {
        //   const element = juanliao[j];
        //   // juanliao.forEach(element => {
        //   if (element._id === record._id) {
        //     element.kuwei = ku
        //     // element.record = record.record.push({ zt: '未使用', time: that.timefun(false), address: '到达开卷场地，卷料放在'+ku+'库位，操作人：'+app.globalData.yh_name })
        //     element.record.push({ zt: '未使用', time: that.timefun(false), address: '到达开卷场地，卷料放在' + ku + '库位，操作人：' + app.globalData.yh_name })
        //     element.state = '未使用'
        //     break
        //   }
        //   // });
        // }
        // // console.log(juanliao)
        // var sho = app.chushihua(juanliao)

        // that.setData({
        //   faliao: sho.faliao,
        //   liaopianone: sho.liaopianone,
        //   liaopian: sho.liaopian
        // })








      }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
        console.log("error:" + res.errMsg);
        wx.hideLoading()
        wx.showToast({
          title: '系统出错。'
        })
      });






    return
    db.collection('mian').doc(daiscone[inxt]._id).update({
      data: {
        qualified: qualified,
        record: _.push({ zt: '已送测', time: that.timefun(true), address: 'huanhang屈服强度：' + qualified.qfqd + 'huanhang抗拉强度：' + qualified.klqd + 'huanhang延伸率：' + qualified.ysl + 'huanhangR值：' + qualified.r + 'huanhangN值：' + qualified.n + 'huanhang粗糙度PC值：' + qualified.pc + 'huanhang粗糙度Ra值：' + qualified.ra + 'huanhang杯凸值：' + qualified.btz + 'huanhang镀锌量：' + qualified.dxl + 'huanhang操作人：' + app.globalData.yh_name })
      },
      success: function (res) {
        // console.log(res)


        that.setData({
          modalName: 'Modal',
          coty: '登记成功'
        })
      }
    })
  },
  rukucaozuo: async function (e) {


    var that = this
    var id = e.currentTarget.dataset.id
    if (id === "确定" && this.data.tantan === false) {
      if (this.data.coty === "此库位已有卷料，请重新选择！") {
        this.setData({
          modalName: 'DialogModal2',
          tantantxt: ''
        })
      } else if (this.data.coty === "请输入正确的库位号！") {
        this.setData({
          modalName: 'DialogModal2',
          tantantxt: ''
        })
      }
      else if (this.data.coty.indexOf("是否选择放入 ") > -1 && id === "取消") {
        // }else if(this.data.coty ==="是否选择放入 " + that.data.tantantxt +" 库位？" && id === "取消"){
        console.log("yes")
      } else if (id === "确定" && this.data.tuiliao === false) {


        //   db.collection('mian').where({_id:_.eq("notdelete")})
        //   .update({
        //     data:{
        //       pfsc:_.pull({_id:escjuan[0]._id})
        //     },
        //     success: function(res) {

        //       var liaopian = that.data.liaopian
        //       escjuan[0].state = "余卷"
        //       // escjuan[0].kuwei = "C4"
        //       escjuan[0].record.push({ zt: '余卷', time: that.timefun(false), address: '，操作人：'+app.globalData.yh_name })

        //     db.collection('mian').add({
        //     data:escjuan[0],
        //     success:function(res){
        //         var liaopianone = that.data.liaopianone
        //     console.log("新增成功")
        //           liaopianone.push(scjuan[0])
        //       that.setData({
        //         liaopianone
        //       })
        // }
        // })    
        //     }})





        var record = this.data.record   //选中的卷料
        var ku = this.data.ku   //选中的库位
        console.log(record._id)

        await wx2.requestSync( //NO.4
          app.globalData.url+"updateMian",
          {
            _id: record._id,
            kuwei: ku,
            gjh: record.gjh,
            record: [{ zt: '未使用', time: '', address: '到达开卷场地，卷料放在' + ku + '库位，操作人：' + app.globalData.yh_name }],
            state: '未使用'
          }, null, 'POST').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
            // const db = wx.cloud.database()
            // const _ = db.command
            // db.collection('mian').where({
            //   kuwei:ku
            // }).remove()
            that.setData({
              modalName: 'Modal',
              coty: '签收成功！'
            })
            console.log(res,that.data.faliao,that.data.liaopianone)
            // let juanliao = app.globalData.juanliao
            var faliao = that.data.faliao
            var liaopianone = that.data.liaopianone

            console.log( that.data.record)
            for (let j = 0; j < faliao.length; j++) {
              const element = faliao[j];
              console.log(element)
              // juanliao.forEach(element => {
              if (element._id === record._id) {
                console.log(element,'就是这个')
                element.kuwei = ku
                // element.record = record.record.push({ zt: '未使用', time: that.timefun(false), address: '到达开卷场地，卷料放在'+ku+'库位，操作人：'+app.globalData.yh_name })
                element.record.push({ zt: '未使用', time:Date(), address: '到达开卷场地，卷料放在' + ku + '库位，操作人：' + app.globalData.yh_name })
                element.state = '未使用'
                liaopianone = liaopianone.concat(faliao.splice(j,1))
                that.setData({
                  faliao,
                  liaopianone,
                  ljhx:0,
                  liaopian:liaopianone
                })
                break
              }
              // });
            }
            that.kuweichushihua(liaopianone)
            // console.log(juanliao)
            //  app.chushihua(juanliao).then(res=>{
            //     console.log(res)
            // that.setData({
            //   faliao: res.faliao,
            //   liaopianone: res.liaopianone,
            //   liaopian: res.liaopian
            // })

            //  }
            //  )
            // var sho = app.chushihua(juanliao)
            //    console.log(sho)
            // that.setData({
            //   faliao: sho.faliao,
            //   liaopianone: sho.liaopianone,
            //   liaopian: sho.liaopian
            // })








          })
          // .catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
          //   console.log("error:" + res.errMsg);
          //   wx.showToast({
          //     title: '系统出错。'
          //   })
          // });



        return











        var record = this.data.record
        var ku = this.data.ku
        const db = wx.cloud.database()
        const _ = db.command
        db.collection('mian').doc(record._id).update({
          // data 传入需要局部更新的数据
          data: {
            // 表示将 done 字段置为 true
            kuwei: ku,
            record: _.push({ zt: '未使用', time: that.timefun(true), address: '到达开卷场地，卷料放在' + ku + '库位，操作人：' + app.globalData.yh_name }),
            state: '未使用'
          },
          success: function (res) {
            // console.log(res)
            that.setData({
              modalName: 'Modal',
              coty: '签收成功！'
            })
            let juanliao = app.globalData.juanliao
            console.log(juanliao, that.data.record)
            for (let j = 0; j < juanliao.length; j++) {
              const element = juanliao[j];
              // juanliao.forEach(element => {
              if (element._id === record._id) {
                element.kuwei = ku
                // element.record = record.record.push({ zt: '未使用', time: that.timefun(false), address: '到达开卷场地，卷料放在'+ku+'库位，操作人：'+app.globalData.yh_name })
                element.record.push({ zt: '未使用', time: that.timefun(false), address: '到达开卷场地，卷料放在' + ku + '库位，操作人：' + app.globalData.yh_name })
                element.state = '未使用'
                break
              }
              // });
            }
            // console.log(juanliao)
            var sho = app.chushihua(juanliao)

            that.setData({
              faliao: sho.faliao,
              liaopianone: sho.liaopianone,
              liaopian: sho.liaopian
            })
            //   setTimeout(() => {
            //  that.huoquqd()
            //   }, 20000);
            // setTimeout(


            // ,5000)

          }
        })

      } else if (this.data.tuiliao === true) {
        var that = this
        var escjuan = this.data.record
            escjuan.kuwei = this.data.ku
            escjuan.record.push({ zt: '余卷', time:Date(), address: '多余卷料退料,卷料放在'+ this.data.ku +'库位,操作人：' + app.globalData.yh_name })
            escjuan.state = '余卷'
        await wx2.requestSync( //NO.4
          app.globalData.url+"updateMian",
          {
            _id: escjuan._id,
            kuwei: that.data.ku,
            gjh: escjuan.gjh,
            record: [{ zt: '余卷', time:'', address:'多余卷料退料,卷料放在'+ that.data.ku +'库位,操作人：' + app.globalData.yh_name }],
            state: '余卷'
          }, null, 'POST').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
            var liaopianone = that.data.liaopianone
            var openjuanliao = that.data.openjuanliao
            console.log("新增成功",escjuan)
            liaopianone.push(escjuan)
            console.log(liaopianone)
            that.kuweichushihua(liaopianone)
            that.shanchu(openjuanliao,"_id",escjuan._id)
            // that.dandushux()
            if (res.data === 1){
              that.setData({
              openjuanliao,
              liaopian:liaopianone,
              ljhx:0,
              liaopianone,
              'yxjl[0]':false,
              // modalName:'Modal',
              modalName: 'Modal',
              coty: '退料成功！',
              tantan: false,
              tuiliao:false
            })  
            }else{
              console.log("退料失败")
            wx.showToast({
              title: '退料出错。'
            })              
            }

            // that.setData({
            //   modalName: 'Modal',
            //   coty: '退料成功！'
            // })
            console.log(res)
            // let juanliao = app.globalData.juanliao
            // console.log(juanliao, that.data.record)
            // for (let j = 0; j < juanliao.length; j++) {
            //   const element = juanliao[j];
            //   // juanliao.forEach(element => {
            //   if (element._id === record._id) {
            //     element.kuwei = ku
            //     // element.record = record.record.push({ zt: '余卷', time: that.timefun(false), address: '到达开卷场地，卷料放在'+ku+'库位，操作人：'+app.globalData.yh_name })
            //     element.record.push({ zt: '余卷', time: that.timefun(false), address: '到达开卷场地，卷料放在' + ku + '库位，操作人：' + app.globalData.yh_name })
            //     element.state = '余卷'
            //     break
            //   }
            //   // });
            // }
            // // console.log(juanliao)
            // var sho = app.chushihua(juanliao)

            // that.setData({
            //   faliao: sho.faliao,
            //   liaopianone: sho.liaopianone,
            //   liaopian: sho.liaopian
            // })








          }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数
            console.log("error:" + res.errMsg);
            wx.showToast({
              title: '系统出错。'
            })
          });




        return
        const db = wx.cloud.database()
        const _ = db.command
        db.collection('mian').where({ _id: _.eq("notdelete") })
          .update({
            data: {
              pfsc: _.pull({ _id: escjuan._id })
            },
            success: function (res) {

              // var liaopian = that.data.liaopian
              escjuan.state = "余卷"
              escjuan.kuwei = that.data.ku
              escjuan.record.push({ zt: '余卷', time: that.timefun(false), address: '操作人：' + app.globalData.yh_name })

              db.collection('mian').add({
                data: escjuan,
                success: function (res) {
                  var liaopianone = that.data.liaopianone
                  console.log("新增成功")
                  liaopianone.push(escjuan)
                  that.setData({
                    liaopianone,
                    // modalName:'Modal',
                    nddalName: 'DialogModal1',
                    coty: "退料成功！",
                    tantan: false
                  })
                }
              })
            }
          })
      }
    }
    // else if(id === "取消"&&this.data.tantan === false){
    else if (id === "取消" && this.data.tantan === false) {

      if (this.data.coty === "请输入库位号：" && id === "取消") {
        console.log("yess")
      }
      console.log("kyzhe")
      this.setData({
        modalName: 'DialogModal2',
        tantantxt: ""
      })


    } else if (id === "确定" && this.data.tantan === true) {
      if (this.data.tanxan === "请输入钢卷号：") {
        that.gjh(this.data.tantantxt)
        this.setData({
          tantantxt: ''
        })

      } else if (this.data.tanxan === "请输入库位号：") {

        this.kuweiyanzhen(this.data.tantantxt)
        this.kuweichushihua()
      } else if (this.data.tanxan === "请输入退料库位号：") {
        this.kuweiyanzhen(this.data.tantantxt)
      }
    } else if (id === "取消" && this.data.tantan === true) {
      if (this.data.tanxan === "请输入库位号：") {
        console.log("yess")
        this.setData({
          modalName: 'DialogModal2'
        })
      }
      if (this.data.tanxan === "请输入钢卷号：") {
        this.setData({
          modalName: '',
          tanxan: '',
          tantan: false,
          tantantxt: ''
        })

      }

    }
  },
  ydfz: function (e) {
    // console.log(e.detail.value)
    this.setData({
      tantantxt: e.detail.value
    })


  },

  kuweiyanzhen: function (kk) {
    // kk = this.data.tantantxt.toUpperCase()
    if (kk == "") {
      return
    }
    kk = kk.toUpperCase()
    kk = kk.replace(/[^A-Za-z0-9]/ig, "")

    let q = 0
    let ku = ''
    let kwz = this.data.kwz

    console.log(this.data.kwz, this.data.wz)
    let wz = []
    this.data.wz.forEach(eles => {
      if (eles.wz != " ") {
        wz.push(eles.wz)
      }
    });
    let txtwz = wz.toString()
    let txtkwz = kwz.toString()
    console.log(txtwz, txtkwz)
    if (txtwz.indexOf(kk) === -1 && kk.search(/[A-G]/ig) > -1 && kk.search(/[0-9]/ig) > -1) {
      q = 2
    } else if (txtwz.indexOf(kk) > -1 && txtkwz.indexOf(kk) > -1 && kk.search(/[A-G]/ig) > -1 && kk.search(/[0-9]/ig) > -1) {
      q = 1
    } else if (txtwz.indexOf(kk) > -1 && txtkwz.indexOf(kk) === -1 && kk.search(/[A-G]/ig) > -1 && kk.search(/[0-9]/ig) > -1) {
      q = 0
    } else if (kk.search(/[A-Z]/ig) > -1 && !kk.search(/[0-9]/ig) > -1 || !kk.search(/[A-Z]/ig) > -1 && kk.search(/[0-9]/ig) > -1) {
      q = 2
    }
    console.log(kk)
    if (q === 0) {
      ku = "此库位已有卷料，请重新选择！"
      this.setData({
        modalName: 'DialogModal1',
        coty: ku,
        tantan: false
      })
    } else if (q === 1) {
      ku = "是否选择放入 " + kk + " 库位？"
      this.setData({
        modalName: 'DialogModal1',
        coty: ku,
        ku: kk,
        tantan: false
      })
    } else if (q === 2) {
      ku = "请输入正确的库位号！"
      this.setData({
        modalName: 'DialogModal1',
        coty: ku,
        tantan: false
      })
    }

  },

  tanchuang: function () {
    if(!app.quanxianyanzhen(64)){
      console.log("无权限")
    return   
    }
    // this.setData({
    //   // modalName:'DialogModal2'
    //   modalName:'RadioModal'

    // })
    //     var i = getApp()
    // app.globalData.juanliao



    // var tan
    // const db = wx.cloud.database()
    // var ab = dayjs(Date()).format("YYYY-MM-DD HH:mm:ss")
    // var kk = this.timefun(false)
    // var ka = this.timefun(true)
    // console.log(db.serverDate(),Date(),ab,kk,ka)
    this.setData({
      tantan: true,
      modalName: 'DialogModal1',
      tanxan: '请输入钢卷号：'
    })




  },
  timefun: function (a) {
 
    if (a === true) {
    const db = wx.cloud.database()     
      return db.serverDate()
    } else if (a === false) {
      return Date()
    }
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: async function () {
    var that = this
    this.quanxian(40)
    let systemInfo = wx.getSystemInfoSync()
//     // px转换到rpx的比例
//     let pxToRpxScale = 750 / systemInfo.windowWidth;
//     // 状态栏的高度
//     let ktxStatusHeight = systemInfo.statusBarHeight * pxToRpxScale
//     // 导航栏的高度
//     let navigationHeight = 44 * pxToRpxScale
//     // window的高度
//     let ktxWindowHeight = systemInfo.windowHeight * pxToRpxScale
//     // 屏幕的高度
//     let ktxScreentHeight = systemInfo.screenHeight * pxToRpxScale
//     // 底部tabBar的高度
//     let tabBarHeight = ktxScreentHeight - ktxStatusHeight - navigationHeight - ktxWindowHeight
// console.log(pxToRpxScale,ktxStatusHeight,navigationHeight,ktxWindowHeight,ktxScreentHeight,tabBarHeight)
    let gd = systemInfo.windowHeight;
    let kd = systemInfo.windowWidth;
    let wid = 750/kd
    var view = await this.scrollview('.coont')
    console.log(view)
    var view1 = await this.scrollview('#biaotou1')
    // var view2 = await this.scrollview('.weizhidahezi')
    // console.log(view2,"位置大盒子")   
    var box = (view1.top - view.top - view.height) * this.data.wid
    // console.log(box)
    // var box0 = await this.scrollview('.biaotou') 
    var box1 = await this.scrollview('.box11')
    // var box2 = await this.scrollview('.box11')
    // var box3 = await this.scrollview('.box11')
    // const query = wx.createSelectorQuery().in(this);
    // query.select('#box1').boundingClientRect(data => {
      // scroll-view组件高度scrollHeight
      console.log(box1)
  // that.scrollHeight = parseInt(((gd - data.height + 1) * (750 / kd)));
// }).exec();
    console.log(gd,kd,wid,that.scrollHeight)
    this.setData({
      wid,
       gd,
      // 'h[0]': gd - 153*wid,
      // 'h[1]': gd - 700*wid,
      'h[1]': (gd/2)*wid,
      'h[0]':(gd-(box1.top+box1.height))*wid ,
      'h[2]': (gd - 196/wid)/2,
      'h[3]': gd - 168 / wid,
      // "h[1]":(gd - view1.top -view1.height *2-box) * wid    
    });
  },
scrollHeight: async function (p) {
  // let gd = wx.getSystemInfoSync().windowHeight;
  // let kd = wx.getSystemInfoSync().windowWidth;
  // let wid = 750/kd

  // var box0 = await this.scrollview('.box11') 
  // var box1 = await this.scrollview('.biaotou')
  // var box2 = await this.scrollview('.box11')
  // var box3 = await this.scrollview('.box11')
  // const query = wx.createSelectorQuery().in(this);
  // query.select('#box1').boundingClientRect(data => {
    // scroll-view组件高度scrollHeight
    // console.log(data)
// that.scrollHeight = parseInt(((gd - data.height + 1) * (750 / kd)));
// }).exec();
  // console.log(gd,kd,wid,that.scrollHeight)
  // this.setData({
  //   'h[1]':(gd-box1.top-box1.height)*wid ,
  //   'h[0]':(gd-box0.top-box1.height)*wid ,
  //   'h[2]': (gd - 196*wid)/2,
  //   'h[3]': gd - 168 * wid    
  // });
  // var view = await this.scrollview('.coont')
  // console.log(view)
  var view1 = await this.scrollview('#biaotou1')
  // var view2 = await this.scrollview('.weizhidahezi')
  // console.log(view2,"位置大盒子")   
  console.log(view1,'全选确认')
  // var box = (view1.top - view.top - view.height) * this.data.wid
  this.setData({
        'h[1]':Math.round((this.data.gd - view1.top - view1.height + p) * this.data.wid )
  })
},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: async function () {
 
    // var dada = await app.chaojifenlei("getMian","=","运输中")
    // console.log(dada)
    // var faliao = dada.res
    // dada = await app.chaojifenlei("getMian","=","未使用") 
    // var liaopianone = dada.res 
    // dada = await app.chaojifenlei("getMian","=","余卷") 
    // liaopianone = liaopianone.concat(dada.res)
    // dada = await app.chaojifenlei("getMian","=","待处理") 
    // liaopianone = liaopianone.concat(dada.res)
    // dada = await app.chaojifenlei("getMian","=","拆包中") 
    // var daiscone = dada.res  
    // dada = await app.chaojifenlei("getMian","=","已送测") 
    // daiscone = daiscone.concat(dada.res)
    // console.log(liaopianone)
    // dada = await app.chaojifenlei("order/getProducing","=","生产中") 
    // console.log(dada)
    // var openjuanliao = dada.res
    // this.kuweichushihua(liaopianone)
    // var ljh = this.xuanzelist(liaopianone)
    // this.setData({ 
    //    faliao,
    //    liaopianone,
    //    daiscone,
    //    openjuanliao,
    //    liaopian:liaopianone,
    //    ljh
    // })


   
    // ---------------------------------------------------------------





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


  //手指触摸动作开始 记录起点X坐标
  touchstart: function (e) {
    //开始触摸时 重置所有删除
    this.data.liaopian.forEach(function (v, i) {
      if (v.isTouchMove)//只操作为true的
        v.isTouchMove = false;
    })
    this.setData({
      startX: e.changedTouches[0].clientX,
      startY: e.changedTouches[0].clientY,
      liaopian: this.data.liaopian
    })
  },
  //滑动事件处理
  touchmove: function (e) {
    var that = this,
      index = e.currentTarget.dataset.index,//当前索引
      startX = that.data.startX,//开始X坐标
      startY = that.data.startY,//开始Y坐标
      touchMoveX = e.changedTouches[0].clientX,//滑动变化坐标
      touchMoveY = e.changedTouches[0].clientY,//滑动变化坐标
      //获取滑动角度
      angle = that.angle({ X: startX, Y: startY }, { X: touchMoveX, Y: touchMoveY });
    that.data.liaopian.forEach(function (v, i) {
      v.isTouchMove = false
      //滑动超过30度角 return
      if (Math.abs(angle) > 30) return;
      if (i == index) {
        if (touchMoveX > startX) //右滑
          v.isTouchMove = false
        else //左滑
          v.isTouchMove = true
      }
    })
    //更新数据
    that.setData({
      liaopian: that.data.liaopian
    })
  },
  /**
   * 计算滑动角度
   * @param {Object} start 起点坐标
   * @param {Object} end 终点坐标
   */
  angle: function (start, end) {
    var _X = end.X - start.X,
      _Y = end.Y - start.Y
    //返回角度 /Math.atan()返回数字的反正切值
    return 360 * Math.atan(_Y / _X) / (2 * Math.PI);
  },
  //删除事件
  del: function (e) {
    this.data.liaopian.splice(e.currentTarget.dataset.index, 1)
    this.setData({
      liaopian: this.data.liaopian
    })
  },
  //跳转
  goDetail() {
    console.log('点击元素跳转')
  }
})




