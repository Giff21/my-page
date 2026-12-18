import { login, register } from "@/app/lib/auth";

export default function Login() {
  return (
    <main className="page-container">
      <h1 className="text-center ">
        <span className="font-bold">Login</span> |{" "}
        <a href="/Register">Register</a>
      </h1>
      <br />
      <form className="task-form" action={login} method="POST">
        <div>
          <label className="ml-1" htmlFor="login">
            Login:
          </label>
          <input
            type="text"
            id="login"
            name="login"
            required
            className="border border-gray-700 rounded px-2 py-1 ml-1"
          />
        </div>
        <div>
          <label className="ml-1" htmlFor="password">
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            className="border border-gray-700 rounded px-2 py-1 mt-1 ml-1"
          />
        </div>
        <button
          type="submit"
          style={{ backgroundColor: "black", color: "white" }}
          className="btn mt-4 mb-4 ml-1"
        >
          Login
        </button>
      </form>
      <br />
      <a className="btn text-center" href="/">
        Home
      </a>
    </main>
  );
}
