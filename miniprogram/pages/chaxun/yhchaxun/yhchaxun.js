// pages/chaxun/yhchaxun/yhchaxun.js
// var dayjs = require('../../miniprogram_npm/miniprogram_npm/dayjs/index')
const wx2 = require('../../../utils/request.js') //添加引用
var app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    items: [],
    slideButtone: [{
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
    }],
    page_size:10,//每页显示的数量
    page_count:0,//页码
    datalist:[],//内容
    isqq:true//是否请求查询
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
ceshi:function(e){
  wx.navigateTo({
    // url: '../../yang/yang',})
    url: '../yhchaxun/yhchaxun_denglu',})
    
},


  massage: async function(e){
console.log(e)
var f = e.detail.index
var inx = e.currentTarget.dataset.index
  var data = this.data.items[inx]
  var that = this
if (f === 0){//编辑
  wx.navigateTo({
      url: '../yhchaxun/yhchaxun_bianji?id=2',
      events: {
          // 为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
          update: function(data) {
            console.log(data)
            console.log(that.data.items)
            let items = that.data.items
            for (const key in data) {
              if (Object.hasOwnProperty.call(data, key)) {
                const element = data[key];
                if(data[key] !== items[inx][key]){
                  console.log(data[key],items[inx][key])
                  items[inx][key] = data[key]
                }
                console.log(data[key],items[inx])
              }
            }
            that.setData({
              items
            })
            console.log(items)
    //  let i = getApp() 
            // app.globalData.juanliao.push(data)
            that.setData({
              items
            })
            console.log(that.data.items)
            wx.showToast({
              title: '修改成功',
            })
          },
        },
        success: function(res) {
          // 通过eventChannel向被打开页面传送数据
          res.eventChannel.emit('acceptDataFromOpenerPage', {data})
        }
  });
}else if(f === 1){
  // const db = wx.cloud.database()
  // const _ = db.command
  var  buer = await wx.showModal({
    title:'删除用户'+data.name,
    // cancelColor: 'cancelColor',
    content:'是否删除？'
  })
  if (buer.confirm) {
    console.log('用户点击是')
  } else if (buer.cancel) {
    console.log('用户点击否')
    return
  }
  wx2.requestSync(
    app.globalData.url+"deleteUser",
     {
      openId:data.openId
    }, null,'GET').then(res=>{
      if(res.data === 1){
        let items = that.data.items
        items.splice(inx,1)
        that.setData({
          items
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
})
return
  db.collection('test').doc(data._id)
    .remove({
      success: function (res) {
        console.log(res)
        // wx.navigateBack({
        //   delta: 1
        // })
        if (res.stats.removed) {
        let items = that.data.items
        items.splice(inx,1)
        that.setData({
          items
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
}


  },
  massage_info:function(e){
   console.log(e.currentTarget.dataset.index)
   var inx = e.currentTarget.dataset.index
   var data = this.data.items[inx]
        wx.navigateTo({
            url: '../yhchaxun/yhchaxun_bianji?id=1',
            events: {
                // 为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
                acceptDataFromOpenedPage: function(data) {
                  console.log(data)
                },
            //     // someEvent: function(data) {
            //     //   console.log(data)
            //     // }
              },
              success: function(res) {
                // 通过eventChannel向被打开页面传送数据
                res.eventChannel.emit('acceptDataFromOpenerPage', {data})
              }
        });
  },
  chaxuntiaozhuan:function(){
    var that = this
    wx.navigateTo({
      url: '../yhchaxun/yhchaxun_bianji',
      events: {
        // 为指定事件添加一个监听器，获取被打开页面传送到当前页面的数据
        tpdate: function(data) {
          console.log(data)
          console.log(that.data.items)
          let items = that.data.items
          items.push(data)
          console.log(items)
  //  let i = getApp() 
          // app.globalData.juanliao.push(data)
          that.setData({
            items
          })
          console.log(that.data.items)
          wx.showToast({
            title: '添加成功',
          })
        },
      },
      success: function(res) {
        // 通过eventChannel向被打开页面传送数据
      }
  });
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.hideShareMenu()
    // console.log(option.query)
    // const eventChannel = this.getOpenerEventChannel()
    // 监听acceptDataFromOpenerPage事件，获取上一页面通过eventChannel传送到当前页面的数据
    // eventChannel.on('acceptDataFromOpenerPage', function(data) {
    //   console.log(data)
    // })

    wx.showLoading({
      title: '加载中',
    })



      var that = this
      wx2.requestSync( //NO.4
        app.globalData.url+"allUser",
        null,null,'GET').then(res =>{
          console.log(res.data)
          wx.hideLoading()
          that.setData({
            items:res.data
          })
        })


return
    wx.cloud.callFunction({
        name:'echo',
        data:{
          a:'test'
          // b:'gongduan',
          // c:['7-C1','7-100','7-200']
        }
      }).then(res =>{
    //   app.globalData.ljh=res.result.data
      console.log(res.result.data)
      wx.hideLoading()
      that.setData({
        items:res.result.data
      })
    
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