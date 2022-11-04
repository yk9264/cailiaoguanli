// const { object } = require("assert-plus");
var dayjs = require('../../miniprogram_npm/miniprogram_npm/dayjs/index')
var app = getApp()
const wx2 = require('../../utils/request.js') //添加引用
// const db = wx.cloud.database()

Page({

  /**
   * 页面的初始数据
   */
  data: {
    list: [{
        name: '计划',
        id: 0
      },
      {
        name: '入库',
        id: 1,
      },
      {
        name: '出库',
        id: 2
      },
      {
        name: '材料',
        id: 3
      },
    ],
    slideButtone: [{
        type: 'wdefault',
        text: '置顶',
        extClass: 'test',
        src: '/page/weui/cell/icon_del.svg', // icon的路径
      },
      {
        type: 'warn',
        // type: 'wdefault',
        text: '退料',
        extClass: 'test',
        src: '/page/weui/cell/icon_del.svg', // icon的路径
      }
    ],
    
    titlearr:[{ljh:"18D",num:"5000",ins:false},{ljh:"19D",num:"5000",ins:false},{ljh:"20D",num:"5000",ins:false}],
    xiala: false,
    xiala1: false,
    inx: 1,
    text_pand:'',
    parts_plan: [],
    shuliang: 0,
    liaojia_erweima: '',
    checked: false,
    checkeds:false,
    plan_bool:["计划编辑",false],
    onlyarr: [[], [{dsg:"零件号"}]],
    index2: [0, 0]
  },
  plan_remarks:function (e) {   //计划备注
    
  },
  plan_insert:function (e) { //计划插入
    console.log(e)
    var i = e.target.dataset.inx
    var titlearr = this.data.titlearr
    console.log(i,titlearr)
    // return
   for (let index = 0; index < titlearr.length; index++) {
     const element = titlearr[index];
     if (index === i) {
       element.ins = true
     }else{
      element.ins = false
     }
   }
    this.inx = i
    this.setData({
      titlearr
    })
  },
  plan_delete: async function (e) {
    console.log(e)
    if(e.target.dataset.inx===undefined){
      let ree = await wx.showModal({
        // title: '提示',
        content: '是否一键删除?',
        cancelText: '否',
        confirmText: '是',
        // editable:true,
        // placeholderText:'请输入'
      })
      console.log(ree)
      if (ree.confirm) {
        console.log('用户点击确定')
        this.setData({
          titlearr:[]
        })
        return
      } else if (ree.cancel) {
        console.log('用户点击取消')
        return
      }


    }
    var i = e.target.dataset.inx
    var titlearr = this.data.titlearr
    console.log(i,titlearr)
    // return
    titlearr.splice(i,1)
    this.setData({
      titlearr
    })
  },
  plan_select:function (e) {
    var titlearr = this.data.titlearr
    titlearr.forEach(element => {
      element.ins = false
    });
    if (e === undefined) {
        this.setData({
        "plan_bool[1]": false,
        "plan_bool[0]":"计划编辑",
        titlearr
      }) 
    }else{
        this.setData({
        "plan_bool[1]":this.data.plan_bool[1]? false:true,
        "plan_bool[0]":this.data.plan_bool[1]? "计划编辑":"退出编辑",
         titlearr
      })     
    }

  },
  plan_input:function (params) {},
  lvli:function (e) {
    wx.navigateTo({
      url: '/pages/record/record',

    })
  },
  plan_pull : async function (params) {
    var res = await wx2.requestSync(
      app.globalData.url+"getNote",
      null, null, 'POST')
      // .then(res => {
      //   console.log(res.data)
      //   this.setData({
      //     titlearr:this.zhuanhuanfn(res.data),
      //     xiala1:false
      //   })
      //   })
      // console.log(res)
      // if (res.errMsg =='request:ok') {
      //   this.setData({
      //     xiala1:true
      //   })
      // }
      if (res.data.length===0){
        var x = []
      }else{
           var x = this.zhuanhuanfn(res.data)    
      }

       console.log("啊120",x)
        return x
  },
  plan_obtain: async function (e) {
    this.setData({
      titlearr:await this.plan_pull(),
      xiala1:false
    })
  },
  plan_add:function (e) {
    var titlearr = this.data.titlearr
    if (this.data.onlyarr[1][0].dsg==="零件号"||this.data.text_pand === "") {
      wx.showToast({
        icon: 'error',
        title: '请填写完整信息'
      })
      // console.log("没选择",this.data.onlyarr[1][0].dsg)
      return
    }
    titlearr.splice(this.inx+1,0,{
      ljh:this.data.onlyarr[1][this.data.index2[1]].dsg,
      num:this.data.text_pand
    })
    titlearr.forEach(element => {
      element.ins = false
    });
    this.setData({
titlearr,
text_pand:''
    })
  },
  plan_save: async function (e) {
    // JSON.parse     文本转JSON对象
    // JSON.stringify()
  //   var shiyan =   [{
  //     "partId": "18D 809 605",
  //     "text1": "测试测试",
  //     // "text2": "1",
  //     // "text3": "1",
  //     "time": null,
  //     "sort": 200
  // }] 
  var data = await this.plan_pull()
  try {
    this.data.titlearr.forEach(element => {
    if(element.ins){
    throw Error('请点击添加再保存！')        
    }
  });  
  } catch (error) {
    console.log(error)
          wx.showToast({
          icon:'none',
          title: '请点击添加再保存！'
        })  
        return
  }


  var y = false
if (data.length===this.data.titlearr.length&&data.length!==0 ) {  
for (let i = 0; i < this.data.titlearr.length; i++) {
  // data[i];
  console.log(data.length,this.data.titlearr.length)
      if (data[i].ljh!==this.data.titlearr[i].ljh||data[i].num!==this.data.titlearr[i].num) {
    // if (data[i].ljh!==this.data.titlearr[i].ljh||data[i].num!==this.data.titlearr[i].num) {
      // console.log("对比",data[i].ljh!==this.data.titlearr[i].ljh,data[i].num!==this.data.titlearr[i].num,data.length!==this.data.titlearr.length )
      // console.log("值",data[i].ljh,this.data.titlearr[i].ljh,data[i].num,this.data.titlearr[i].num,data.length,this.data.titlearr.length)
      console.log("1")
    y = true
    break
  }
  }
}else{
  if (this.data.titlearr.length!==0) {
        y = true  
  }else if (this.data.titlearr.length === 0 && data.length !==0){
    console.log("2")
    y = true
  }

}
if (!y) {
  console.log("没改保存啥呀?")
  wx.showToast({
    icon:'none',
    title: '啥也没改，无需保存！'
  })  
  return
}
  // for (let i = 0; i < this.data.titlearr.length; i++) {
  //   const ele = this.data.titlearr[i];
  //   if (ele.ins) {
  //     wx.showToast({
  //       icon:'none',
  //       title: '请点击添加再保存!'
  //     })
  //     return
  //     break
  //   }
  // }
  if(this.data.titlearr.length === 0){
    var dat = []
  }else{
      var dat = this.zhuanhuanfn(this.data.titlearr)     
    }

     console.log(data)
  // var shiyan = 
     wx2.requestSync(
      app.globalData.url+"addNote",
      dat, null, 'POST').then(res => {
        if (res.data === 1) {
          wx.showToast({
            icon:'none',
            title: '计划保存成功!'
          })
          this.plan_select()
        }
        console.log(res)
        })
    // wx2.requestSync(
    //   app.globalData.url+"getNote",
    //   null, null, 'POST').then(res => {
    //     console.log(res)
    //     })
  },
  zhuanhuanfn:function (a) {
    var titlearr = []
    console.log(a)
       if (a[0].hasOwnProperty('id')) {
    for (let i = 0; i < a.length; i++) {
      const arr = a[i];
      titlearr.push({
        ljh:arr.partId,
        num:arr.text1,
        ins:false
      })
    }        
    return titlearr
      }else{
        for (let i = 0; i < a.length; i++) {
          const arr = a[i];
          titlearr.push({
            partId:arr.ljh,
            text1:arr.num,
            sort:i,
          })
        }   
      return titlearr
      }   
  },
  shiyan:function (e) {
    // // wx.navigateTo({
    // //   url: '../user/user',
    // // })
    // var code = []
    // // var arr
    // for (let i = 0; i < app.globalData.ljh.length; i++) {
    //   const ele = app.globalData.ljh[i];
    //   if (code.indexOf(ele.modelCode)==-1) {
    //     code.push(ele.modelCode)
    //   }
    // }
    wx.login({
      success (res) {
        // if (res.code) {
        //   //发起网络请求
        //   wx.request({
        //     // url: 'http://172.28.136.13:8080/getUser',
        //     url: 'http://172.28.136.13:8080/addUser',
        //     // ?value=800508&code='+res.code,
        //     data: {
        //       code: res.code,
        //       name:"王ba",
        //       banci:"h",
        //       gongduan:"7-u9",
        //       workNumber:"777778"
        //     },
        //     success(res){
        //       console.log(res)
        //     }
        //   })
        // } else {
        //   console.log('登录失败！' + res.errMsg)
        // }
    console.log(res.code)        
      }
    })

  },
  change:function (e) {
    console.log(e,"change",app.globalData.ljh)
    this.setData({
      index2:e.detail.value
    })
  },
  bindcolumnchange:function (e) {
    console.log(e,"bind")
    if (!e.detail.column) {
       var inx = e.detail.value 
    }else{
      return
    }
  
    var onlyarr = this.data.onlyarr
    onlyarr[1] = []
    console.log(this.data.onlyarr[0][inx].dsg)
    app.globalData.ljh.forEach(ele => {
      if (this.data.onlyarr[0][inx].dsg === ele.modelCode) {
        onlyarr[1].push({dsg:ele.partId})
        // arrs.push({dsg:ele.partId})
      }
    });
    console.log()
    this.setData({
      // "onlyarr[1]":arrs
      onlyarr
    })
  },
  shifoutuiliao:function (e) {
    console.log(e.detail.value)
    this.setData({
      checkeds:e.detail.value
    })
  },
  xuanzeqichushihua:function(e){
    var code = []
    var arr = []
    var onlyarr = this.data.onlyarr
    onlyarr[1] = []
    for (let i = 0; i < app.globalData.ljh.length; i++) {
      const ele = app.globalData.ljh[i];
      if (code.indexOf(ele.modelCode)==-1) {
        code.push(ele.modelCode)
      }
    }
    code.forEach(ele => {
      arr.push({dsg:ele})
    });
    onlyarr[0] = arr
    // console.log(this.data.onlyarr[0][inx].dsg)
    app.globalData.ljh.forEach(ele => {
      if (code[this.data.index2[0]] === ele.modelCode) {
        onlyarr[1].push({dsg:ele.partId})
        // arrs.push({dsg:ele.partId})
      }
    });
    this.setData({
      // "onlyarr[0]":arr
      onlyarr
    })
    console.log(code,arr)
  },
  asd: function (e) {
    this.setData({
      inx: e.currentTarget.dataset.id,
    });

    console.log(e.currentTarget.dataset.id);
  },
  sousuo: function () {
    wx.navigateTo({
      url: '/pages/demo1/demo1',

    })

  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    wx.hideShareMenu()
    var ar = getApp()
    var parts_plan = []
    var dds
    for (let i = 0; i < 20; i++) {
      if (i % 2 == 1) {
        parts_plan = parts_plan.concat({
          name: '5TA 823 155B',
          plan_number: 3000,
          weight: 11.841,
          date: '二日',
          sdate: '三日'
        })
      } else {
        parts_plan = parts_plan.concat({
          name: '18D 823 105B',
          plan_number: 5000,
          weight: 11.841,
          date: '一日',
          sdate: '一中'
        })
      }
      this.setData({
        parts_plan
      })
    }

    this.setData({
      search: this.search.bind(this)
    })
    console.log(this.data.search)
    // if(ar.globalData.ljh === undefined){
    //   return
    //       }
    // console.log(ar.globalData.ljh)
    // ar.globalData.ljh.forEach(ele => {

    //   if(ele["partId"] === ar.globalData.openjuanliao[0].name){
    //     console.log(ele["maxStack"])
    //     dds = ele["maxStack"]
    //     return
    //   }
    // });
    // this.setData({
    //   ljh:ar.globalData.openjuanliao,
    //   dds
    // })
    console.log(ar.globalData.ljh)
    // this.setData({
    //   titlearr:await this.plan_pull()
    // })
    
    this.plan_obtain()
     this.huoqulp()  
//  console.log("336", await this.plan_pull())

 
  },
  // resets: function () {
  //   //   this.setData({
  //   //     shuliang:0
  //   //  })
  //   const db = wx.cloud.database()
  //   const _ = db.command
  //   var that = this
  //   app.huoqulp("sheet", {state:"料片"}).then(res => {
  //     console.log(res)
  //     that.setData({
  //       liaopian:res
  //     })
  //   })

  // },

  zuidadds: function () {

    console.log(app.globalData.ljh)
    this.setData({
      shuliang: this.data.dds["maxStack"]
    })
  },
  huoqulp: async function () {
    var dds;
    // app.huoquqd()
    var that = this
    // app.huoqulp("sheet", {
    //   state: "料片"
    // }).then(res => {
    //   console.log(res)
    //   res.forEach(ele => {
    //     ele.time = dayjs(ele.time).format("YYYY-MM-DD HH:mm:ss")
    //     ele.record.forEach(ela => {
    //       ela.time = dayjs(ela.time).format("YYYY-MM-DD HH:mm:ss")
    //     });
    //   });
    //   that.setData({
    //     liaopian: res,
    //     xiala: false
    //   })
    // })

    var dada = await app.chaojifenlei("order/getProducing","=","生产中") 

    console.log(dada.res, dada.res.length)
    if (dada.res.length == 0) {
      return this.setData({
        ljh: []
      })
    }
    app.globalData.ljh.forEach(ele => {
      if (ele["partId"] === dada.res[0].name) {
        console.log(ele["maxStack"])
        dds = ele
        return
      }
    });

    this.setData({
      ljh: dada.res,
      xiala:false,
      dds
    })
    console.log(this.data.dds)
  },
  liaojiasaoma: function () {
    var that = this

    wx.scanCode({
      onlyFromCamera: true,
      success(res) {
        try {
          var data = JSON.parse(res.result)
          console.log(data.number)
          if (data.number === undefined) {
            throw ("没有找到number对象")
          }
          that.setData({
            liaojia_erweima: data.number
          })
          wx.showToast({
            icon: 'success',
            title: '扫码成功'
          })

          //   let txt =res.result.replace(/[^A-Za-z0-9]/ig,"")
          //  that.gjh(txt)
          // that.setData({
          //   liaojiaerweima: JSON.parse(res.result)
          // })
          console.log(data)
        } catch (a) {
          console.log(a)
          wx.showToast({
            icon: 'error',
            title: '扫码失败'
          })
        }
        console.log(res.result)
        // console.log(data)
      }
    })
  },
  yanzhen: function (e) {
    console.log(e)
    var shuliang = Number(e.detail.value)
    this.setData({
      shuliang
    })
  },
  jisuantijiao: async function (e) {
    var that = this
    var data = e.detail.value
    console.log(e, data.partId, data.zuoyou, this.data.dds["isPair"])
    if (this.data.dds["isPair"]) {
      var k = app.zuoyouchaifen(data.partId, data.zuoyou)
    } else {
      var k = this.data.dds["partId"]
    }
    console.log(k)
    // const db = wx.cloud.database()
    // const _ = db.command
    console.log(e.detail.value, k)
    for (const key in data) {
      if (data.hasOwnProperty.call(data, key)) {
        const element = data[key];
        if (element == "" || data.quantity == 0) {
          console.log(key, element)
          wx.showToast({
            icon: 'error',
            title: '请填写完整信息'
          })
          return
        }
      }
    }
    wx.showLoading({
      title: '提交中',
    })
    if (e.detail.value === "") { //?????????
    }
    var dada = await app.chaojifenlei("getMian","=",data.coilId,"gjh")
    console.log(data,dada)
    if (dada.res.length===1&&dada.res[0].single.shengyu === this.data.ljh[0].single.shengyu){//本地数据与服务器数据做对比,防止数据不是最新的.
    }else{
      wx.hideLoading()
      wx.showToast({
        icon: 'error',
        title: '请刷新再提交!'
      })     
    return      
    }

    var liaopian = new Object
    liaopian = Object.assign({}, data)
    if (this.data.shuliang - (liaopian.zscjs - liaopian.ljscjs) > liaopian.zscjs*0.036) {
      wx.hideLoading()
      wx.showToast({
        icon: 'error',
        title: '总数超出'
      })
      return
    }
    liaopian.zscjs = undefined
    liaopian.ljscjs = undefined
    liaopian.partIdT = k
    // liaopian.time = db.serverDate()
    liaopian.sheetSpecification = this.data.dds["sheetSpecification"]
    liaopian.materialId = this.data.dds["materialId"];
    // liaopian.guige = "0.00x落料片" 
    liaopian.quantity = Number(liaopian.quantity)
    liaopian.team = app.globalData.yh_bc
    liaopian.user = app.globalData.yh_name
    liaopian.type = "侧围架"
    liaopian.sheetRecords = new Array
    liaopian.state = "料片"
    // liaopian.sheetRecords[0] = { time: db.serverDate(), caozuoren: app.yh_name, neirong: "生产了" + data.scjs + "件" }
    // liaopian.sheetRecords[0] = { record: "生产了" + data.quantity + "件" }
    liaopian.sheetRecords[0] = {
      quantity: data.quantity
    }
    console.log(liaopian)
    delete liaopian['zuoyou']
    console.log(liaopian)
    await wx2.requestSync(
      app.globalData.url+"addSheet",
      liaopian, null, 'POST').then(res => {
      console.log(res)
      if (res.data[1] === 1) { //代表此卷料已经生产完成
        tijiaopanduan(liaopian.coilId)
      } else if (res.data[1] === 0) {
        wx.request({
          url: app.globalData.url+"order/getProducing",
          data: {},
          method: "GET",
          // method:_method,
          success: function (res) {
            // data.openjuanliao = res.data
            // that.globalData.openjuanliao = data.openjuanliao  
            console.log(res)
            if (!res.data.length) {
              var sas = []
              that.setData({
                ljh: sas
              })
              wx.hideLoading()
              wx.showToast({
                icon: 'success',
                title: '暂无生产卷'
              })
            } else {
              wx.hideLoading()
              wx.showToast({
                icon: 'success',
                title: '提交成功'
              })
              that.setData({
                ljh: res.data
              })
            }
  
            //  console.log(that.globalData.openjuanliao)
          }
        })
      }


      this.setData({
        checked: false,
        shuliang: 0,
        liaojia_erweima: ''
      })

    })

    return
   async function  tijiaopanduan(a) {
    wx.hideLoading()
    console.log(a)
      let ree = await wx.showModal({
        content: '是否全部完成?',
        cancelText: '否',
        confirmText: '是',
      })
      console.log(ree)
      if (ree.confirm) {
        console.log('用户点击确定')
        await wx2.requestSync(
          app.globalData.url+"addSheetFinish",
          {gjh:a}, null, 'POST').then(res => {
console.log("713行",res)
          })

      } else if (ree.cancel) {
        console.log('用户点击取消')
        wx.request({
          url: app.globalData.url+"order/getProducing",
          data: {},
          method: "GET",
          // method:_method,
          success: function (res) {
            // data.openjuanliao = res.data
            // that.globalData.openjuanliao = data.openjuanliao  
            console.log(res)
            if (!res.data.length) {
              var sas = []
              that.setData({
                ljh: sas
              })
              wx.hideLoading()
              wx.showToast({
                icon: 'success',
                title: '暂无生产卷'
              })
            } else {
              wx.hideLoading()
              wx.showToast({
                icon: 'success',
                title: '提交成功'
              })
              that.setData({
                ljh: res.data
              })
            }
          }
        })


        return
      }
      wx2.requestSync( //NO.4
        app.globalData.url+"updateMian", {
          _id: that.data.ljh[0]._id,
          kuwei: "",
          gjh: that.data.ljh[0].gjh,
          record: [{
            zt: '已完成',
            time: '',
            address: '生产完成，操作人：' + app.globalData.yh_name
          }],
          state: '已完成'
        }, null, 'POST').then(res => { //任务成功执行的操作
        console.log(res) //刷新待生产卷料
        wx.request({
          url: app.globalData.url+"order/getProducing",
          data: {},
          method: "GET",
          // method:_method,
          success: function (res) {
            // data.openjuanliao = res.data
            // that.globalData.openjuanliao = data.openjuanliao  
            console.log(res)
            if (!res.data.length) {
              var sas = []
              that.setData({
                ljh: sas
              })
            } else {
              that.setData({
                ljh: res.data
              })
            }
            //  console.log(that.globalData.openjuanliao)
          }
        })

      })
      wx.request({
        url: app.globalData.url+"order/getProducing",
        data: {},
        method: "GET",
        // method:_method,
        success: function (res) {
          // data.openjuanliao = res.data
          // that.globalData.openjuanliao = data.openjuanliao  
          console.log(res)
          if (!res.data.length) {
            var sas = []
            that.setData({
              ljh: sas
            })
            wx.hideLoading()
            wx.showToast({
              icon: 'success',
              title: '暂无生产卷'
            })
          } else {
            wx.hideLoading()
            wx.showToast({
              icon: 'success',
              title: '提交成功'
            })
            that.setData({
              ljh: res.data
            })
          }

          //  console.log(that.globalData.openjuanliao)
        }
      })
    }
    db.collection('sheet').add({
        // data 字段表示需新增的 JSON 数据
        data: liaopian
      })
      .then(res => {
        if (res.errMsg === "collection.add:ok") {
          var pfsc = []
          var setdate = new Object
          var shuzi = data.zscjs - data.ljscjs - liaopian.scjs
          var shuzi1 = Number(data.ljscjs) + Number(liaopian.scjs)
          // pfsc[0].single
          console.log(shuzi, shuzi1, data.ljscjs, liaopian.scjs)
          if (Number(data.ljscjs) + Number(data.scjs) >= Number(data.zscjs)) {

            setdate = {
              // ['pfsc.' + [0] + '.single.shengyu']: _.inc(-liaopian.scjs),
              ['pfsc.' + [0] + '.single.shengyu']: 0,
              ['pfsc.' + [0] + '.record']: _.push({
                zt: '已生产料片',
                time: this.timefun(true),
                address: 'huanhang本次生产料片' + liaopian.scjs + '件，整卷已全部生产完成，累计生产了' + shuzi1 + '件，总盈亏' + -shuzi + '件。操作人：' + app.globalData.yh_name
              }),
              ['pfsc.' + [0] + '.single.yingkui']: shuzi,
              ['pfsc.' + [0] + '.state']: "已完成",
            }
          } else if (Number(data.ljscjs) + Number(data.scjs) < Number(data.zscjs)) {
            setdate = {
              ['pfsc.' + [0] + '.single.shengyu']: _.inc(-liaopian.scjs),
              // ['pfsc.' + [0] + '.single.shengyu']:0,
              ['pfsc.' + [0] + '.record']: _.push({
                zt: '已生产料片',
                time: this.timefun(true),
                address: 'huanhang本次生产料片' + liaopian.scjs + '件，剩余卷料可生产料片' + shuzi + '件，操作人：' + app.globalData.yh_name
              }),
              ['pfsc.' + [0] + '.single.yingkui']: shuzi
            }


            // if(Number(data.zscjs) - Number(data.ljscjs) + Number(data.scjs) < 51){
            //    wx.showModal({
            //     title: '提示',
            //     content: '此卷已生产完成请点击确定',
            //     success(res) {
            //       if (res.confirm) {
            //         console.log('用户点击确定')
            //          setdate = {
            //           // ['pfsc.' + [0] + '.single.shengyu']: _.inc(-liaopian.scjs),
            //           ['pfsc.' + [0] + '.single.shengyu']:0,
            //           ['pfsc.' + [0] + '.record']: _.push({ zt: '已生产料片', time: this.timefun(true), address: 'huanhang本次生产料片' + liaopian.scjs + '件，整卷已全部生产完成，累计生产了'+ shuzi1 +'件，总盈亏'+ -shuzi +'件。操作人：' + app.globalData.yh_name }),
            //           ['pfsc.' + [0] + '.single.yingkui']:shuzi,
            //           ['pfsc.' + [0] + '.state']:"已完成",
            //         }

            //       } else if (res.cancel) {
            //         console.log('用户点击取消')
            //          setdate = {
            //           ['pfsc.' + [0] + '.single.shengyu']: _.inc(-liaopian.scjs),
            //           // ['pfsc.' + [0] + '.single.shengyu']:0,
            //           ['pfsc.' + [0] + '.record']: _.push({ zt: '已生产料片', time: this.timefun(true), address: 'huanhang本次生产料片' + liaopian.scjs + '件，剩余卷料可生产料片' + shuzi + '件，操作人：' + app.globalData.yh_name }),
            //           ['pfsc.' + [0] + '.single.yingkui']:shuzi
            //         }

            //       }
            //     }
            //   })
            // }else{
            //  setdate = {
            //   ['pfsc.' + [0] + '.single.shengyu']: _.inc(-liaopian.scjs),
            //   // ['pfsc.' + [0] + '.single.shengyu']:0,
            //   ['pfsc.' + [0] + '.record']: _.push({ zt: '已生产料片', time: this.timefun(true), address: 'huanhang本次生产料片' + liaopian.scjs + '件，剩余卷料可生产料片' + shuzi + '件，操作人：' + app.globalData.yh_name }),
            //   ['pfsc.' + [0] + '.single.yingkui']:shuzi
            // }

            // }


          }
          wx.showLoading({
            title: '添加中...',
          })
          db.collection('mian').where({
              _id: "notdelete"
            })
            .update({
              data: setdate,
              success: function (res) {
                if (setdate['pfsc.' + [0] + '.state'] === '已完成') {
                  db.collection('mian').where({
                    _id: "notdelete"
                  }).get().then(res => {
                    let lsdata = res.data[0].pfsc[0]
                    db.collection('mian').add({
                      data: res.data[0].pfsc[0],
                      success: function (res) {
                        db.collection('mian').where({
                            _id: _.eq("notdelete")
                          })
                          .update({
                            data: {
                              pfsc: _.pull({
                                _id: lsdata._id
                              })
                            },
                            success: function (res) {
                              console.log(res, "删除完成")
                              wx.hideLoading()
                              wx.showToast({
                                title: '添加成功',
                              })
                              // that.huoqulp()
                              return
                            }
                          })
                      }
                    })
                    console.log(res.data[0].pfsc[0])

                  })
                }
                wx.hideLoading()
                wx.showToast({
                  title: '添加成功',
                })
                console.log(setdate['pfsc.' + [0] + '.state'])
                // console.log(res,setdate.pfsc[0].state)
              }
            })
          // luru.record = [{ zt: '运输中', time: dayjs(Date()).format("YYYY-MM-DD HH:mm:ss"), address: '仓库已发出，此卷料可生产'+ luru.single.zongshu +'件，操作人：'+i.globalData.yh_name }]   
          // luru.time = dayjs(Date()).format("YYYY-MM-DD HH:mm:ss")
          // luru._id = res._id         
          // const eventChannel = this.getOpenerEventChannel()
          // eventChannel.emit('tpdate', luru);
        } else {
          wx.showToast({
            title: '添加失败',
          })
        }
        // console.log(res)
      }).then()
    this.huoqulp()
  },

  click: function (e) {
    console.log(e.currentTarget.dataset.id)
    var id = e.currentTarget.dataset.id
    var parts_plan = this.data.parts_plan
    var sum = parts_plan[id].plan_number * parts_plan[id].weight
    wx.reLaunch({
      url: '/pages/ceshi/ceshi?inx=1&name=' + parts_plan[id].name + '&plan=' + sum
    })
  },

  resets: function (e) {
    console.log(e)
    console.log(this.data)
    this.setData({
      checked: false,
      liaojia_erweima:'',
      shuliang:''

    })
  },
  liaopianlvli: function (e) {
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
          url: '/pages/liaopianlvli/liaopianlvli',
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
            },
            someEvent: function (data) {
              // console.log(data)
            }
          },
          success: function (res) {
            // 通过eventChannel向被打开页面传送数据
            res.eventChannel.emit('acceptDataFromOpenerPage', {
              data: that.data[variable][k],
              juan: variable
            })
          }
        })
      }
    }
  },
  snv:function (e) {
   
   this._values = e.detail.value
    console.log(e,"snv",this._values)
  },
  stv :function(e) {
    console.log(e,"stv") 
  },
  liaojiachaxun:function (e) {
    var that = this
    console.log(e,"查询",this._values)
    var nmb = this._values
    if(!nmb){
      wx.showToast({
        icon: 'success',
        title: '请输入料架号'
      }) 
      return  
     }
    // return
    wx2.requestSync(
      app.globalData.url+"getSheetByShelf", {
        // table:"mian",
        shelfId: nmb
      }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
      console.log(res.data)
      var sheet = res.data[0]  
       if(res.data.length===0||sheet.shelfId!==nmb){
        wx.showToast({
          icon: 'success',
          title: '料架为空'
        }) 
        return  
       }
       let y = false
       let k = ''
       try {
       for (let i = 0; i < sheet.sheetRecords.length; i++) {
         const ele = sheet.sheetRecords[i].defect;
         console.log(ele.indexOf('易'))
         if (ele.indexOf('易')+1) {
           y = true
           k = ele
           break
         }
       }         
       } catch (error) {
         console.log(error)
       }

       if(y){
       sheet.defect = k         
       }else{
        sheet.defect = '性能正常'            
       }

      wx.showToast({
        icon: 'success',
        title: '查询成功'
      })

       that.setData({
        sheet
      })       
    })
  },
  liaopiansaoma: function () {
    var that = this
    wx.scanCode({
      onlyFromCamera: true,
      success(res) {
        try {
          var data = JSON.parse(res.result)
          console.log(data.number)
          if (data.number === undefined) {
            throw ("没有找到number对象")
          }
         wx2.requestSync(
          app.globalData.url+"getSheetByShelf", {
              // table:"mian",
              shelfId: data.number
            }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
            console.log(res)
             var sheet = res.data[0]
            wx.showToast({
              icon: 'success',
              title: '扫码成功'
            })
            that.setData({
              sheet
            })
          })
        } catch (a) {
          console.log(a)
          wx.showToast({
            icon: 'error',
            title: '扫码失败'
          })
        }
      }
    })



  },
  chukutijiao:function (a) {
     console.log(a)  
   var liaopianchuku = a.detail.value
    for (const key in liaopianchuku) {
      if (Object.hasOwnProperty.call(liaopianchuku, key)) {
        const element = liaopianchuku[key];
        if (element == "" || liaopianchuku.quantity == 0) {
          console.log(key, element)
          wx.showToast({
            icon: 'error',
            title: '请填写完整信息'
          })
          return
        }
      }
    }
if (this.data.sheet.quantity- Math.abs(liaopianchuku.quantity) <= 0){
  wx.showToast({
    icon: 'error',
    title: '退料数有误'
  })
  return
}
if(this.data.checkeds){
 var shengchanshuliang = liaopianchuku.quantity
}else{
  var shengchanshuliang = this.data.sheet.quantity
}
console.log(shengchanshuliang)
// return
   wx2.requestSync(
    app.globalData.url+"stockOutSheet", {
      shelfId: liaopianchuku.shelfId,
      quantity:shengchanshuliang
    }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
    console.log(res)
    if(res.data){
      wx.showToast({
        icon: 'success',
        title: '出库成功'
      })
    }else{
      wx.showToast({
        icon: 'error',
        title: '出库失败'
      })
    }

  })
  },
  search: function (value) { // 搜索框
    var ara = new Array
    ara.push(value)
    console.log(ara)
    return new Promise((resolve, reject) => (
      wx2.requestSync(
        // app.globalData.url+"getSheetByShelf", {
          app.globalData.url+"getQualified", {
          // table:"mian",
          gjh: value
        }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
        console.log(res)
        for (let inx = 0; inx < res.data.length; inx++) {
          const element = res.data[inx];
          element.text = "钢卷号:" + element.gjh
          element.value = inx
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
      url: '../cailiao/cailiao?id='+e.detail.item.gjh,
      // success:function(res){
      //   res.eventChannel.emit('acceptDataFromOpenerPage',e.detail.item)
      // }
      })
    console.log('select result', e.detail)
  },
  clear:function(e){
    this.setData({
      value: '',
    });
  },
  tiaoa:function (params) {
    // wx.navigateTo({
    //   url: '../liaopian/beizhu/beizhu',
    //   success:function(res){
    //     // res.eventChannel.emit('acceptDataFromOpenerPage',e.detail.item)
    //   }
    //   })

      wx2.requestSync(
        // app.globalData.url+"getSheetByShelf", {
          app.globalData.url+"getQualified", {
          // table:"mian",
          gjh:'12556890302'
        }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数
        console.log(res)
        for (let inx = 0; inx < res.data.length; inx++) {
          const element = res.data[inx];
          element.text = "零件号:" + element.partIdT + " 料架号:" + element.shelfId
          element.value = inx
          // console.log(inx)
          // resolve(res.data)
        }
      }).catch(err => {
console.log("错误")
        // reject(err)
      })
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    let gd = wx.getSystemInfoSync().windowHeight;
    let kd = wx.getSystemInfoSync().windowWidth;
    let wid = 750/kd
    console.log("高度",gd,"宽度",kd)
    this.setData({
      wid,
      gd,
      // 'h[0]': gd - 153*wid,
      // 'h[1]': gd - 724*wid,
      // 'h[2]': (gd - 196*wid)/2,
      // 'h[0]': gd - 168 * wid,
      'h[0]': gd *0.81*wid,
      'h[1]': gd *0.79*wid,
      // 'h[1]': gd - 250 * wid
    });
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    this.huoqulp()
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

  },
  timefun: function (a) { //判断时间是否传入云数据库,如果传入云数据库那么就是db.serverDate,不是云数据库就是Date()

    if (a === true) {
      return db.serverDate()
    } else if (a === false) {
      return Date()
    }
  },
})