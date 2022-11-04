// pages/record/record.js
var dayjs = require('../../miniprogram_npm/miniprogram_npm/dayjs/index')
var app = getApp()
const wx2 = require('../../utils/request.js') //添加引用
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // startdate: '2018-12-25',
    // enddate:'2019-05-02'
    multiArray:[['车型','1','2'],['零件号','3','4']],
    index:[0,0]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
      this.setData({
        startdate:dayjs(Date()).format("YYYY-MM-DD"),
        enddate:dayjs(Date()).format("YYYY-MM-DD"),
        indate:dayjs(Date()).format("YYYY-MM-DD")
      })
  },
  MultiChange:function (e) {
    console.log(e)
  },
  MultiColumnChange:function (e) {
    console.log(e)
  },
  Timebijiao:function (params) {
console.log(new Date(this.data.startdate).getTime(),"开始时间时间戳")
console.log(new Date(this.data.enddate).getTime(),"结束时间时间戳")
    if (new Date(this.data.startdate).getTime()> new Date(this.data.enddate).getTime()) {
      console.log("开始时间大于结束时间")
      // if ( new Date(this.data.startdate).getTime()+2592000000> new Date().getTime()) {
      //   console.log("结束时间为今天")
      // }
      wx.showToast({
        icon:"none",
        title: '开始时间不得大于结束时间'
      })
      this.setData({
        enddate: this.data.startdate
      })
    }
  },
  startDateChange(e) {

    this.setData({
      startdate: e.detail.value
    })
    this.Timebijiao()    
  },
  endDateChange(e) {
    this.setData({
      enddate: e.detail.value
    })
    this.Timebijiao()    
  },
  shiyan:function (params) {
    // var time = Date()
    // console.log(time)
    // console.log(dayjs(time).format("YYYY-MM-DD 00:00:00")) 
    // // console.log(dayjs(this.data.enddate).subtract(dayjs(this.data.startdate).format("YYYY-MM-DD 00:00:00")))
    // // console.log(dayjs(1650941149000).format("YYYY-MM-DD 00:00:00"))
    // var shi1 = new Date(this.data.startdate)
    // var shi2 = new Date(this.data.enddate)
    // var nb1 = shi1.getTime()
    // var nb2= shi2.getTime()
    // console.log(nb1,nb2,nb2-nb1)
    // console.log(dayjs(nb2-nb1).format("h-m-s"))
    // this.fngetsheet()
    console.log(app.globalData.ljh) 
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  fngetsheet(){
    var date = {
      startdate:this.data.startdate + " 00:00:00",
      enddate:this.data.enddate + " 23:59:59",
      partid:'18D 817 111L/G'
    }
    wx2.requestSync(
      app.globalData.url+"getsheetquantity",
      date, null, 'GET').then(res => {
        console.log(res.data)

      })
  },
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})