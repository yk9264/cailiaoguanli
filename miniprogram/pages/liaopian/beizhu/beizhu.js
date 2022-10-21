// pages/liaopian/beizhu/beizhu.js
var app = getApp();
const wx2 = require('../../../utils/request.js') //添加引用
Page({

  /**
   * 页面的初始数据
   */
  data: {
    inputShowed: false,
    inputVal: ""
  },
  search: function (value) { // 搜索框
    var ara = new Array
    ara.push(value)
    console.log(ara)
    return new Promise((resolve, reject) => (
      wx2.requestSync(
        app.globalData.url+"getSheetByShelf", {
          // table:"mian",
          shelfId: value
        }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
        console.log(res)
        for (let inx = 0; inx < res.data.length; inx++) {
          const element = res.data[inx];
          element.text = "零件号:" + element.partIdT + " 料架号:" + element.shelfId
          element.value = inx
          console.log(inx)
          resolve(res.data)
        }
      }).catch(err => {
console.log("错误")
        reject(err)
      })
    ))
  },
  selectResult: function (e) {
    wx.navigateTo({
      url: '/pages/liaopianlvli/liaopianlvli',
      success:function(res){
        res.eventChannel.emit('acceptDataFromOpenerPage',e.detail.item)
      }
      })
    console.log('select result', e.detail)
  },
  clear:function(e){
    this.setData({
      value: '',
    });
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      search: this.search.bind(this)
    })
    console.log(this.data.search)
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