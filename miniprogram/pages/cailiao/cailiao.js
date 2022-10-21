// pages/cailiao/cailiao.js
var app = getApp();
const wx2 = require('../../utils/request.js') //添加引用
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
console.log(options)
wx2.requestSync(
  // app.globalData.url+"getSheetByShelf", {
    app.globalData.url+"getQualified", {
    // table:"mian",
    gjh:options.id
  }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
  console.log(res)
this.setData({
  dais:res.data[0]
})
}).catch(err => {
console.log("错误")
  // reject(err)
})
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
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