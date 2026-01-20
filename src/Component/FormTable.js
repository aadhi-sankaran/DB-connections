import React from 'react';

function FormTable({ handleSubmit, handleOnChange, handleImageUpload, handleclose, rest, isEdit }) {
  return (
    <div className="addContainer">
      <form onSubmit={handleSubmit}>
        <div className="close-btn" onClick={handleclose}>×</div>
        <h3>{isEdit ? "Edit Employee" : "Add Employee"}</h3>

        <div className="form-group">
          <label htmlFor="profileImage">Profile Image</label>
          <input
            type="file"
            id="profileImage"
            accept="image/*"
            onChange={handleImageUpload}
            className="mini-file-input"
          />

          {isEdit && rest.existingImageName && !rest.profileImage && (
            <div style={{ marginTop: '5px', fontSize: '13px', color: '#555' }}>
              <strong>Current:</strong> {rest.existingImageName}
            </div>
          )}

          {rest.profileImage && (
            <div style={{ marginTop: '5px', fontSize: '13px', color: 'green' }}>
              <strong>New:</strong> {rest.profileImage.name}
            </div>
          )}

          {rest.imagePreview && (
            <div className="image-preview" style={{ marginTop: '10px' }}>
              <img 
                src={rest.imagePreview} 
                alt="Preview" 
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #ddd' }} 
              />
            </div>
          )}
        </div>

        <input type="text" placeholder="Name" name="name" onChange={handleOnChange} value={rest.name || ""} required />
        <input type="email" placeholder="Email" name="email" onChange={handleOnChange} value={rest.email || ""} required />
        <input type="text" placeholder="Mobile" name="mobile" onChange={handleOnChange} value={rest.mobile || ""} required />
        <input type="number" placeholder="Age" name="age" onChange={handleOnChange} value={rest.age || ""} required />
        <input type="text" placeholder="Location" name="location" onChange={handleOnChange} value={rest.location || ""} required />
        <input type="text" placeholder="Aadhaar Number" name="adhar_number" onChange={handleOnChange} value={rest.adhar_number || ""} required />
        <input type="text" placeholder="Previous Company" name="previous_company_name" onChange={handleOnChange} value={rest.previous_company_name || ""} required />
        <input type="text" placeholder="Previous CTC" name="previous_company_ctc" onChange={handleOnChange} value={rest.previous_company_ctc || ""} required />
        <input type="text" placeholder="Previous Position" name="previous_company_position" onChange={handleOnChange} value={rest.previous_company_position || ""} required />
        <input type="number" placeholder="Experience (years)" name="experience" onChange={handleOnChange} value={rest.experience || ""} required />

        <div className="form-buttons">
          <button type="submit" className="btn btn-add">
            {isEdit ? "Update" : "Submit"}
          </button>
          <button type="button" className="btn btn-cancel" onClick={handleclose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormTable;