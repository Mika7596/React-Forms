import { useState } from "react"

function AddStudent({setStudents}) {
    const [nameInput, setNameInput] = useState("");
  const [imgInput, setImgInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [select, setSelect] = useState("");
  const [yearInput, setYearInput] = useState(2023);
  const [checkboxInput, setCheckboxInput] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    const newStudent = {
    fullName: nameInput,
    email: emailInput,
    phone: phoneInput,
    program: select,
    image: imgInput,
    graduationYear: yearInput,
    graduated: checkboxInput
    }

    setStudents(currentList => [...currentList, newStudent])
  }
  return (
    <form onSubmit={handleSubmit}>
        <span>Add a Student</span>
        <div>
          <label>
            Full Name
            <input name="fullName" type="text" placeholder="Full Name" value ={nameInput} onChange={(event) => setNameInput(event.target.value)}/>
          </label>

          <label>
            Profile Image
            <input name="image" type="url" placeholder="Profile Image" value= {imgInput} onChange={(event) => setImgInput(event.target.value)} />
          </label>

          <label>
            Phone
            <input name="phone" type="tel" placeholder="Phone" value = {phoneInput} onChange={event => setPhoneInput(event.target.value)}/>
          </label>

          <label>
            Email
            <input name="email" type="email" placeholder="Email" value = {emailInput} onChange={event=> setEmailInput(event.target.value)}/>
          </label>
        </div>

        <div>
          <label>
            Program
            <select name="program" value={select} onChange={event => setSelect(event.target.value)}>
              <option value="">-- None --</option>
              <option value="Web Dev">Web Dev</option>
              <option value="UXUI">UXUI</option>
              <option value="Data">Data</option>
            </select>
          </label>

          <label>
            Graduation Year
            <input
              name="graduationYear"
              type="number"
              placeholder="Graduation Year"
              minLength={4}
              maxLength={4}
              min={2023}
              max={2030}
              value={yearInput}
              onChange={event => setYearInput(event.target.value)}
            />
          </label>

          <label>
            Graduated
            <input name="graduated" type="checkbox" value = {checkboxInput} onChange={event => setCheckboxInput(event.target.value)}/>
          </label>

          <button type="submit">Add Student</button>
        </div>

      </form>
  )
}

export default AddStudent