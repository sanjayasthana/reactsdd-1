function InputField({ label, type }) {
  return (
    <div className="mb-3">
      <label required className="form-label">{label}</label>
      <input required className="form-control" type={type} required />
      
    </div>
    
  )
}

export default InputField
