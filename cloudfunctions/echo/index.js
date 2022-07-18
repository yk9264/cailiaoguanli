// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()
  var a = []
  const wxContext = cloud.getWXContext();
  const db = cloud.database();
  const _ = db.command 
// 云函数入口函数
const MAX_LIMIT = 100

  // exports.main = async (event, context) => {
  //   return db.collection(event.a).get()
  // }
 

  exports.main = async (event, context) => {
    // 先取出集合记录总数
    // console.log(event,event.c.length)
    // a 是记录集名称,b是字段名,c是数组,b=c的意思
    if(event.c !==undefined){
      var countResult = await db.collection(event.a).where({[event.b]:_.in(event.c)}).count()
    }else{
      var countResult = await db.collection(event.a).count()
    }
    const total = countResult.total
    // 计算需分几次取
    const batchTimes = Math.ceil(total / 100)
    // 承载所有读操作的 promise 的数组
    const tasks = []
    for (let i = 0; i < batchTimes; i++) {
      if(event.c !==undefined){
      var promise = db.collection(event.a).skip(i * MAX_LIMIT).limit(MAX_LIMIT).where({[event.b]:_.in(event.c)}).get()
    }else{
      var promise = db.collection(event.a).skip(i * MAX_LIMIT).limit(MAX_LIMIT).get()
    }
      tasks.push(promise)
    }
    // 等待所有
    return (await Promise.all(tasks)).reduce((acc, cur) => {
      return {
        data: acc.data.concat(cur.data),
        errMsg: acc.errMsg,
      }
    })
  }
    
    
    
    
    
    
    
    
    
    
  //   {
  //   _openid:event.de
  // }).get().then(res =>{
  //     a = res;
  //     console.log(res.data);
  //     // return{
  //     //   res
  //     // }
  // })
   
      
    
  

  // return {
  //   data:a,
  //   event,
  //   openid: wxContext.OPENID,
  //   appid: wxContext.APPID,
  //   unionid: wxContext.UNIONID,
  // }

