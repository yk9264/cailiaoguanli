// pages/yang/yang.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    a:'' ,
    b:'',
    c:'',
    d:'',
    openid:' ',
    f:'',
    lj:[],
    ljhx:0,
    xg:[true,true],
    // ---------------------------
    page_size:10,//每页显示的数量
    page_count:0,//页码
    datalist:[],//内容
    isqq:true//是否请求查询
  },
  getlistdata:function(){
    if(!this.data.isqq){
    console.log("停了")
          return
    }
    const db = wx.cloud.database()
    let offset = this.data.page_count * this.data.page_size
    db.collection('Palist').skip(offset).limit(this.data.page_size).get()
    .then(res=>{
      console.log(res)
      console.log(this.data.datalist.length===0 ? "是":"不是")
      this.setData({
      datalist:this.data.datalist.length===0 ? res.data : this.data.datalist.concat(res.data)})
      console.log(this.data.datalist.length===0 ? "是":"不是")
      console.log(this.data.datalist.length)
      console.log(this.data.datalist)
      console.log(res.data.length)
      console.log(this.data.page_size)
      res.data.length!==this.data.page_size ? this.setData({isqq:false}):true
      
    })
    console.log(this.data.datalist)
  },
  ys:function(e){
    console.log(e.currentTarget.dataset.id)
    var i = e.currentTarget.dataset.id
    console.log(this.data.xg[i])
  if(this.data.xg[i]==true){
    let gg = "xg[" + i + "]"
    this.setData({
      [gg]:false
    })
  }else{
    let gg = "xg[" + i + "]"  
    this.setData({
      [gg]:true
    })
  }
  },
  wode:function(){
    wx.navigateTo({
      url:'/pages/user/user',
    })
  },
  bing:function(e){

    let s = Number(e.detail.value);
    let a = s;
this.setData({
  a:s
});
// console.log(this.data.a);
  },
  binga:function(e){
    let s = e.detail.value;

this.setData({
  c:s
});
// console.log(this.data.a);
  },
  bingab:function(e){

    this.setData({
      ljhx:e.detail.value,
      openid:''
    })
    if(e.currentTarget.dataset.txt == 1){
      let s = this.data.lj[e.detail.value];
      this.setData({
        d:s
      });
      console.log(this.data.d) 
      console.log(e)     
    }else if(e.currentTarget.dataset.txt == 2 ){
        let s = this.data.lj[e.detail.value];
        console.log(e)
        this.setData({
          f:s
        });
        console.log(this.data.f)
      }
      
    

// console.log(this.data.a);
  },


denglu:function(){
//   var shi = a;
//   console.log(shi);
  const db = wx.cloud.database();
  db.collection('xxoo').add({
    data:{
      wxid:this.data.a,
      wxtext:this.data.c
    }
  })
  .then(res=>{
     wx.showToast({
    icon:'none',
    title: '保存成功',
  }),

  this.setData({
  b:res._id,
  // a:'',
  // c:''
  }),
  console.log(res)
  })
  .catch(console.error)

},
chaxun:function(){
  if(this.data.d==''){
    return

  }
  const db = wx.cloud.database();
  this.setData({
    openid:'',
  });
  console.log(this.data.d);
  const ss=db.command;
  db.collection('Palist').where({
  // wxid:this.data.d  
  // wxid:ss.gt(Number(this.data.d))
  // wxid:ss.gt(50)
  零件号:this.data.d
    // 供应商:'TAGAL'
    
  }
 
  ).get()
  .then(res => {
    // res.data 包含该记录的数据
    console.log(res.data);
    // for (let i = 0 ; i<res.data.length;i++){
      // console.log(i);
      // let k = res.data[i].wxtext + this.data.openid;
    // this.setData({
    //   // openid:'',
    //   openid: JSON.stringify(res.data,null,2) // 对象转换成字符串
    // });
    var kl = '';
    for(let i in res.data[0]){
      if(i!='_id'){
     kl = i + ':' + res.data[0][i]+'\n'+ kl
}
    }
    this.setData({
      openid:kl
    })
    console.log(kl)
    console.log(res.data[0])
    // };
    
    
    //  if(this.data.openid!==undefined){
    if(res.data.length!=0){
     wx.showToast({
      title: '查询成功',
      //  none:'error'
    
    }) }
    // }
    
  })
  // .catch(
   
  //   wx.showToast({
  //     title: '查询失败',
  //     icon: 'error'
  //   })
  
  // )
  

},
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    wx.hideShareMenu()
let i = getApp();
this.setData({
  lj:i.globalData.ljh
})
this.getlistdata()
console.log(this.data.lj)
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
    this.setData({page_count:++this.data.page_count})
    this.getlistdata()
console.log("到底了")
console.log(this.data.page_count)
console.log(this.data.datalist)
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})