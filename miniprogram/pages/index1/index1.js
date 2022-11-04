var app = getApp();
// const wx2 = require('../miniprogram/utils/request.js') //添加引用
const wx2 = require('../../utils/request.js') //添加引用


// pages/index1/index1.js
Page({

  /**
   * 页面的初始数据
   */
  data: { 
    a: ["/pages/index1/index1",
      "/pages/index/index",
      "/pages/userConsole/userConsole",
      "/pages/storageConsole/storageConsole",
      "/pages/databaseGuide/databaseGuide",
      "/pages/addFunction/addFunction",
      "/pages/deployFunctions/deployFunctions",
      "/pages/chooseLib/chooseLib",
      "/pages/openapi/openapi",
      "/pages/openapi/serverapi/serverapi",
      "/pages/openapi/callback/callback",
      "/pages/openapi/cloudid/cloudid",
      "/pages/im/im",
      "/pages/im/room/room",
      "/pages/yang/yang",
      "/pages/ceshi/ceshi"],
    b: '',
    yh_bid: '',
    yh_bgh: '',
    yh_nm: '初始值',
    ing:0,
    ingtxt:'登陆中..',
    chaoshi:false
  },

  keyInput: function (e) {
    console.log(e)
    this.setData({
      b: e.detail.value
    })
    console.log(this.data.b)
  },
  search: function (e) {
    var i = getApp();
    console.log(i.globalData.yh_id);
    console.log(this.data.b);
    if(!this.data.b){
      wx.showToast({
        title: '请输入工号登录',
        icon:'error'
      })
      return
    }
    const db = wx.cloud.database();
    db.collection('xxoo').where({
      gonghao: this.data.b
    }).get().then(res => {
      console.log(res.data.length)
      console.log(res)
      if (res.data.length == 0) {
        db.collection('test').where({
          gonghao: Number(this.data.b)
        }).get().then(res => {
          if (res.data.length > 0) {
            console.log(res.data.length)
            // console.log(res.data[0].name)
            console.log(this.data.yh_nm)
            this.setData({
              yh_nm: res.data[0].name
            })
            console.log(db)
            console.log(this.data.yh_nm)
            console.log(res.data[0].name)
            if (res.data[0].name != undefined) {
              var suoyou = res.data[0]
              db.collection('xxoo').add({
                data: {
                  _id:res.data[0]._id,
                  name: res.data[0].name,
                  banci: res.data[0].banci,
                  quanxian: res.data[0].quanxian,
                  gonghao: res.data[0].gonghao
                }
              }).then(res => {
                console.log(res)
                this.baocunbendi(suoyou)
                // this.lnitialize(this.data.yh_nm)
                this.lnitialize()
                wx.showToast({
                  title: '登录成功',
                  icon:'success'
                })
                console.log(res)
                wx.switchTab({
                  url: '/pages/ceshi/ceshi',
                })
              })
            } else {
              wx.showToast({
                title: '登录失败',
                icon:'error'
              })
            }
            // res.data[0].name
            // const db = wx.cloud.database();
            // }else{
            // }
          }
          else {
            wx.showToast({
              title: '无登录权限',
              icon:'error'
            })
          }
        })
      } else {
        wx.showToast({
          title: '解绑后再登录',
          icon:'error'
        })
      }
    })

    // db.collection('test').doc(string(this.data.b)).get()
    // {
    //   data:{
    //     gonghao:string(this.data.b)
    //   }
    // }).get()
    // .then(res =>{
    // console.log(res)
    // })
    //   var hi = this.data.b;
    // console.log(hi);
    // var f = this.data.b
    // console.log(this.data.a[f]);
    // wx.switchTab({
    //   // url: '/pages/yang/yang',
    //   url:this.data.a[f]
    //  })
    //  wx.navigateTo({
    //   url: this.data.a[f],
    // })
    // wx.cloud.callFunction({
    //   name:'ceshi',
    //   data:{gh:f}
    // }).then(res =>{
    //   console.log(res.result.appid);
    //   console.log(res.result.openid);
    // wx.switchTab({
    //   url: '/pages/yang/yang',
    // //   url:this.data.a[f]
    //  })
    // })
    // const db = wx.cloud.database()
    // const todos = db.collection('test')
    // db.collection('test').add({
    //   data:{
    //     gongh:f,
    //     // openid: wxContext.OPENID,
    //     // appid: wxContext.APPID,
    //     // unionid: wxContext.UNIONID,
    //   }
    // })
    // .then(res=>{
    //   console.log(res)
    // })



  },


  baocunbendi: function (a) {
    app.globalData.yh_gh = a.workNumber
    app.globalData.yh_name = a.name
    app.globalData.yh_qx = a.quanxian
    app.globalData.yh_bc = a.banci
    app.globalData.yh_id = a.openId
  },
  /**
   * 生命周期函数--监听页面加载
   */
  
  chaoshi:function (params) {
 
  },
  djdneglu:function (params) {
    var that = this
    this.setData({
      chaoshi:false
    })
    this.jiazai()
    this.time = setTimeout(() => {
      that.setData({
        ingtxt:'--登陆超时--',
        ing:0,
        chaoshi:true
      })
    }, 10000);
    // wx.cloud.callFunction({
    //   name: 'ceshi',
    //   data: {}
    // }).then(res => {
    //   console.log(res.result.openid)
    //   wx.cloud.callFunction({
    //     name: 'dengl',
    //     data: { de: res.result.openid }
    //   }).then(res => {
    //     if (res.result.data.length != 0) {
    //       this.baocunbendi(res.result.data[0])
    //       this.lnitialize()
    //       wx.switchTab({
    //         url: '/pages/ceshi/ceshi',
    //       })
    //       wx.showToast({
    //         title: '登录成功',
    //       })
    //       console.log(app.globalData)
    //     } else {
    //     }
    //   })
    //   app.globalData.yh_id = res.result.openid
    //   this.setData({
    //     yh_bid: app.globalData.yh_id
    //   })
    // });
    // var res = await 
    wx.login({
 success(res){
  if(res.code){
    let data = {code:res.code}

          wx2.requestSync(
      app.globalData.url+"getUser",
      data, null, 'GET').then(res=>{
     
        // if(res.data === "没有注册"){
console.log(res.data)
if (Object.prototype.toString.call(res.data) === "[object Array]") {
         that.baocunbendi(res.data[0])  
         that.lnitialize()
          wx.switchTab({
            url: '/pages/ceshi/ceshi',
          })
           wx.showToast({
            title: '登录成功',
          })
          that.setData({
            ingtxt:'登陆成功！',
            ing:100
          })
          clearTimeout(that.time)
}else if((Object.prototype.toString.call(res.data) === "[object String]")){
            wx.showToast({
            title: res.data,
            icon:'error'
          })
   setTimeout(() => {
          that.setData({
            ingtxt:'--请先注册--',
            ing:0,
            chaoshi:true
          })     
   }, 1000);
   clearTimeout(that.time)
}
          console.log(res,"这是没注册的情况")
        // }else{
        // console.log(res,这是注册了的情况)
        // baocunbendi(res.data[0])          
        // }

      }).catch(erro=>{
        // if (erro==404) {
          if (app.globalData.url === app.globalData.backurl ) {
            return
          }else{
          app.globalData.url = app.globalData.backurl 
          that.djdneglu() 
          }
        // }
      })   

 
 

  }
 }
  
 })
  },
  onLoad: function (options) {
 this.djdneglu()
  },
  jiazai:function (params) {
    var that = this
    var i = 2;
    var timer = setInterval(function () {
    // console.log(i++);
    i++
    if (Math.pow(i,2)>99) {
      that.setData({
        ing:91.2
      })      
       clearInterval(timer);
    }else{
      that.setData({
        ingtxt:Math.pow(i,2)%2==1?'登陆中..':'登陆中...',
        ing:Math.pow(i,2)
      })
    }
},100)
  },
  zhuce : function (params) {
    
    wx.redirectTo({
      url:'/pages/index2/index2',
    })  
  },
  lnitialize: function () {
    // app.lnitialize()    
    // let i = getApp();
    //获取材料清单
    //  wx.cloud.callFunction({
    //   name:'echo',
    //   data:{
    //     a:'Palist'
    //   }
    // }).then(res =>{
    // app.globalData.ljh=res.result.data
    // console.log(app.globalData.ljh)
    // })
//-------------------------------------------------------------------------------------
    //      wx2.requestSync( //NO.2
    //       app.globalData.url+"getPart",
    //        {
    //         key:"id",
    //         value:"1",
    //         op:"!="
    //       }, null,'GET').then(res=>{ 
    // app.globalData.ljh=res.data
    // console.log(app.globalData.ljh)
    //       })
//------------------------------------
// app.lnitialize()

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

  }
})