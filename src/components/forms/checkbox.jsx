/**
 * 
 * @param {String} label 
 * @param {Boolean} checked 
 * @param {Function} onChange 
 * @param {String} id 
 * @returns 
 */
export function CheckBox({label, checked, onChange,id}) {
    return <>
        <div className="form-check">
            <input 
                id={id}
                checked={checked} 
                type="checkbox" 
                className="form-check-input" 
                onChange={(e) => onChange(e.target.checked)} 
            />
            <label htmlFor={id} className="form-check-label">{label}</label>
        </div>
    </>
}