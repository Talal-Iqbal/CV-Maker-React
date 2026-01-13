export function CreateForm({ sections, inputType, inputName, values, functions, selectOptions = [] }) {
  return (
    <>
      {Array.from({ length: sections }).map((_, index) => (
        <div className='section'>
          {inputName[index] === "Achievments" ? (
            <>
              <div>
                <label htmlFor="input_name">{inputName[index]}</label>
                <h6 style={{ fontWeight: '600' }}><i>Add . at end of point for bullet points</i></h6>
              </div>
            </>
          ) : (
            <div>
              <label htmlFor="input_name">{inputName[index]}</label>
            </div>
          )}
          {inputType[index] === "textarea" ? (
            <textarea
              className="input"
              value={values[index]}
              onChange={(e) => functions[index](e.target.value)}
            />
          ) : inputType[index] === "select" ? (
            <select
              className="input"
              value={values[index]}
              onChange={(e) => functions[index](e.target.value)}
            >
              <option value="">Select {inputName[index]}</option>
              {selectOptions.map((opt, i) => (
                <option key={i} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              type={inputType[index]}
              className="input"
              value={values[index]}
              onChange={(e) => functions[index](e.target.value)}
            />
          )}

          {/* <input type={inputType[index]} className='input' value={values[index]} onChange={(e) => functions[index](e.target.value)} /> */}
        </div>
      ))}
    </>
  )
}