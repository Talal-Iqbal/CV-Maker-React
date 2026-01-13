import { useState } from "react";
import { CreateForm } from "./createForm";
import { FormTitle } from "../formTitle";
import { DisplayExisitng } from "./displayExisting";

export function EducationInfo({ educationInfo, setEducationInfo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showExisting, setShowExisting] = useState(true)
  const [newEducation, setNewEducation] = useState({
    school: "",
    degree: "",
    start: "",
    end: "",
    achievments: ""
  });
  const [editIndex, setEditIndex] = useState(null);

  const editEducation = (index) => {
    setNewEducation(educationInfo[index]);
    setEditIndex(index);
    setShowCreate(true);
  };

  const saveEducation = () => {
    if (editIndex !== null) {
      const updated = [...educationInfo];
      updated[editIndex] = newEducation;
      setEducationInfo(updated);
    } else {
      setEducationInfo([...educationInfo, newEducation]);
    }
    setNewEducation({ school: "", degree: "", start: "", end: "", achievments:""});
    setEditIndex(null);
    setShowCreate(false);
  };

  const removeEducation = (index) => {
    setEducationInfo(educationInfo.filter((_, i) => i !== index));
    setShowCreate(false)
  };

  return (
    <div id="educationSection" className="formItem">
      <FormTitle isOpen={isOpen} setIsOpen={setIsOpen} title={"Education"} />
      {isOpen && (
        <>
        {showExisting && (
        <DisplayExisitng items={educationInfo.map((edu) => `${edu.school}`)} editItem={editEducation} removeItem={removeEducation} />
        )}

          {showCreate && (
            <>
              <CreateForm
                sections={5}
                inputType={["text", "text", "date", "date", "textarea"]}
                inputName={["School", "Degree", "Start", "End", "Achievments"]}
                values={[
                  newEducation.school,
                  newEducation.degree,
                  newEducation.start,
                  newEducation.end, 
                  newEducation.achievments
                ]}
                functions={[
                  (val) => setNewEducation((p) => ({ ...p, school: val })),
                  (val) => setNewEducation((p) => ({ ...p, degree: val })),
                  (val) => setNewEducation((p) => ({ ...p, start: val })),
                  (val) => setNewEducation((p) => ({ ...p, end: val })),
                  (val) => setNewEducation((p) => ({ ...p, achievments: val }))
                ]}
              />
              <h6><i>* Leave End Date blank if currently enrolled/working</i></h6>
              <button onClick={() => {saveEducation() 
                setShowExisting(true)}} className='updateItem'>
                {editIndex !== null ? "Update Education" : "Save Education"}
              </button>
            </>
          )}

          {!showCreate && (
            <i className="fa-solid fa-plus" onClick={() => {setShowCreate(true)
                setShowExisting(false)
            } }></i>
          )}
        </>
      )}
    </div>
  );
}
