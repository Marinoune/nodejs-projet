import './home.css'

function Home() {
return(
    
    <div class="container">
  <form onSubmit={handleSubmit}>
  <div class="row">
    <div class="col-25">
      <label for="fname">First Name</label>
    </div>
    <div class="col-75">
      <input type="text" value={formData.first} onChange={handlechange} name="first" placeholder="Your name.."/>
    </div>
  </div>
  <div class="row">
    <div class="col-25">
      <label for="lname">Last Name</label>
    </div>
    <div class="col-75">
      <input type="text" value={formData.last} onChange={handlechange} name="last" placeholder="Your last name.."/>
    </div>
  </div>
  <div class="row">
    <div class="col-25">
      <label for="country">Country</label>
    </div>
    <div class="col-75">
      <select id="country" name="country">
        <option value="Algeria">Algeria</option>
        <option value="Maroc">Maroc</option>
        <option value="Tunisia">Tunisia</option>
        <option value="Palestine">Palestine</option>
      </select>
    </div>
  </div>
  <div class="row">
    <div class="col-25">
      <label for="subject">Subject</label>
    </div>
    <div class="col-75">
      <textarea id="subject" name="subject" placeholder="Write something.." style= {{ height:'200px'}}></textarea>
    </div>
  </div>
  <br/>
  <div class="row">
    <input type="submit" value="Submit"/>
  </div>
  </form>
  </div>
)
}
export default Home ;