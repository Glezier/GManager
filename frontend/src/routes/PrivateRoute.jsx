import { Navigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { useQueryClient } from '@tanstack/react-query'
import { hasToken, removeToken, setToken, SESSION_ENDED_EVENT } from "../utils/auth"
import { refreshToken } from "../api/client"
import ThemeSync from "../components/ThemeSync"
import LoadingState from "../components/ui/LoadingState"

export default function PrivateRoute({ children }){
    const [status, setStatus] = useState('checking')
    const queryClient = useQueryClient()

    useEffect(() => {
        let ativo = true
        let sessaoEncerrada = false

        function encerrarSessao() {
            sessaoEncerrada = true
            queryClient.clear()
            setStatus('unauthenticated')
        }

        function sincronizarAbas(event) {
            if (
                event.storageArea === localStorage &&
                (event.key === 'token' || event.key === null) &&
                !hasToken()
            ) {
                encerrarSessao()
            }
        }

        function conferirTokenAoRetornar() {
            if (!hasToken()) {
                encerrarSessao()
            }
        }

        window.addEventListener('storage', sincronizarAbas)
        window.addEventListener(SESSION_ENDED_EVENT, encerrarSessao)
        window.addEventListener('focus', conferirTokenAoRetornar)

        async function tentarRefresh(){
            const tinhaToken = hasToken()

            try{
                const data = await refreshToken()

                // Uma resposta atrasada não deve reabrir uma sessão encerrada.
                if (!ativo || sessaoEncerrada) {
                    return
                }

                if (data.token){
                    setToken(data.token)
                    setStatus('authenticated')
                    return
                }

                if (tinhaToken){
                    setStatus('authenticated')
                    return
                }

                removeToken()
                setStatus('unauthenticated')
            } catch{
                if (!ativo || sessaoEncerrada) {
                    return
                }
                if (tinhaToken){
                    setStatus('authenticated')
                    return
                }

                removeToken()
                setStatus('unauthenticated')
            }
        }

        tentarRefresh()

        return () => {
            ativo = false
            window.removeEventListener('storage', sincronizarAbas)
            window.removeEventListener(SESSION_ENDED_EVENT, encerrarSessao)
            window.removeEventListener('focus', conferirTokenAoRetornar)
        }
    }, [queryClient])
    
    if (status === 'checking'){
        return (
            <LoadingState
                variant="page"
                message="Carregando sessão..."
                detail="Preparando sua rotina."
            />
        )
    }

    if (status === 'unauthenticated'){
        return <Navigate to='/' replace state={{ skipSessionCheck: true }} />
    }

    // children é o elemento colocado dentro de um componente
    return (
        <ThemeSync>
            {children}
        </ThemeSync> 
    )
}
