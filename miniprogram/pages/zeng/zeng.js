// pages/zeng/zeng.js

var dayjs = require('../../miniprogram_npm/miniprogram_npm/dayjs/index')
// var { request } = require('../../utils/request.js')
const wx2 = require('../../utils/request.js') //添加引用
var app =  getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    ljh: [],
    i: 10,
    index2: [0, 0],
    onlyarr: [[], []],
    cont: [],
    gjh: '',
    zl: '',
    slideButtons: [{
      text: '普通',
      src: '/page/weui/cell/icon_love.svg', // icon的路径
    }, {
      type: 'warn',
      text: '警示',
      extClass: 'test',
      src: '/page/weui/cell/icon_del.svg', // icon的路径
    }],
    show: [false, false, false, false, false]
  },
  hideModal(e) {
    this.setData({
      modalName: null
    })
  },
  ceshi1: async function (params) {
    var i = getApp()
    //     i.fun().then(res=>{
    // console.log(res)
    //       }
    //     )
    var fa = await i.fun()
    console.log(fa)
  },
  show: function (e) {
    var arr = e.currentTarget.dataset.data
    var show = this.data.show
    for (let i = 0; i < show.length; i++) {
      if (arr === i) {
        show[i] = true
      } else {
        show[i] = false
      }


    }

    this.setData({
      show
    })
  },
  slideButtonTap: function (e) {
    let f = e.detail.index
    let show = this.data.show
    if (f === 0) {
      console.log("置顶")
    } else {
      show.splice(e.currentTarget.dataset.data, 1)
      this.setData({
        show
      })
    }
    // console.log(e)
  },

  chufa: function (e) {
    var pages = getCurrentPages();
    var prevpage = pages[pages.length - 2];
    // prevpage.setData({faliao[1].name:151515})
    // var bb = e.datail.value
    // prevpage.shua(bb)
    // e.datail.value

  },
  bindcolumnchange: function (e) {


    var i = e.detail.value

    if (e.detail.column === 0) {

      this.xuanzeqi(this.data.onlyarr[0][i].dsg)
    }




  },
  yyds: function (e) {
    // console.log(e)
    let x = e.currentTarget.dataset.id

    if (x === "zl") {
      let it = e.detail.value.replace(/[^0-9]/ig, "")

      this.setData({
        zl: it
      })
    } else if (x === "gjh") {
      let it = e.detail.value.replace(/[^A-Za-z0-9]/ig, "")
      this.setData({
        gjh: it
      })
    }
  },
  saoma: function (e) {
    var that = this
    var i = that.data.i
    var ljh = that.data.ljh
    var kk = e.target.dataset.id
    // ljh[i]['重量']kk
    // console.log(kk)
    // console.log(e)


    if (kk === 'gjh') {
      wx.scanCode({
        onlyFromCamera: true,
        success(res) {
          // ljh[i]['钢卷号'] = res.result
          let txt = res.result.replace(/[^A-Za-z0-9]/ig, "")
          if (txt.length > 13 || txt.length < 6) {
            let ke = "钢卷号条码有误，请重试！"
            that.setData({
              modalName: 'Modal',
              coty: ke,
            })
            return
          }
          that.setData({
            gjh: txt
          })

          // console.log(res)

        }
      })
    } else {

      wx.scanCode({
        onlyFromCamera: true,
        success(res) {
          // ljh[i]['重量'] = res.result
          let txt = res.result.replace(/[^0-9]/ig, "")
          if (txt.length > 6 || txt.length < 4) {
            let ke = "卷料重量条码有误，请重试！"
            that.setData({
              modalName: 'Modal',
              coty: ke,

            })
            return
          }
          that.setData({
            zl: txt
          })
        }
      })
    }
  },
  xuanzeqi: function (a) {
    var onlyarr = this.data.onlyarr
    var ljh = this.data.ljh

    onlyarr[1] = []
    ljh.forEach(element => {
      if (a === element['partId']) {
        onlyarr[1].push({ dsg: element['supplier'] })
      }
    });
    this.setData({
      onlyarr
    })
    console.log(onlyarr, ljh)
  },

  //  banner:function(){
  //   return request('http://172.28.136.230:8080/getMian',{
  //     table:"mian",
  //     key:"state",
  //     value:"已使用",
  //     op:"!="
  //   })
  //   module.exports = {
  //     banner
  //   }
  // },

  ceshi: function () {
    var ix = getApp();
    this.setData({
      ljh: ix.globalData.ljh
    })
    // console.log(this.data.ljh)
    var data = {
      ljh: this.data.ljh,
      index2: this.data.index2,
      onlyarr: this.data.onlyarr,
    };
    // console.log(data)
    for (var i = 0; i < data.ljh.length; i++) {
      let fla = true
      for (let j = 0; j < data.onlyarr[0].length; j++) {
        if (data.ljh[i]['partId'] === data.onlyarr[0][j].dsg) {
          fla = false
        }
      }
      if (fla) {
        data.onlyarr[0].push({ dsg: data.ljh[i]['partId'] })
      }
    }
    // console.log(data.onlyarr[0])
    this.setData(data);
    this.xuanzeqi(data.onlyarr[0][0].dsg)



    // let abc = this.banner()
    // console.log(abc)
  },
  change: function (e) {
    var ljh = this.data.ljh
    var onlyarr = this.data.onlyarr
    var index2 = e.detail.value
    this.setData({
      index2
    })
    // console.log(onlyarr[0][index2[0]].dsg)
    // console.log(index2)
    // console.log(onlyarr[1][index2[1]].dsg)
    for (let j = 0; j < ljh.length; j++) {
      if (onlyarr[0][index2[0]].dsg === ljh[j]['partId'] && onlyarr[1][index2[1]].dsg === ljh[j]['supplier']) {
        this.setData({
          i: j
        })
        const eventChannel = this.getOpenerEventChannel()
        eventChannel.emit('apdate', j);

      }
    }
    // console.log(e)
  },
  time: function (e) {
    //   const db = wx.cloud.database()
    // var tim = db.serverDate()
    //   var date = tim.getFullYear() + "年" + tim.getMonth() + "月" + tim.getDate() + "日"
    //   // return date
    // console.log(e.currentTarget.dataset.target)
    this.setData({
      modalName: e.currentTarget.dataset.target
    })


  },


  ceshiqwe: function () {
    var txta = "鞍钢蒂森克虏伯汽车钢有限公司;品名:热镀锌钢带;日期:2020-12-09;标准:HZ2P070R0253/CR210BH-GI40/40;计重方式:实际;规格0.700X1730;净重KG:7680;毛重KG:7769;钢卷号:542044_202;镀层重量:43.0/43.0/;订单号:25739/80;张数:0;炉号:0A6917C10;到站港:;收货单位:;"
    var txxt = this.erweima(txta)
    console.log(txxt)
  },
  calculator: function (x) {
    var that = this
    var app = getApp();
    wx.scanCode({
      onlyFromCamera: true,
      success(res) {
        var ljh = that.data.ljh
        // var juan = that.erweima(res.result)
        wx.showLoading({
          title: '识别中..',
        })
        setTimeout(function () {
          wx.hideLoading()
        }, 8000)
        var juan = app.erweima(res.result)
        if (juan.supplier === "失败") {
          console.log("失败")
          return
        }
        for (let i = 0; i < ljh.length; i++) {
          const element = ljh[i]["materialId"];


          if (juan.standard.indexOf(ljh[i]["materialId"].slice(0, 7)) > -1 && juan.size.indexOf(ljh[i]["materialSpecification"].replace(/0/g, "")) > -1 && juan.supplier.indexOf(ljh[i]["supplier"]) > -1) {
            console.log(ljh[i]["materialId"], ljh[i]["materialSpecification"], ljh[i]["supplier"], ljh[i]["partId"])
            that.setData({
              i,
              gjh: juan.coilnumber.replace(/[^A-Za-z0-9]/ig, ""),
              zl: juan.weight
            })
            break
          }
          // if (3>2&&6>5&&9>5){}
          // console.log(txt)

        }
        wx.hideLoading()
        console.log(juan)


      }
    })
  },
  resets: function () {
    this.setData({
      gjh: "",
      zl: ""
    })
  },
  tianjia: function (e) {
    var i = getApp();
    // const db = wx.cloud.database()
    // console.log(db.serverDate())
    var luru = e.detail.value
    
    for (const key in luru) {
      console.log(Object.hasOwnProperty.call(luru, key), luru, key)  //返回一个布尔值，指示对象自身属性中是否具有指定的属性（也就是，是否有指定的键）
      if (Object.hasOwnProperty.call(luru, key)) {
        const element = luru[key];
        if (element === '') {
          // console.log('中断', e.currentTarget.dataset.target)
          let ke = "请填写完整信息！"
          this.setData({
            modalName: e.currentTarget.dataset.target,
            coty: ke
          })
          return
        }
      }
    }
    luru.zl = Number(luru.zl)
    luru.single = new Object
    luru.single.zongshu = parseInt(Number(luru.zl) / this.data.ljh[this.data.i]['quotaPer'])
    luru.single.yingkui = Number(0)
    luru.single.shengyu = luru.single.zongshu
    luru.name = this.data.ljh[this.data.i]['partId']
    luru.state = '运输中'
    luru.record = [{ zt: '运输中', time:'', address: '仓库已发出，此卷料可生产' + luru.single.zongshu + '件，操作人：' + i.globalData.yh_name }]
    // luru.record = [{ zt: '运输中', time: db.serverDate(), address: '仓库已发出，此卷料可生产' + luru.single.zongshu + '件，操作人：' + i.globalData.yh_name }]
    // luru.time = db.serverDate()
    luru.kuwei = ''
    luru.qualified = { qfqd: 0, klqd: 0, ysl: 0, r: 0, n: 0, ra: 0, pc: 0, btz: 0, dxl: 0, good: false }
    luru.yh_name = i.globalData.yh_name
    console.log(JSON.stringify(luru))
    // luru.gjh = JSON.stringify(luru)
    wx.showLoading({
      title: '添加中',
    })
    wx2.requestSync(
      // "http://172.28.136.139:8080/addMian",
      //  {key:"试一下"}, null).then(res=>{ 
      //    console.log(res)   
      //  }) 
      //任务成功执行的操作，对应Promise中的 resolve(res)函数
      app.globalData.url+"addMian",
      luru, null, 'POST').then(res => {
        console.log(res)
        if (res.data === -1) {
          wx.hideLoading()
          wx.showToast({
            title: '钢卷号重复',
            icon: 'error'
          })
          return
        } else {
          wx.hideLoading()
          wx.showToast({
            title: '添加成功',
          })
          this.setData({
            gjh:'',
            zl:''
          })
        luru._id = res.data
        luru.record = [{ zt: '运输中', time: dayjs(Date()).format("YYYY-MM-DD HH:mm:ss"), address: '仓库已发出，此卷料可生产' + luru.single.zongshu + '件，操作人：' + i.globalData.yh_name }]
       const eventChannel = this.getOpenerEventChannel()
        eventChannel.emit('tpdate', luru);     
        }


      })













    // console.log(luru)
    // // return
    // db.collection('mian').add({
    //   // data 字段表示需新增的 JSON 数据
    //   data: luru
    // })
    //   .then(res => {
    //     if (res.errMsg === "collection.add:ok") {
    //       wx.navigateBack({
    //         delta: 1
    //       })
    //       wx.showToast({
    //         title: '添加成功',
    //       })
    //       luru.record = [{ zt: '运输中', time: dayjs(Date()).format("YYYY-MM-DD HH:mm:ss"), address: '仓库已发出，此卷料可生产' + luru.single.zongshu + '件，操作人：' + i.globalData.yh_name }]
    //       // luru.time = dayjs(Date()).format("YYYY-MM-DD HH:mm:ss")
    //       luru._id = res._id
    //       const eventChannel = this.getOpenerEventChannel()
    //       eventChannel.emit('tpdate', luru);
    //     } else {
    //       wx.showToast({
    //         title: '添加失败',
    //       })
    //     }

    //     // console.log(res)
    //   })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.hideShareMenu()
    // console.log(options)
    var that = this
    const eventChannel = this.getOpenerEventChannel()
    eventChannel.on('accept', function (data) {
      that.setData({
        i: data
      })
    })


    this.ceshi()

    // console.log(this.data.onlyarr,this.data.ljh,this.data.index2)
    // ----------------------------------------------------------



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
    console.log("隐藏")
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {
    console.log("卸载")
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