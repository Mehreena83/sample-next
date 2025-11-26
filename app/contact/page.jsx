export default function Contact(){
    return(
        <div>
     
<div style={{marginTop:"30px"}} className="container ">
  <div style={{margin:"20px"}} className="row">
    <div  style={{backgroundColor:"white",borderRadius:"20px" , height:"550px", margin:"20px",boxShadow:"1px 2px 15px 1px lightgrey"}} className="col ">
      <h3 style={{  textAlign:"center", marginTop:"20px"}}>GET IN TOUCH WITH US NOW !</h3>
      <div  className="container text-center">
<div style={{padding:"30px"}}>
  <div className="row">
    <div style={{backgroundColor:"#E7F1FF" ,borderRadius:"80px",  boxShadow:"2px 2px 6px 1px black",height:"200px",margin:"10px"}} className="col d-flex flex-column justify-content-center align-items-center">
      <div>
        <i className="bi bi-telephone fs-1"></i>
        <h6>PHONE NUMBER</h6>
       <h6>+91-9876543210</h6>
      </div>
    </div>
    <div style={{backgroundColor:"#E7F1FF",borderRadius:"80px", boxShadow:"1px 2px 6px 1px black", height:"200px",margin:"10px"}} className="col d-flex flex-column justify-content-center align-items-center">
      <div>
        <i className="bi bi-envelope fs-1"></i>
         <h6>EMAIL</h6>
         <h6>info@gmail.com</h6>
      </div>
    </div>
  </div>
  <div className="container text-center">
  <div className="row">
    <div style={{backgroundColor:"#E7F1FF",borderRadius:"80px", boxShadow:"1px 2px 6px 1px black", height:"200px", margin:"10px"}} className="col d-flex flex-column justify-content-center align-items-center">
      <div>
       <i className="bi bi-geo-alt fs-1"></i>
         <h6>LOCATION</h6>
         <h6>LONDON</h6>
      </div>
    </div>
    <div style={{backgroundColor:"#E7F1FF",borderRadius:"80px", boxShadow:"1px 2px 6px 1px black", height:"200px", margin:"10px"}} className="col d-flex flex-column justify-content-center align-items-center">
      <div>
        <i className="bi bi-clock fs-1"></i>
            <h6>WORKING HOURS</h6>
            <h6>9AM-9PM</h6>
            </div>
      </div>
    </div>
  </div>
</div>
</div>
    </div>
    <div  style={{borderRadius:"20px", height:"550px", margin:"20px",boxShadow:"1px 2px 15px 1px lightgrey"}} className="col">
     <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">CONTACT US</h2>

      <form className="card p-5 shadow-sm">

  <div className="input-group mb-3">
    <span className="input-group-text">
      <i  className="bi bi-file-person"></i>
    </span>
    <input 
      type="text" 
      className="form-control" 
      placeholder="FULL NAME"
    />
  </div>

  <div className="input-group mb-3">
    <span className="input-group-text">
      <i className="bi bi-envelope-at-fill"></i>
    </span>
    <input 
      type="email" 
      className="form-control" 
      placeholder="EMAIL"
    />
  </div>

  <div className="input-group mb-3">
    <span className="input-group-text">
      <i className="bi bi-chat-square-text-fill"></i>
    </span>
    <textarea 
      className="form-control"
      placeholder="MESSAGE..."

    ></textarea>
  </div>

  <button className="btn btn-primary w-100" type="submit">
    Send Message
  </button>

</form>

    </div>
    </div>
  </div>
</div></div>
    )
}