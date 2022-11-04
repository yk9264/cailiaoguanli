// pages/chaxun/yhchaxun/yhchaxun_bianji.js
var app = getApp()
const wx2 = require('../../../utils/request.js') //添加引用
Page({

  /**
   * 页面的初始数据
   */
  data: {
nb:0,
mian:{},
months:["7-C1","7-100","7-200","物流","QRK","返工","机修","模修","仓库"],
montha:["A","B"]
  },

  /**
   * 生命周期函数--监听页面加载
   */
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
  onLoad: function (options) {
    wx.hideShareMenu()
    
console.log(options)
this.setData({
  nb:Number(options.id),
  superuser:app.globalData.yh_id
})
var that = this
// console.log(option.query)
const eventChannel = this.getOpenerEventChannel()

// 监听acceptDataFromOpenerPage事件，获取上一页面通过eventChannel传送到当前页面的数据
eventChannel.on('acceptDataFromOpenerPage', function(data) {
  console.log(data)
  that.setData({
    mian:data.data
  })
  console.log(that.data.mian)
})

if (this.data.nb === 1){
  this.setData({
    disa:true
  })
}else if(this.data.nb === 2){
  this.setData({
    disa:false
  })
}else{
  this.setData({
    disa:false
  })
}



  },
  bindswitch:function (e) {
    console.log(e)
  },
tianjia: async function(e){

  if (this.data.nb === 2){
  // var eventChannel = this.getOpenerEventChannel()    
    console.log(e)
    var mian = this.data.mian
    var b = e.detail.value
    b.quanxian = Number(b.quanxian)
    console.log(b)
    var quanxian = 0
    for (const k in b) {
      if (Object.hasOwnProperty.call(b, k)) {
        const obj = b[k];
        if (obj==='') {
            wx.showToast({
              title: '请填写完整信息！',
              icon: 'error',
              duration: 2000
            })
            return
        }
        if (obj === true) {
          console.log(obj,k)
          quanxian = quanxian + Number(k)
          delete b[k]        
        }else if(obj === false){
          delete b[k] 
        }
      }
    }
    b.quanxian = quanxian
    var bl = true
    for (const k in b) {
      if (Object.hasOwnProperty.call(b, k)) {
        const obj = b[k];
        if (obj !== mian[k]) {
          bl = false
        }
      }
    }
    if (bl) {
        wx.showToast({
          title: '没有修改!',
          icon: 'error',
          duration: 2000
        })
        return  
    }
    console.log(quanxian,b)

    // return 

    // await 
    wx2.requestSync( //NO.4
      app.globalData.url+"updateUser",
    b,
   null, 'get').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
    console.log(res)
    if (res.data > 0) {
      const eventChannel = this.getOpenerEventChannel()
      eventChannel.emit('update',b);
      wx.showToast({
        title: '更新成功!',
        icon:'success',
        duration: 2000
      })
    }
   })
    return
    b.quanxian = b.quanxian!=''? parseFloat(b.quanxian.replace(/\D/g, '')):false
    b.workNumber = b.workNumber!=''? parseFloat(b.workNumber.replace(/\D/g, '')):false
    var id = this.data.mian._id
    var c = new Object
    var d = new Object
    console.log(b,d)
    for (const key in b) {
      if (Object.hasOwnProperty.call(b, key)) {
        const element = b[key];
        if(!element){
          wx.showToast({
            title: '请填写完整信息！',
            icon: 'error',
            duration: 2000
          })
          return
        }
        if(b[key] !== this.data.mian[key]){
          c[key] = b[key]
        }
        console.log(key)
      }
    }
    var ar = Object.keys(c);
    if(ar.length === 0){ return}
console.log(c)
console.log(b,id)   
    // var fa = await i.xiugai('test',b,id)
    // console.log(fa)
    // var fa = await i.xiugai('xxoo',b,id)
    // console.log(fa)
    
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.emit('update', c);
  }else{
console.log(e)
var b = e.detail.value
b.quanxian = parseInt(b.quanxian)
// b.workNumber = parseFloat(b.workNumber.replace(/\D/g, ''))

console.log(b)

var that = this
wx2.requestSync( //NO.4
  app.globalData.url+"updateUser",
  b,null,'GET').then(res =>{
console.log(res)
  })

// var fa = await i.tianjia('test',b)
// console.log(fa)
// b._id = fa._id
//   const eventChannel = this.getOpenerEventChannel()
//   eventChannel.emit('tpdate', b);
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