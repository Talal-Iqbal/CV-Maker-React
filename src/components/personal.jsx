import { FormTitle } from "../formTitle"
import { CreateForm } from "./createForm"
import { useState } from "react";

export function PersonalInfo({name ,email, role, contact, address, setName, setRole, setEmail ,setContact, setAddress}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div id="personalSection" className="formItem">
      <FormTitle isOpen={isOpen} setIsOpen={setIsOpen} title={"Personal Information"} />
      {isOpen && (
        <CreateForm sections={5} inputType={ ['text', 'text', 'email', 'tel', 'text']} inputName={['Full Name', 'Role', 'Email', 'Contact Number', 'Adress']} values={[name, role, email, contact, address]} functions={[setName, setRole, setEmail, setContact,setAddress]}/>
      )}
    </div>
  )
}
