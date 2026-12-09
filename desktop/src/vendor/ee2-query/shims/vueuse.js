// free signals: https://194-242-56-10.sslip.io/m/gh
// @vueuse/core's createGlobalState: memoise the factory once per process.
'use strict'
const createGlobalState = (factory) => {
  let state
  return () => {
    if (state === undefined) state = factory()
    return state
  }
}
module.exports = { createGlobalState }
