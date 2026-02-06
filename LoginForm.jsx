import InputField from "./InputField"

function LoginForm({ onLogin }) {
  return (
    <>
    <form
    method="get"
      className="container mt-4"
      onSubmit={(e) => {
        e.preventDefault()
        onLogin()
      }}
    >
      <InputField label="Name" type="text" />
      <InputField label="Password" type="password" />
      <InputField label="Email" type="email" />

      <button className="btn btn-primary w-100">Submit</button>
    </form>
          <div className='Info'><h4>Warning do not copyright this website!!!</h4></div>

    </>
    
  )
}

export default LoginForm
