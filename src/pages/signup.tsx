import { useForm } from "react-hook-form";

type RegisterForm = {
  name: string;
  email: string;
  password: string;
};

export default function Signup() {
  const { register, handleSubmit, reset } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {
    try {
      const res = await fetch("http://localhost:3000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.error("Signup failed: ", errorData);
        return;
      }

      const newUser = await res.json();

      console.log("New user created: ", newUser);
      alert("New user was created!");

      reset();
    } catch (err) {
      console.error("Error occured with signup: ", err);
    }
  };

  return (
    <form className="signup-form" onSubmit={handleSubmit(onSubmit)}>
      <label>
        Name:
        <input className="signup-input" {...register("name")}></input>
      </label>

      <label>
        Email:
        <input className="signup-input" {...register("email")}></input>
      </label>

      <label>
        Create Password:
        <input
          className="signup-input"
          type="password"
          {...register("password")}
        ></input>
      </label>

      <button className="form-btn" type="submit">
        Sign Up
      </button>
    </form>
  );
}
