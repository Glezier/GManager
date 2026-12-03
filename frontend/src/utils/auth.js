const TOKEN_KEY = 'token'
export const SESSION_ENDED_EVENT = 'gmanager:session-ended'

export function getToken(){
    return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token){
    localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken(){
    localStorage.removeItem(TOKEN_KEY)
    window.dispatchEvent(new Event(SESSION_ENDED_EVENT))
}

export function hasToken(){
    return Boolean(getToken())
}