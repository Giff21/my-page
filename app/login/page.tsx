export default function Login() {
  return (
    <main>
      <h1>Login</h1>
      <form action="/login" method="post">
        <div>
          <label htmlFor="login">Login:</label>
          <input
            type="text"
            id="login"
            name="login"
            required
            className="border border-gray-700 rounded px-2 py-1"
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            className="border border-gray-700 rounded px-2 py-1"
          />
        </div>
        <button
          type="submit"
          style={{ backgroundColor: "black", color: "white" }}
          className="rounded px-2 py-1 text-sm"
        >
          Login
        </button>
      </form>
    </main>
  );
}
