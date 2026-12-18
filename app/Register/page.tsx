import { login, register } from "@/app/lib/auth";

export default function Login() {
  return (
    <main className="page-container">
      <h1 className="text-center">
        <a href="/login">Login</a>{" "}
        <span className="font-bold">| Register </span>
      </h1>
      <br />
      <form action={register} method="POST">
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
          <label className="text-center ml-1" htmlFor="password">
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
          className="btn mb-4 mt-4 ml-1"
        >
          Register
        </button>
      </form>
      <br />
      <a className="btn" href="/">
        Home
      </a>
    </main>
  );
}
