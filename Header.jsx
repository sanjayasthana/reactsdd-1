import '../main.css'

function Header({ title, image }) {
  return (
    <div className="header text-center mt-5">
      <img title="Logo" src={image} alt="" width="120" />
      <h1 className="mid">{title}</h1>
    </div>
  )
}

export default Header
