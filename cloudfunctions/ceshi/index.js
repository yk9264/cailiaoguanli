// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  var to_add_data = {
    // gonghao:event.gh,
    openid:wxContext.OPENID,
    appid: wxContext.APPID
  }
  const db = cloud.database()

// await db.collection('test').add({
//   data:to_add_data
// }) 
// .then(res =>{
//   console.log(res._id)
// })
  return {   
    event,
    openid: wxContext.OPENID,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID,
  }
}