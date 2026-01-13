import { useState } from "react";
import { CreateForm } from "./createForm";
import { FormTitle } from "../formTitle";
import { DisplayExisitng } from "./displayExisting";

export function WorkInfo({ work, setWork }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showExisting, setShowExisting] = useState(true);

  const [newWork, setNewWork] = useState({
    institution: "",
    position: "",
    start: "",
    end: "",
    type: ""
  });
  const [editIndex, setEditIndex] = useState(null);

  // when clicking edit button
  const editWork = (index) => {
    console.log(work[index]);
    setNewWork(work[index]);
    setEditIndex(index);
    setShowCreate(true);
  };

  // when clicking save/update
  const saveWork = () => {
    if (editIndex !== null) {
      const updated = [...work];
      updated[editIndex] = newWork;
      setWork(updated);
    } else {
      setWork([...work, newWork]);
    }
    setNewWork({ institution: "", position: "", start: "", end: "", type: "" });
    setEditIndex(null);
    setShowCreate(false);
    setShowExisting(true);
  };

  // when clicking delete
  const removeWork = (index) => {
    setWork(work.filter((_, i) => i !== index));
    setShowCreate(false)
  };

  return (
    <div id="educationSection">
      <FormTitle isOpen={isOpen} setIsOpen={setIsOpen} title={"Work Experience"} />
      {isOpen && (
        <>
          {showExisting && (
            <DisplayExisitng
              items={work.map((job) => `${job.institution}`)}
              editItem={editWork}
              removeItem={removeWork}
            />
          )}

          {showCreate && (
            <>
              <CreateForm
                sections={5}
                inputType={["text", "text", "date", "date", "select"]}
                inputName={["Institution", "Position", "Start Date", "End Date", "Job Type"]}
                values={[
                  newWork.institution,
                  newWork.position,
                  newWork.start,
                  newWork.end,
                  newWork.type
                ]}
                functions={[
                  (val) => setNewWork((p) => ({ ...p, institution: val })),
                  (val) => setNewWork((p) => ({ ...p, position: val })),
                  (val) => setNewWork((p) => ({ ...p, start: val })),
                  (val) => setNewWork((p) => ({ ...p, end: val })),
                  (val) => setNewWork((p) => ({ ...p, type: val }))
                ]}
                selectOptions={[
                  "Full Time Job",
                  "Part Time Job",
                  "Remote Full Time Job",
                  "Remote Part Time Job",
                  "Internship"
                ]}
              />
              <h6>
                <i>* Leave End Date blank if currently employed</i>
              </h6>
              <button
                onClick={saveWork}
                className="updateItem"
              >
                {editIndex !== null ? "Update Work" : "Save Work"}
              </button>
            </>
          )}

          {!showCreate && (
            <i
              className="fa-solid fa-plus"
              onClick={() => {
                setShowCreate(true);
                setShowExisting(false);
              }}
            ></i>
          )}
        </>
      )}
    </div>
  );
}
