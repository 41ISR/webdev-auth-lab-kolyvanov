import { useEffect } from "react"
import { useUserStore } from "../store/useUserStore"
import { useNavigate } from "react-router-dom"

const Logout = () => {
    const navigate = useNavigate()
    const clearSession = useUserStore(state => state.clearSession)
    useEffect(() => {
        clearSession()
        navigate("/")
    }, [])
    return <></>
}

export default Logout
