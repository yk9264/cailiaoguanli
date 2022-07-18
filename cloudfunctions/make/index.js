// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  throwOnNotFound: false
})
const db = cloud.database()
const _ = db.command
// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  // const result = await db.collection('mian').where({
  //   state: _.eq('运输中')
  // }).get()
  const data = await db.collection('mian').where({
    state: _.neq(event.a)
  }).get()
  return {
    event,
    data,
    // openid: wxContext.OPENID,
    // appid: wxContext.APPID,
    // unionid: wxContext.UNIONID,
  }
}