// pages/chaxun/yhchaxun/yhchaxun_bianji.js
var i = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
nb:0,
mian:{}
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.hideShareMenu()
    
console.log(options)
this.setData({
  nb:Number(options.id)
  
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
tianjia: async function(e){
  if (this.data.nb === 2){
    console.log(e)
    var b = e.detail.value
    
    b.quanxian = b.quanxian!=''? parseFloat(b.quanxian.replace(/\D/g, '')):false
    b.gonghao = b.gonghao!=''? parseFloat(b.gonghao.replace(/\D/g, '')):false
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
    var fa = await i.xiugai('test',b,id)
    console.log(fa)
    var fa = await i.xiugai('xxoo',b,id)
    console.log(fa)
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.emit('update', c);
  }else{
console.log(e)
var b = e.detail.value
b.quanxian = parseFloat(b.quanxian.replace(/\D/g, ''))
b.gonghao = parseFloat(b.gonghao.replace(/\D/g, ''))
var fa = await i.tianjia('test',b)
console.log(fa)
b._id = fa._id
  const eventChannel = this.getOpenerEventChannel()
  eventChannel.emit('tpdate', b);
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