import { useState } from 'react'
import '../bootstrap.css'
import '../main.css'

function Menu() {

  const phones = [
    "shopping.webp",
    "smalsov.jpg",
    "images.jpg",
    "shop.webp"
  ]

  const [index, setIndex] = useState(0)

  const nextPhone = () => {
    setIndex((index + 1) % phones.length)
  }

  const prevPhone = () => {
    setIndex((index - 1 + phones.length) % phones.length)
  }

  // ✅ scroll functions
  const goHome = () => {
    document.getElementById("home").scrollIntoView({ behavior: "smooth" })
  }

  const goMenu = () => {
    document.getElementById("options").scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className='Logo'>
          <img src="download.jpg" title='Logo' alt="" />
        </div>

        <ul className='navbar-nav'>
          <li className='nav-item'>
            <a className="nav-link active" href="#" onClick={goHome}>Home</a>
          </li>

          <li className='nav-item'>
            <a className="nav-link active" href="#" onClick={goMenu}>Menu</a>
          </li>

          <li className='nav-item'>
            <a className="nav-link active" href="#">About</a>
          </li>

          <li className='nav-item'>
            <a className="nav-link active" href="index.html">Sign Out</a>
          </li>
        </ul>
      </nav>

      <div id="home" className='home'>
        <h1>Welcome to Opec.</h1>
        <h1 className='bod'> Here we've got the best quality and affordable phones </h1>
        <h2>Select the phone you want to buy below</h2>
      </div>

      {/* Image slider */}
      <div id="options" className='options'>
        <img 
          src={phones[index]} 
          alt="Phone" 
          style={{ width: "300px", margin: "20px" }}
        />
        <button onClick={prevPhone}>⬅ Left</button>
        <button onClick={nextPhone}>Right ➡</button>
      </div>

      <div className='about'>
        <h1>About</h1>
      </div>

      <div className='about-history'>
        <h2>This company was founded by Mr Excellent Temiloluwa a Nigerian Fullstack developer, this companies website main purpose is to make it easier for users to by smartphones, it saves money for transportation. <address>Lagos State Nigeria, Surulere, Okunwonla NB 3</address></h2>
      </div>

      <div className='Info'><h4>Warning do not copyright this website!!!</h4></div>
    </>
  );
}

export default Menu;
