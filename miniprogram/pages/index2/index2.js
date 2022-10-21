// pages/index2/index2.js
var app = getApp();
// const wx2 = require('../miniprogram/utils/request.js') //添加引用
const wx2 = require('../../utils/request.js') //添加引用
Page({
  /**
   * 页面的初始数据
   */
  data: {
    months:["7-C1","7-100","7-200","物流","QRK","返工","机修","模修","仓库"],
    value: [0],
    gongduan:"",
    banci:"",
    montha:["A","B"],
    banci:"",
    gongduan:""
  },
zhuce:function (e) {
var that = this
  wx.login({
    success(res){
     if(res.code){
        var zhuce = e.detail.value
       zhuce.gongduan = that.data.gongduan
       zhuce.banci = that.data.banci 
       zhuce.code = res.code
       for (let key in zhuce) {
        if (zhuce.hasOwnProperty(key)) {
         console.log(zhuce[key]) // foo
         if (zhuce[key]==='') {
          wx.showToast({
            title: '请填写完整注册信息!',
            icon:'none'
          })
          return       
         }
        }
       }
       wx2.requestSync(
        app.globalData.url+"addUser",
        zhuce, null, 'GET').then(res=>{
          if (res.data === 1) {
            wx.navigateTo({
              url: '../index1/index1',
              })
            wx.showToast({
              title: '注册成功!',
              icon:'none'
            })
          }else{
            wx.showToast({
              title: '已注册请勿重复注册!',
              icon:'none'
            })
          }
          console.log(res)
        })
        
     }
    }
  })

    console.log(e)
},
bindPickerChange:function (e) {
  if (e.target.dataset.id === "gongduan") {
    this.setData({
      [e.target.dataset.id]:this.data.months[e.detail.value],
      index:e.detail.value
    })
  }else if(e.target.dataset.id === "banci"){
    this.setData({    
    [e.target.dataset.id]:this.data.montha[e.detail.value],
    indes:e.detail.value
  })
  }
  console.log(e)
},
tan:function (e) {
  console.log("弹了")
  // this.setData({
  //   months:["7-C1","7-100","7-200","物流","QRK","返工","机修","模修"] 
  // })
},
chufa:function (e) {
  if (e.target.dataset.id === "gongduan") {
    this.setData({
       months:["7-C1","7-100","7-200","物流","QRK","返工","机修","模修"] 
    })
  
  var shu = this.data.months
  }else if(e.target.dataset.id === "banci"){
    this.setData({
      montha:["A","B"]
   })
    var shu = this.data.montha   
  }else{
    return
  }

 var cai = e.detail.value[0]
  this.setData({
    [e.target.dataset.id]:shu[cai]
  })
  console.log(e)
},
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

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