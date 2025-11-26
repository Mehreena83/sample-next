import 'bootstrap/dist/css/bootstrap.min.css';
import Link from 'next/link';
export default function Header(){
    return(
        <div>
<nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">MY-ECOM</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <form className="d-flex" role="search">
        <input style={{width:"450px"}} className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-primary" type="submit">Search</button>
      </form>
        <ul  className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link style={{margin : "50px", textDecoration:"none"}} href="/about">ABOUT</Link>
        </li>
        <li  className="nav-item"> 
          <Link style={{margin : "50px", textDecoration:"none"}} href="/contact">CONTACT</Link>
        </li>
        
      </ul>
    </div>
  </div>
</nav>
        </div>
    )
}