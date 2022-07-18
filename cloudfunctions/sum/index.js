// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({
  throwOnNotFound: false
})
const db = cloud.database()
const _ = db.command
// 云函数入口函数
exports.main = async (event, context) => {

  // const data = await db.collection('mian').where(
  const data = await db.collection(event.b).where(
  //   {
  //   state: _.neq(event.a)
  // }
  event.c
  ).get()
  return {
    event,
    data,

  }
}