import React,{useState} from 'react'

import '../assets/style.css'
const AgeCalculator = () => {

  const [birthDate, setbirthDate] = useState("");
  const [age, setage] = useState();

  

const calculateAge = () => {
  if (!birthDate) return;

  const birth = new Date(birthDate);
  const today = new Date();

  // ❌ Future date validation
  if (birth > today) {
    alert("Birth date cannot be in the future!");
    setbirthDate("");
    return;

    
  }

  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  const dayDiff = today.getDate() - birth.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  setage(age);
};


const reset = () => {
  setbirthDate("");
  setage(0);
};


  return (
    <div className='container'>
      <h2>Age Calculator App</h2>
      <p>This App helps you calculate your present age. Try it now.</p>
      

      <div className='container-2'>
        <div className='left'>
        <input type="date" value={birthDate} onChange={e =>setbirthDate(e.target.value)}/>
        <button onClick={() => calculateAge()}>Calculate</button>
        <button onClick={()=>reset()}>Reset</button>
      </div>

      <div className='right'>
      <p>Your Present age is</p>
      <p>{age}</p>

      </div>
      </div>

    </div>

  )
}

export default AgeCalculator
