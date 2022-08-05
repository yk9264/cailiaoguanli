// pages/chaxun/jlchaxun/jlchaxun.js
const wx2 = require('../../../utils/request.js') //添加引用
var app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // slideButtone: ,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    wx.showLoading({
      title: '加载中',
    })
    // var dada = await app.chaojifenlei("getMian" ,"=","已完成")
       var dada = await app.chaojifenlei("getMian" ,"=","已完成")
    wx.hideLoading()
    this.setData({
      juanliao:dada.res
    })
    if(app.globalData.yh_qx & 2){
      this.setData({
        slideButtone:[{
          type: 'wdefault',
          text: '编辑',
          extClass: 'test',
          src: '/page/weui/cell/icon_del.svg', // icon的路径
        },
        {
          type: 'warn',
          // type: 'wdefault',
          text: '删除',
          extClass: 'test',
          src: '/page/weui/cell/icon_del.svg', // icon的路径
        }]
      })
    }
  },
  show: function (e) {  //自动收回
    var arr = e.currentTarget.dataset.data
    var fa = e.currentTarget.dataset.var
    var variable = this.data[fa]
    variable = app.show(variable, arr)
// console.log(variable)
    this.setData({
      [fa]: variable
    })
  },
  sdd: function (e) {
    console.log(e)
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