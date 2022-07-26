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
    yh_nm: '初始值'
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
    app.globalData.yh_gh = a.gonghao
    app.globalData.yh_name = a.name
    app.globalData.yh_qx = a.quanxian
    app.globalData.yh_bc = a.banci
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.cloud.callFunction({
      name: 'ceshi',
      data: {}
    }).then(res => {
      console.log(res.result.openid)
      wx.cloud.callFunction({
        name: 'dengl',
        // data:{ de:this.data.yh_bid}
        data: { de: res.result.openid }
      }).then(res => {
        // console.log(res)
        // console.log(res.result.data.length)
        if (res.result.data.length != 0) {
          this.baocunbendi(res.result.data[0])
          // this.lnitialize(res.result.data[0].name)
          this.lnitialize()
          wx.switchTab({
            url: '/pages/ceshi/ceshi',

            //   url:this.data.a[f]
          })
          wx.showToast({
            title: '登录成功',
          })
          console.log(app.globalData)
        } else {

        }
      })
      app.globalData.yh_id = res.result.openid
      this.setData({
        yh_bid: app.globalData.yh_id
      })
      // console.log(this.data.yh_bid)
    });
    // this.setData({
    //   i.globalData.yh_id = this.data.yh_bid:,
    //   yh_bid:i.globalData.yh_id
    // })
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
app.lnitialize()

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