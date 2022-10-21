// pages/lvli/lvli.js
var app = getApp();

var dayjs = require('../../miniprogram_npm/miniprogram_npm/dayjs/index')
Page({

  /**
   * 页面的初始数据
   */
  data: {
    record: [],
    juan:""
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.hideShareMenu()
    var that = this
    console.log(options.query)
    var record = this.data.record
    const eventChannel = this.getOpenerEventChannel()
    // eventChannel.emit('acceptDataFromOpenedPage', {data: 'test1'});
    // eventChannel.emit('someEvent', {data: 'test2'});
    // 监听acceptDataFromOpenerPage事件，获取上一页面通过eventChannel传送到当前页面的数据
    eventChannel.on('acceptDataFromOpenerPage', function(data) {

    //  var that = this
      
      console.log(data)
      // that.setData({
      //   juan:data.juan
      // })
      // this.chuancan(data.data.record)
      // record = data.data.record
     var jk = dayjs(data.sheetRecords[0].time).format("YYYY-MM-DD HH:mm:ss")
      console.log(jk)
    
     data.sheetRecords.forEach(element => {
       element.ctime = dayjs(element.time).format("MM-DD")
       element.csfm = dayjs(element.time).format("HH:mm")
       element.state = element.state.replace(/huanhang/g, "\n")
       if(dayjs(element.time).format("A") === 'AM'){
        element.capm = '上午'
       }else{
        element.capm = '下午' 
       }
     });



       that.setData({
        record:data,
        qx:app.globalData.yh_qx
      })   
      // setTimeout(() => {
    
      // }, 2000);
      console.log(that.data.record) 

    })
  },
  onTap:function(){
   var that = this
    console.log(this.data.record)
    var id = this.data.record._id
    const db = wx.cloud.database()
    const _ = db.command
    db.collection('sheet').doc(id)
    .remove({
      success: function(res) {
        console.log(res)
            wx.navigateBack({
    delta: 1
  })
  wx.showToast({
    title: '删除成功',
    icon: 'success',
    duration: 2000
  })
  const eventChannel = that.getOpenerEventChannel()
  // eventChannel.emit('acceptDataFromOpenedPage', {data: id,juan:that.data.juan});

      },
  fail:function(err){
console.log("error")
var id = that.data.record._id
const db = wx.cloud.database()
const _ = db.command
db.collection('mian').doc("notdelete").update({
  data: {
    pfsc: _.pull({
      _id:_.eq(id)
    })
  }
})
  }
    })
//8/9写到这儿了。
















//     wx.cloud.callFunction({
//       name:'delete',
//       data:{
//         a:this.data.record.gjh
//       }
//     }).then(res =>{
//      console.log(res)
// if(res.result.stats.removed === 1){
//     wx.navigateBack({
//     delta: 1
//   })
//   wx.showToast({
//     title: '删除成功',
//     icon: 'success',
//     duration: 2000
//   })

// }else{
//   wx.showToast({
//     title: '删除失败',
//     icon: 'error',
//     duration: 2000
//   })
  
// }


//       });



  },
  tiaozhuan:function (e) {
    // console.log(e)
    var id = e.currentTarget.dataset.id
    // return
      wx.navigateTo({
      url: '../cailiao/cailiao?id='+id,
      success:function(res){
        // res.eventChannel.emit('acceptDataFromOpenerPage',e.detail.item)
      }
      })
  },
chuancan:function(e){
  this.setData({
    record:e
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