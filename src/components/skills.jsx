import { CreateForm } from './createForm';
import { FormTitle } from '../formTitle'
import { DisplayExisitng } from './displayExisting';
import { useState } from 'react';

export function Skills({ skills, setSkills }) {
    const [isOpen, setIsOpen] = useState(false);
    const [showCreate, setShowCreate] = useState(false); 
    const [newSkill, setNewSkill] = useState("");
    const [editIndex, setEditIndex] = useState(null);

    const editSkill = (index) => {
        setNewSkill(skills[index]);  // put old value into form
        setEditIndex(index);         // remember which one is being edited
        setShowCreate(true);         // show form
    };

    const saveSkill = () => {
    if (editIndex !== null) {
        const updated = [...skills];
        updated[editIndex] = newSkill;
        setSkills(updated);
        } else {
        setSkills([...skills, newSkill]);
        }
        setNewSkill("");
        setEditIndex(null);
        setShowCreate(false);
    };
   const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
    };

    return (
        <>        
        <div id="skillsSection">
            <FormTitle isOpen={isOpen} setIsOpen={setIsOpen} title={"Skills"}/>
            {isOpen && (
                <>
                <DisplayExisitng items={skills} editItem={editSkill} removeItem={removeSkill} />
                    {showCreate && (
                        <>
                        <CreateForm sections={1} inputType={['text']} inputName={['Skill']} values={[newSkill]} functions={[setNewSkill]} />
                        <button onClick={saveSkill} className='updateItem'>
                            {editIndex !== null ? "Update Skill" : "Save Skill"}
                        </button>
                        </>
                    )}
                    {!showCreate && (
                        <i className="fa-solid fa-plus" onClick={() => setShowCreate(true)}></i>
                    )
                    }
                </>
            )}
        </div>
        </>
    )
}
