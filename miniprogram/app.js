//app.js
var dayjs = require('miniprogram_npm/miniprogram_npm/dayjs/index')
var app = getApp()
const wx2 = require('./utils/request.js') //添加引用
App({
  // miniprogram\miniprogram_npm\miniprogram_npm\dayjs
  onLaunch:function () {
  //  await wx2.requestSync( //NO.2
  //      "https://lotus.csvw.com/csit/pfsc-juanliao-prod/getMian",
  //     null, null, 'GET').then(res => {
  //       console.log(res)
      // })      
      // wx.request({
      //   url: "https://lotus.csvw.com/csit/pfsc-juanliao-prod/getMian",
      //   data:null,
      //   // method:_method,
      //   // method:_method,
      //   success:function(res){
      //     console.log(res)
      //     }
      //     })




    // if (!wx.cloud) {
    //   console.error('请使用 2.2.3 或以上的基础库以使用云能力')
    // } else {
    //   wx.cloud.init({
    //     // env 参数说明：
    //     //   env 参数决定接下来小程序发起的云开发调用（wx.cloud.xxx）会默认请求到哪个云环境的资源
    //     //   此处请填入环境 ID, 环境 ID 可打开云控制台查看
    //     //   如不填则使用默认环境（第一个创建的环境）
    //     // env: 'cloud1-1goryodoc213f021',
    //     traceUser: true,
    //   })
    // }


    // this.huoquqd()

    this.lnitialize()
        // this.shiyixia()
  },

  globalData: {
    // url: "https://lotus.csvw.com/csit/pfsc-juanliao-prod/",//外网公司正式链接
    // url: "https://lotus.csvw.com/csit/pfsc-juanliao-test/",//外网公司测试链接
    // url: "http://10.122.187.143:8989/pfsc-juanliao-test/",//内网公司测试链接
    // url: "https://yangke.work/",//外网自己的腾讯云服务器链接
    // url: "https://172.28.136.13:443/",//本地链接
     url: "http://172.28.136.13:8080/",//主链接 本地链接 
    //  backurl:"https://yangke.work/",//备用链接 外网自己的腾讯云服务器链接
    // backurl:"https://lotus.csvw.com/csit/pfsc-juanliao-prod/",//备用测试链接
    ljh: [],//零件清单
    juanliao: [],//场地上的卷料
    openjuanliao: [],//正在生产的卷料
    yh_id: '',
    yh_name: '',
    yh_gh: '',
    yh_qx: '',
    yh_bc: ''
  },
  
  show: function (x, y) { //滑动事件收回

    for (let i = 0; i < x.length; i++) {
      if (y === i) {
        x[i].arr = true
      } else {
        x[i].arr = false
      }
      // console.log(e)
    }
    return x
  },
  fun: async function (params) {
    // let i = getApp();
    //获取材料清单
    var af = await wx.cloud.callFunction({
      name: 'echo',
      data: {
        a: 'Palist'
      },

      // complete: console.log
    })
    return af
    console.log(af)
    //   .then(res=>{
    //     // app.globalData.ljh=res.result.data
    //     console.log(res.result.data)
    // return res
    //   })
    //   }).then(res =>{
    //   app.globalData.ljh=res.result.data
    //   console.log(app.globalData.ljh)
    // }
  },
  fuu: function (a) {         //测试函数
    var ppap = Promise(function (resolve, reject) {
      setTimeout(function () {
        console.log("okk")
      }, 1000)
    })
  },
  lnitialize: async function () {  //获取材料清单
    var that = this
    wx2.requestSync( //NO.2
      this.globalData.url + "getPart",
      {
        key: "id",
        value: "1",
        op: "!="
      }, null, 'GET').then(res => {
        this.globalData.ljh = res.data
        this.shiyixia(res.data)
        console.log(this.globalData.ljh)
      })
    // this.globalData.ljh = date.result.data
    // .then(res =>{
    // app.globalData.ljh=res.result.data
    // console.log(app.globalData.ljh)
    // })
  },
  xuanzeqi:function (e) {
    // onlyarr: [[], []],
    // index2: [0, 0]

  },
  canshu: function (a) {     //测试函数
    console.log(a)
  },
  erweima: function (txt) {//处理二维码
    // let gjh
    // let gg
    // let clph
    let str = txt
    // let _id = str
    var a = ''
    if (txt.length < 15) {
      a = '条形码'
    } else {
      a = '二维码'
    }
    let juan = new Object
    console.log(txt)
    if (a === '二维码') {
      if (str.indexOf("宝钢") > -1 || str.indexOf("宝山") > -1) {             //宝钢
        console.log("宝钢")
        juan.supplier = "宝钢"
        let index03 = str.indexOf("期");
        let index04 = str.indexOf("标");
        juan.date = str.slice(index03 + 2, index04 - 1);
        let index05 = str.indexOf("准");
        let index06 = str.indexOf("计");
        juan.standard = str.slice(index05 + 2, index06 - 1);
        let index07 = str.indexOf("格");
        let index08 = str.indexOf("净");
        juan.size = str.slice(index07 + 2, index08 - 1);
        let index09 = str.indexOf("毛");
        juan.weight = str.slice(index08 + 7, index09 - 1);
        let index10 = str.indexOf("捆");
        let index11 = str.indexOf("层");
        juan.coilnumber = str.slice(index10 + 4, index11 - 2);
        // console.log(juan)
        juan.size = juan.size.replace(/XC/ig, "")
        juan.size = juan.size.replace(/X/ig, "*")
        juan.size = juan.size.replace(/0/g, "")
        juan.standard = juan.standard.replace(/\s/g, "")
        } else if (str.indexOf("首钢") > -1) {   
        console.log("首钢")
        juan.supplier = "首钢"
        let index03 = str.indexOf("期");
        let index04 = str.indexOf("标");
        juan.date = str.slice(index03 + 2, index04 - 1);
        let index05 = str.indexOf("牌");
        let index06 = str.indexOf("规");
        juan.standard = str.slice(index05 + 3, index06 - 1);
        let index07 = str.indexOf("格");
        let index08 = str.indexOf("净");
        juan.size = str.slice(index07 + 2, index08 - 1);
        let index09 = str.indexOf("毛");
        juan.weight = str.slice(index08 + 3, index09 - 1);
        let index10 = str.indexOf("捆");
        let index11 = str.indexOf("层");
        juan.coilnumber = str.slice(index10 + 4, index11 - 2);
        // console.log(juan)
        juan.weight = juan.weight.replace(/\./ig, "")
        juan.size = juan.size.replace(/XC/ig, "")
        juan.size = juan.size.replace(/X/ig, "*")
        juan.size = juan.size.replace(/0/g, "")
        juan.standard = juan.standard.replace(/\s/g, "")       
        } else if (str.indexOf("POSCO") > -1) {    
          console.log("浦项")                                    //浦项
          let index01 = str.indexOf("POSCO");
          let index02 = str.indexOf("Gwangyang");
          juan.supplier = str.slice(index01, index02 - 1);
          let index03 = str.indexOf("Date");
          let index04 = str.indexOf("Spec");
          juan.date = str.slice(index03 + 7, index04 - 1);
          let index05 = str.indexOf("Method");
          // let index06 = str.indexOf("计");
          juan.standard = str.slice(index04 + 7, index05 - 1);
          let index07 = str.indexOf("Size");
          let index08 = str.indexOf("Net");
          juan.size = str.slice(index07 + 7, index08 - 1);
          let index09 = str.indexOf("Wt");
          let index06 = str.indexOf("Gr");
          juan.weight = str.slice(index09 + 5, index06 - 1);
          let index10 = str.indexOf("No");
          let index11 = str.indexOf("Coat");
          juan.coilnumber = str.slice(index10 + 5, index11 - 1);
          juan.size = juan.size.replace(/XC/ig, "")
          juan.size = juan.size.replace(/X/ig, "*")
          juan.standard = juan.standard.replace(/\s/g, "")
        } else if (str.indexOf("蒂森克虏伯") > -1) { 
          console.log("蒂森")                              //TAGAL
          juan.supplier = "TAGAL"
          let index03 = str.indexOf("期");
          let index04 = str.indexOf("标");
          juan.date = str.slice(index03 + 2, index04 - 1);//date 时间,standard材料牌号,size规格,weight重量,coilnumber钢卷号
          let index05 = str.indexOf("准");
          let index06 = str.indexOf("计");
          let indexzz = str.slice(index05 + 2, index06 - 1);
          juan.standard = str.slice(index05 + 3 + indexzz.indexOf("/"), index06 - 1);
          let index07 = str.indexOf("格");
          let index08 = str.indexOf("净");
          juan.size = str.slice(index07 + 2, index08 - 1);

          let index09 = str.indexOf("毛");
          juan.weight = str.slice(index08 + 5, index09 - 1);

          let index10 = str.indexOf("号");
          let index11 = str.indexOf("层");
          juan.coilnumber = str.slice(index10 + 2, index11 - 2);
          // console.log(juan)
          juan.size = juan.size.replace(/XC/ig, "")
          juan.size = juan.size.replace(/,/ig, "")
          juan.size = juan.size.replace(/X/ig, "*")
          juan.size = juan.size.replace(/0/g, "")
          juan.standard = juan.standard.replace(/\s/g, "")

        } else if (str.indexOf("武钢") > -1) {
          console.log("武钢")
          juan.supplier = "武钢"
          let index03 = str.indexOf("期");
          let index04 = str.indexOf("标");
          juan.date = str.slice(index03 + 2, index04 - 1);
          let index05 = str.indexOf("准");
          let index06 = str.indexOf("计");
          juan.standard = str.slice(index05 + 2, index06 - 1);
          let index07 = str.indexOf("格");  //date 时间,standard材料牌号,size规格,weight重量,coilnumber钢卷号
          let index08 = str.indexOf("净");
          juan.size = str.slice(index07 + 2, index08 - 1);
          let index09 = str.indexOf("毛");
          juan.weight = str.slice(index08 + 6, index09 - 1);
          let index10 = str.indexOf("标签号");
          let index11 = str.indexOf("钢卷号");
          juan.coilnumber = str.slice(index10 + 4, index11 - 1);
          // console.log(juan)
          juan.size = juan.size.replace(/XC/ig, "")
          juan.size = juan.size.replace(/X/ig, "*")
          juan.size = juan.size.replace(/0/g, "")
          juan.standard = juan.standard.replace(/\s/g, "")
        } else {
          juan.supplier = "失败"
          //  return juan
        }
    } else if (a === '条形码') {
      juan.coilnumber = str
    }
    juan.coilnumber = juan.coilnumber.replace(/[^A-Za-z0-9]/ig, "")
    return juan
  },
  tianjia: async function (a, b) { //云函数往a表添加b数据,b数据为josn格式
    const db = wx.cloud.database()
    wx.showLoading({
      title: '提交中...',
    })
    var demo = await db.collection(a).add({
      // data 字段表示需新增的 JSON 数据
      data: b,
      // success: function(res) {
      //   // res 是一个对象，其中有 _id 字段标记刚创建的记录的 id
      //   console.log(res)
      // }
    })
    wx.hideLoading()
    wx.showToast({
      title: '提交成功',
      icon: 'success',
      duration: 2000
    })
    // console.log(demo)
    return demo

  },
  fnNew: function () {  //测试函数
  },
  xiugai: async function (a, b, c) {//云函数,往a表查c并修改为b
    const db = wx.cloud.database()
    const _ = db.command
    wx.showLoading({
      title: '修改中...',
    })
    console.log(a,b,c)
    var demo = await db.collection(a).doc(c).update({
      // data 字段表示需新增的 JSON 数据
      data: b,
      // success: function(res) {
      //   // res 是一个对象，其中有 _id 字段标记刚创建的记录的 id
      //   console.log(res)
      // }
    })
    wx.hideLoading()
    wx.showToast({
      title: '修改成功',
      icon: 'success',
      duration: 2000
    })
    // console.log(demo)
    return demo
  },
  chaojifenlei: async function (api,op,name,key) {//name就是状态 "运输中"或者"生产中",data就是变量名,状态给到对应的变量
    // console.log(e)
    var datad = new Object
    var that = this
    if(key === undefined){
      key = "state"
    }
    try {
     await wx2.requestSync(
      that.globalData.url + api,
      {
        key: key,
        value: name,
        op: op
      }, null, 'GET').then(res => {
        console.log(res)
        res.data.forEach(element => {
          element.record[0].time = dayjs(element.record[0].time).format("YYYY-MM-DD HH:mm:ss")
        });
        // that.setData({
        //   [data]:res.data,
        //   xiala:false
        // })

        datad.res = res.data
        datad.xiala = false
        datad.jiazai = true
      })  
    } catch (error) {
      datad.xiala = false
      datad.fenlei = false
      console.log(error)
      throw error
    }
   
    return datad
  },
  huoquqd: async function () {//本地数据库获取卷料清单


    var that = this


    //-----------------------------------下面部分是本地数据库获取数据----------------------------------------------   
    return wx2.requestSync(
      that.globalData.url+"getMian",
      {
        // table:"mian",
        key: "state",
        value: "已使用",
        op: "!="
      }, null, 'GET').then(res => { //任务成功执行的操作，对应Promise中的 resolve(res)函数

        var ddat = new Array
        var ddaa = new Array
        var that = this

        // res.data.state = "运输中"
        //  ddat.push(res.data)
        console.log(res)
        // ddaa.push(res.data.record)
        // ddat[0].record = ddaa
        res.data.forEach(element => {
          element.record[0].time = dayjs(element.record[0].time).format("YYYY-MM-DD HH:mm:ss")
        });
        // let abc = res.result.data.data
        // console.log(JSON.stringify(res.result.data.data))

        var data = that.chushihua(res.data)
        console.log(data)

        return data
        // })
        console.log("success:", res);
        // let data = res.data;
        //do something...
      }).catch(function (res) { //任务失败执行的操作，对应Promise中的 reject(res)函数

        // console.log("error:" + res.errMsg);
        // wx.showToast({
        //   title: '系统出错。'
        // })
      });






    //调用封装后的方法
    //-----------------------------------下面部分是云数据库获取数据----------------------------------------------      

    return wx.cloud.callFunction({
      name: 'make',
      data: {
        a: '已使用'
      }
    }).then(res => {      //获取卷料清单 NO.1
      var that = this
      console.log(res)
      res.result.data.data.forEach(element => {
        element.record[0].time = dayjs(element.record[0].time).format("YYYY-MM-DD HH:mm:ss")
      });
      // let abc = res.result.data.data

      // console.log(JSON.stringify(res.result.data.data))
      var data = that.chushihua(res.result.data.data)
      // this.setData({
      data.data = res.result.data.data
      data.xiala = false
      console.log(data)
      return data
      // })
    })

  },
  hhssaa: function (a) {
    console.log("执行了", a)
  },
  huoqulp: async function (b, c) {
    return wx.cloud.callFunction({
      name: 'sum',
      data: {
        b,
        c
      }
    }).then(res => {    //获取料片清单  NO.
      // console.log(JSON.stringify(res.result.data.data))
      return res.result.data.data
    })
    //----------------------------------------------
    return wx2.requestSync(
      "http://172.28.136.230:8080/getPart",
      {
        key: "id",
        value: "1",
        op: "="
      }, null).then(res => {
        console.log(res)
        // return   
      })

  },
  zuoyouchaifen: function (a, v) {        //参数a是零件号,v是左边还是右边    传零件号然后拆分左右

    var b = a.lastIndexOf(" ")
    var c = a.lastIndexOf("/")
    var d = a.substring(b + 1, c)
    var e = a.substring(c + 1, a.length)
    if (v === "左") {
      var f = a.substring(0, b + 1) + d
    } else if (v === "右") {
      var f = a.substring(0, b + 1) + e
    }
    console.log(b, c, d, e, f)
    return f
  },
  quanxianyanzhen: function (a,b) {  //a是传入权限十进制数字,b是1或者0是否弹窗
    // console.log(this.globalData.yh_qx,this.globalData.yh_qx&64)
  if(this.globalData.yh_qx&a){
    return true
  }else{
    if(!b){   
      wx.showToast({
      title: '无操作权限',
      icon: 'error',
      duration: 1000
    })}

    return false
  }


  },
  chushihua: async function (a) {

    // let i =  getApp();
    this.globalData.juanliao = a
    console.log(a)
    var that = this
    var data = new Object
    // data.faliao = []
    // data.liaopianone = []
    // data.daiscone = []
    data.faliao = this.fenlei(this.globalData.juanliao, "运输中")
    data.liaopianone = this.fenlei(this.globalData.juanliao, "未使用", "余卷", "待处理")
    data.daiscone = this.fenlei(this.globalData.juanliao, "拆包中", "已送测")
    await wx.request({
      url: that.globalData.url+"order/getProducing",
      data: {
        // key:"id",
        // value:"1",
        // op:"!="
      },
      method: "GET",
      // method:_method,
      success: function (res) {
        data.openjuanliao = res.data
        that.globalData.openjuanliao = data.openjuanliao
        console.log(res)
        console.log(that.globalData.openjuanliao)
      }
    })
    // data.openjuanliao = this.fenlei(this.globalData.juanliao, "生产中")
    // if(this.fenlei(this.globalData.juanliao, "正在生产卷料")[0].pfsc!==undefined){
    // data.openjuanliao = this.fenlei(this.globalData.juanliao, "正在生产卷料")[0].pfsc
    // this.globalData.openjuanliao = data.openjuanliao     
    // }


    console.log(data.daiscone, data.faliao, that.globalData)
    //  this.setData({
    //    liaopianone
    //  })


    //  data.liaopian = this.kuweichushihua(data.liaopianone)
    // var liaopian = data.liaopianone
    data.liaopian = data.liaopianone
    // -------------------------------------------------------------------------
    var ljh = ['全部']
    for (let i = 0; i < data.liaopian.length; i++) {
      let flag = true
      for (let j = 0; j < ljh.length; j++) {
        if (data.liaopian[i].name == ljh[j]) {
          flag = false
          break
        }
        // liaopian[i]['isTouchMove'] = false //默认隐藏删除按钮
      }
      if (flag) {
        ljh.push(data.liaopian[i].name)
      }
    }
    console.log(this.globalData.juanliao)
    data.ljh = ljh
    // this.setData({
    // this.faliao = faliao
    // this.liaopianone = liaopianone
    // this.liaopian = liaopian
    // this.daiscone = daiscone
    // this.openjuanliao = openjuanliao,
    // this.ljh = ljh



    data.xiala = false
    console.log(data)
    // })
    return data
    // ,liaopianone,liaopian,daiscone,openjuanliao,ljh
    // console.log(faliao,liaopianone)
    //  console.log(i.globalData.juanliao,this.data)
  },
  shiyixia: async function (e) {
    console.log("开始就运行啦",e)
    var ljharr = []
    var ljhmax = []
    for (let i = 0; i < e.length; i++) {
       const ele = e[i];     
    ljharr.push(ele.modelCode)
    }
    function removeRepete(array){
      let newSet=new Set()
      array.forEach(v => {
        newSet.add(v)
      });
      return Array.from(newSet)
    }
    console.log(ljharr)
    // console.log(removeRepete(ljharr),'123');
    ljhmax[0] = removeRepete(ljharr)
    var ljhmin = []
    var txt
      for (let j = 0; j < ljhmax[0].length; j++) {
      const ele = e[j];

    for (let i = 0; i < e.length; i++) {
        const ela = ljharr[i];
        console.log(ela.partId)
        if(ela.modelCode === ele){
          // ljhmax[j+1].push(ele.partId)
          ljhmin.push(ela.partId)
          console.log(ela.partId)
        }
        // ljharr[j+1]=ljhmin
        // ljhmin =[]
        // ljhmax[j+1] = ljhmin

        txt = JSON.stringify(ljhmin)
        ljhmax[j+1]=JSON.parse(txt)           
        ljhmin = []
      }
    }
   console.log(ljhmax,'max')
    //结果为[1,2,3,4]


  },
  fenlei: function (y, k, e, f) {
    let arr = []
    y.forEach(ele => {
      if (ele.state === k || ele.state === e || ele.state === f) {
        arr.push(ele)
      }
    });
    return arr
  }
})
