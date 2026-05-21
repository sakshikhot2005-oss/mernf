function Register() {
  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[400px]">
        <h2 className="text-3xl font-bold text-center mb-6 text-black">
          Register
        </h2>

        <form className="space-y-4">
          <div>
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter full name"
              className="w-full border p-2 rounded-lg mt-1"
            />
          </div>

          <div>
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter email"
              className="w-full border p-2 rounded-lg mt-1"
            />
          </div>

          <div>
            <label>Password</label>

            <input
              type="password"
              placeholder="Create password"
              className="w-full border p-2 rounded-lg mt-1"
            />
          </div>

          <button className="w-full bg-black text-white py-2 rounded-lg">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;