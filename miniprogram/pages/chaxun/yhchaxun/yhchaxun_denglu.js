// pages/chaxun/yhchaxun/yhchaxun_denglu.js
var app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    slideButtone: [
    //   {
    //   type: 'wdefault',
    //   text: '编辑',
    //   extClass: 'test',
    //     src: '/page/weui/cell/icon_del.svg', // icon的路径
    // },
    {
      type: 'warn',
      // type: 'wdefault',
      text: '删除',
      extClass: 'test',
        src: '/page/weui/cell/icon_del.svg', // icon的路径
    }],
  },
  show:function(e){
    var arr = e.currentTarget.dataset.index
    var fa = e.currentTarget.dataset.var
    var variable = this.data[fa]
    variable = app.show(variable,arr)
    this.setData({
    [fa]:variable
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  massage_info:function(e){
    var inx = e.currentTarget.dataset.index
    var data = this.data.items[inx]
    wx.setClipboardData({
      data: data._openid,
      success (res) {
        // wx.getClipboardData({
        //   success (res) {
        //     console.log(res.data) // data
        //   }
        // })
      }
    })
  },
  onLoad: function (options) {
    var that = this
    wx.hideShareMenu()
    wx.showLoading({
      title: '加载中',
    })
    wx.cloud.callFunction({
        name:'echo',
        data:{
          a:'xxoo'
        }
      }).then(res =>{
        wx.hideLoading()
    //   app.globalData.ljh=res.result.data
      console.log(res.result.data)
      that.setData({
        items:res.result.data
      })
    
      })
  },
  massage: function (e) {
    var that = this
    const db = wx.cloud.database()
    const _ = db.command
    var inx = e.currentTarget.dataset.index
    var data = this.data.items[inx]
    console.log(inx, data)
    db.collection('xxoo').doc(data._id)
      .remove({
        success: function (res) {
          console.log(res)
          // wx.navigateBack({
          //   delta: 1
          // })
          // let items = that.data.items
          // items.splice(inx)
          // that.setData({
          //   items
          // })
          if (res.stats.removed) {
            that.data.items.splice(inx,1)
            that.setData({
              items:that.data.items
            })
          wx.showToast({
            title: '删除成功',
            icon: 'success',
            duration: 2000
          })
        }else{
          wx.showToast({
            title: '删除失败',
            icon: 'error',
            duration: 2000
          })  
        }         
          }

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