import './form-row.styles.css'

export function FormRow({children}) {
  return (
    <fieldset className="form-field">
      {children}
    </fieldset>
  )
}