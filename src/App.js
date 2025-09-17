import './App.css';
import React, {useState} from 'react';

function App() {

  const [formData, setFormData] = useState({
    first: '',
    last: '',
  });

  const [response, setResponse] = useState('');
  const [error, setError] = useState(null);

  const handlechange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value});
  };

const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
  try {
    const res = await fetch('http://localhost:8080/ab3atli-message',{
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    setResponse(data);
  }catch (error) {
    setError('Erreur lors de l\'envoie !');
  }
};

  return(
    <section>
    <div class="container">
      <form onSubmit={handleSubmit}>
        <div class="row">
           <div class="col-25">
             <label>First Name</label>
            </div>
           <div class="col-75">
      <input type="text" value={formData.first} onChange={handlechange} name="first" placeholder="Your name.."/>
    </div>
        </div>
  <div class="row">
    <div class="col-25">
      <label>Last Name</label>
    </div>
    <div class="col-75">
      <input type="text" value={formData.last} onChange={handlechange} name="last" placeholder="Your last name.."/>
    </div>
  </div>
  <div class="row">
  </div>
  <br/>
  <div class="row">
    <input type="submit" value="Submit"/>
  </div>
  </form>
  </div>
  <div>
    {error && <p className='response'>Error : {error}</p>}
    {response && <p className='response'>Response : {response.first} {response.last} {response.age}</p>}
  </div>
 </section>
)

}

export default App;
