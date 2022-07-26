var app = getApp();
const wx2 = require('../../utils/request.js') //添加引用
Page({
  data: {
    inputShowed: false,
    inputVal: ""
  },
  onLoad: function (options) {
    this.setData({
      search: this.search.bind(this)
    })
    console.log(this.data.search)
  },
  clear:function(e){
    this.setData({
      value: '',
    });
  },
  search: function (value) {
    // if(!value){
    //   return
    // }
    var ara = new Array
    ara.push(value)
    console.log(ara)
    return new Promise((resolve, reject) => (
      //   setTimeout(()=>{
      //     resolve ([{text:value,value:1},{text:'搜索结果2',value:2}])
      //   },10)
      // )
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
          resolve(res.data)
        }
      }).catch(err => {
console.log("错误")
        reject(err)
      })
      // wx.cloud.callFunction({
      //   name: 'echo',
      //   data: {
      //     a:'test',
      //     b:'gongduan',
      //     c:ara
      //   }
      // }).then(res => {      //获取卷料清单 NO.1
      //   var that = this
      //   console.log(res)
      //   let coma = res.result.data
      // for (let inx = 0; inx < coma.length; inx++) {
      //   const element = coma[inx];
      //   element.text = element.name
      //   element.value = inx
      // }
      // console.log(coma)
      //   // resolve ([{text:value,value:1},{text:'搜索结果2',value:2}])
      //   resolve (coma)

      //   // })

      // }).catch(err =>{

      //   reject("NONONONONONONO")
      // }
      // )



    ))
    // .then(res=>{
    // console.log(res)
    // }

    // )
  },
// search: function (value) {
//   var ara = new Array
//   ara.push(value)
//   return 
  // new Promise((resolve, reject) => (
  //     setTimeout(()=>{
  //       resolve ([{text:value,value:1},{text:'搜索结果2',value:2}])
  //     },1000)
  //   ))
//     wx2.requestSync(
//       "http://172.28.136.13:8080/getSheetByShelf", {
//         // table:"mian",
//         shelfId: value
//       }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
//       console.log(res)
//       for (let inx = 0; inx < res.data.length; inx++) {
//         const element = res.data[inx];
//         element.text = "零件号:" + element.partIdT + " 料架号:" + element.shelfId
//         element.value = inx
//         resolve(res.data)
//       }
//     }).catch(err => {
// console.log("错误")
//       reject(err)
//     })
  // ))
// },
  selectResult: function (e) {
    wx.navigateTo({
      url: '/pages/liaopianlvli/liaopianlvli',
      success:function(res){
        res.eventChannel.emit('acceptDataFromOpenerPage',e.detail.item)
      }
      })
    console.log('select result', e.detail)



  },


  onReady: function () {
    //Do some when page ready.

  },
  onShow: function () {
    //Do some when page show.

  },
  onHide: function () {
    //Do some when page hide.

  },
  onUnload: function () {
    //Do some when page unload.

  },
  onPullDownRefresh: function () {
    //Do some when page pull down.

  }
})