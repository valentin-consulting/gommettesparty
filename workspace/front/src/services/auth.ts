import Cookies from 'js-cookie'
import { atom, getDefaultStore, useAtom } from 'jotai'
import { getMe, reload, useData } from './api'
import dispatcher, { httpRequestEnded } from './dispatcher'

export const loggedinAtom = atom(isLoggedIn())
export const store = getDefaultStore()

dispatcher.on(httpRequestEnded, () => {
  const loggedIn = isLoggedIn()
  store.set(loggedinAtom, loggedIn)
})

store.sub(loggedinAtom, () => {
  const loggedIn = store.get(loggedinAtom)
  if (loggedIn) reload((keys) => keys.includes('me'))
})

function isLoggedIn() {
  return !!Cookies.get('gommettesparty-loggedin')
}

export function useIsLoggedIn() {
  return useAtom(loggedinAtom)
}

export function useMe() {
  return useData(getMe())
}
