import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuthStore } from "../store/authstore";

type LoginForm = {
  username: string;
  password: string;
};

type SigninResponse = {
  user: { id: number; name: string; email: string };
  token: string;
};

export default function Signin() {
  const { register, handleSubmit, reset } = useForm<LoginForm>();

  const login = useAuthStore((state) => state.login);

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await fetch("http://localhost:3000/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Error occured with signin: ", errorData);
        return;
      }

      const responseData: SigninResponse = await res.json();
      console.log("Signin went successfully: ", responseData);

      // Uppdatera Zustand authstore istället för lösningen localstorage direkt
      login(responseData.user, responseData.token);

      // localStorage.setItem("token", responseData.token);
      alert(`Welcome ${responseData.user.name}!`);

      reset();
    } catch (err) {
      console.error("Error occured with signin: ", err);
    }
  };

  return (
    <form className="signin-form" onSubmit={handleSubmit(onSubmit)}>
      <label>
        Username:
        <input
          className="signin-input"
          type="text"
          {...register("username")}
        ></input>
      </label>

      <label>
        Password:
        <input
          className="signin-input"
          type="password"
          {...register("password")}
        ></input>
      </label>

      <button className="form-btn" type="submit">
        Sign in
      </button>
    </form>
  );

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
