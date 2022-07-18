// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  // var a = {};
  const wxContext = cloud.getWXContext();
  const db = cloud.database();

  await db.collection('xxoo').where({
    _openid:event.de
  }).get().then(res =>{
      a = res;
      console.log(res.data);
      // return{
      //   res
      // }
  })
   
      
    
  

  return {
    data:a.data,
    event,
    openid: wxContext.OPENID,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID,
  }
}