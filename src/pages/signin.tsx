import {useState} from 'react'
import {useForm} from 'react-hook-form'

type LoginForm = {
    username: string,
    password: string
}

export default function Signin(){

    const {register, handleSubmit} = useForm<LoginForm>()

    const onSubmit = (data: LoginForm) => {
        console.log(data)
    }

    return (

        <form onSubmit = {handleSubmit(onSubmit)}>
            <label>
                Username:
                <input {...register("username")}></input>
            </label>

            <label>
                Password:
                <input type="password" {...register("password")}></input>
            </label>

            <button type="submit">Sign in</button>
        </form>
    )

    /*
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")

    
const handleSubmit = (eve: React.FormEvent<HTMLFormElement>) => {
    eve.preventDefault()
}

    return (
        <>
        <form onSubmit= {handleSubmit}>
            <label>User Name: 
            <input className="inputUserName" type="text" value={userName} onChange= {(e) => setUserName(e.target.value)}></input>
            </label>

            <label>Password: 
            <input className="inputPassword" type="text" value={password} onChange= {(e) => setPassword(e.target.value)} ></input>
            </label>

            <button type="submit">Sign in</button>

        </form>
        </>
    )
        */


}