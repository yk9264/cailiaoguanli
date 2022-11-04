// pages/chaxun/chaxun.js
const wx2 = require('../../utils/request.js') //添加引用
var app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    iconList: [{
      icon: 'samefill',
      color: 'red',
      badge: 0,
      name: '卷料查询'
    }, {
      icon: 'friendaddfill',
      color: 'orange',
      badge: 0,
      name: '用户管理'
    },
     {
      icon: 'samefill',
      color: 'yellow',
      badge: 0,
      name: '料片查询'
    }, 
    {
      icon: 'noticefill',
      color: 'olive',
      badge: 0,
      name: '我的权限'
    },
    //  {
    //   icon: 'upstagefill',
    //   color: 'cyan',
    //   badge: 0,
    //   name: '生产查询'
    // },
    //  {
    //   icon: 'clothesfill',
    //   color: 'blue',
    //   badge: 0,
    //   name: '入库查询'
    // }, {
    //   icon: 'discoverfill',
    //   color: 'purple',
    //   badge: 0,
    //   name: '来料查询'
    // }, {
    //   icon: 'questionfill',
    //   color: 'mauve',
    //   badge: 0,
    //   name: '计划查询'
    // }, {
    //   icon: 'commandfill',
    //   color: 'purple',
    //   badge: 0,
    //   name: '出库查询'
    // }, 

  ],

  },
  dianji: async function(e){
    var that = this
    console.log(e)
    let x = e.currentTarget.dataset.xx
    console.log(x)
//下面是跳转不同页面的判断
    if(x === 0){
    wx.navigateTo({
      url: '/pages/chaxun/jlchaxun/jlchaxun',
    })
  }else if(x === 1){
    if(!app.quanxianyanzhen(1)){
      console.log("无权限")
    return   
    }
    wx.navigateTo({
      url: '/pages/chaxun/yhchaxun/yhchaxun',
    })
  }else if(x === 2){
    wx.navigateTo({
      url: '/pages/chaxun/lpchaxun/lpchaxun',
    })
  }else if(x === 3){
    // wx.navigateTo({
    //   url: '/pages/chaxun/home/home',
    // })
    this.time = setTimeout(() => {
      // that.setData({
      //   ingtxt:'--登陆超时--',
      //   ing:0,
      //   chaoshi:true
      // })
      wx.hideLoading()
      console.log("超时")
    }, 10000);
    wx.showLoading({
      title: '获取权限中',
    })
   await wx2.requestSync( //NO.4
      app.globalData.url+"allUser",
      {openId:app.globalData.yh_id},null,'GET').then(res =>{
        console.log(res.data)

        wx.hideLoading()
        app.globalData.yh_qx = res.data[0].quanxian
        that.setData({
          // items:res.data,
          modalName:'RadioModal',
          quanxian:app.globalData.yh_qx
        })
      })
      clearTimeout(that.time)
    // this.setData({
    //   modalName:'RadioModal'
    // })

  }else if(x === 4){
    wx.navigateTo({
      url: '/pages/chaxun/jlchaxun/jlchaxun',
    })
  }else if(x === 5){
    wx.navigateTo({
      url: '/pages/chaxun/jlchaxun/jlchaxun',
    })
  }else if(x === 6){
    wx.navigateTo({
      url: '/pages/chaxun/jlchaxun/jlchaxun',
    })
  }else if(x === 7){
    wx.navigateTo({
      url: '/pages/chaxun/jlchaxun/jlchaxun',
    })
  }else if(x === 8){
    wx.navigateTo({
      url: '/pages/chaxun/jlchaxun/jlchaxun',
    })
  }
},
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.hideShareMenu()
   console.log(app.globalData.yh_qx) 
   this.setData({
     quanxian:app.globalData.yh_qx
   })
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
  hideModal(e) {
    this.setData({
      modalName: null
    })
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