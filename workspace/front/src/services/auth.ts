import Cookies from 'js-cookie'
import { atom, getDefaultStore, useAtom } from 'jotai'
import { httpRequestEnded } from '../constants/events'
import { getMe, reload, useData } from './api'
import { on } from './events'

export const loggedinAtom = atom(isLoggedIn())
export const store = getDefaultStore()

on(httpRequestEnded, () => {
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
