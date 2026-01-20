import './App.css';
import { useEffect, useState, useCallback } from 'react';
import axios from "axios";
import Register from './Component/Register';
import Login from './Component/Login';
import { UserProvider, useUser } from './Component/UserContext';
import { FaSignOutAlt, FaChartPie, FaTable, FaTimes } from "react-icons/fa";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import FormTable from './Component/FormTable';
import Dashboard from './Component/Dashboard';
axios.defaults.baseURL = "http://localhost:1314";

const initialState = {
  name: "", email: "", mobile: "", age: "", location: "",
  adhar_number: "", previous_company_name: "", previous_company_ctc: "",
  previous_company_position: "", experience: "",
  profileImage: null,
  imagePreview: "",
  existingImageName: ""
};

function AppContent() {
  const { user, logout } = useUser();
  const [currentView, setCurrentView] = useState("login");
  const [activeTab, setActiveTab] = useState("dashboard");

  const [addSection, setAddSection] = useState(false);
  const [editSection, setEditSection] = useState(false);
  const [viewSection, setViewSection] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null); 

  const [formData, setFormData] = useState(initialState);
  const [formDataEdit, setFormDataEdit] = useState({ ...initialState, _id: "" });
  const [dataList, setDataList] = useState([]);

  const [loading, setLoading] = useState(false);

  const [chartType, setChartType] = useState("Bar Chart");
  const [xAxisLabel, setXAxisLabel] = useState("Age Groups");
  const [yAxisLabel, setYAxisLabel] = useState("Employee Count");

  const isModalOpen = viewSection || addSection || editSection;

  const getFetchData = useCallback(async () => {
    if (!user) return;
    try {
      const response = await axios.get("/", {
        params: { email: user.email, role: user.role }
      });
      if (response.data.success) {
        setDataList(response.data.data);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  }, [user]);

  useEffect(() => {
    getFetchData();
  }, [getFetchData]);

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    if (editSection) setFormDataEdit(prev => ({ ...prev, [name]: value }));
    else setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCloseForm = () => {
    setAddSection(false);
    setEditSection(false);
    setViewSection(false);
    setSelectedUser(null);
    setFormData(initialState);
    setFormDataEdit({ ...initialState, _id: "" });
  };

  const handleView = (employee) => {
    setSelectedUser(employee);
    setViewSection(true);
  };

  const handleEdit = (employee) => {
    setFormDataEdit({
      ...employee,
      profileImage: null,
      existingImageName: employee.image || "",
      imagePreview: employee.image ? `http://localhost:1314/uploads/${employee.image}` : ""
    });
    setEditSection(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      const response = await axios.delete(`/delete/${id}`);
      if (response.data.success) {
        alert(response.data.message);
        getFetchData();
      }
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleImageUpload = (e, isEditMode) => {
    const file = e.target.files[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    if (isEditMode) {
      setFormDataEdit(prev => ({ ...prev, profileImage: file, imagePreview: previewUrl }));
    } else {
      setFormData(prev => ({ ...prev, profileImage: file, imagePreview: previewUrl }));
    }
  };
const handleFinalSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  const isEditing = editSection;
  const rawData = isEditing ? formDataEdit : formData;
  
  const dataToSend = new FormData();

  if (isEditing && rawData._id) {
    dataToSend.append("_id", rawData._id);
  }

  Object.keys(rawData).forEach((key) => {
    if (key !== "imagePreview" && key !== "profileImage" && key !== "existingImageName" && key !== "_id") {
      dataToSend.append(key, rawData[key] || "");
    }
  });

  if (rawData.profileImage) {
    dataToSend.append("profileImage", rawData.profileImage);
  }

  try {
    const res = await axios.put("/update", dataToSend, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    if (res.data.success) {
      alert("Update Success!");
      handleCloseForm();
      getFetchData();
    }
  } catch (err) {
    alert(err.response?.data?.message || "Check Console for Server Error");
    console.error("Full Error Object:", err);
  } finally {
    setLoading(false);
  }
};

  const downloadFullTablePDF = () => {
    const doc = new jsPDF('landscape');
    const tableColumn = ["Profile", "Name", "Email", "Contact", "Age", "Location", "Adhaar", "Company", "CTC", "Position", "Exp"];
    const tableRows = dataList.map(el => [
      "", el.name, el.email, el.mobile, el.age, el.location, el.adhar_number,
      el.previous_company_name, el.previous_company_ctc, el.previous_company_position, el.experience
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
      styles: { minCellHeight: 18, verticalAlign: 'middle' },
      didDrawCell: (data) => {
        if (data.column.index === 0 && data.cell.section === 'body') {
          const rowData = dataList[data.row.index];
          if (rowData.image) {
            try {
              const img = `http://localhost:1314/uploads/${rowData.image}`;
              doc.addImage(img, 'JPEG', data.cell.x + 2, data.cell.y + 2, 14, 14);
            } catch (e) { console.error("PDF Image Error:", e); }
          }
        }
      },
    });
    doc.save("Employee_Report.pdf");
  };

  if (!user) {
    return (
      <div className="landing-container">
        {currentView === "register" ? (
          <Register onBack={() => setCurrentView("login")} />
        ) : (
          <Login onBack={() => setCurrentView("register")} />
        )}
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <div className={`container ${isModalOpen ? "blur-content" : ""}`}>
        <div className="dashboard-layout">
          <aside className="sidebar">
            <div className="sidebar-header">
              <h3>{user.role === "admin" ? "Admin Portal" : "User Portal"}</h3>
              <h1 style={{fontSize: '15px', color: '#ff00d4ff'}}>Hello, {user.username}</h1>
            </div>
            <div className="side-nav-links">
              <button className={activeTab === 'dashboard' ? 'active-tab' : ''} onClick={() => setActiveTab('dashboard')}>
                <FaChartPie /> Dashboard
              </button>
              <button className={activeTab === 'list' ? 'active-tab' : ''} onClick={() => setActiveTab('list')}>
                <FaTable /> {user.role === "admin" ? "All Employees" : "My Profile"}
              </button>
            </div>
            <button className='btn-logout-sidebar' onClick={logout}><FaSignOutAlt /> Logout</button>
          </aside>

          <main className="main-content-area">
            {activeTab === 'dashboard' ? (
              <Dashboard 
                dataList={dataList}
                chartType={chartType}
                setChartType={setChartType}
                xAxisLabel={xAxisLabel}
                setXAxisLabel={setXAxisLabel}
                yAxisLabel={yAxisLabel}
                setYAxisLabel={setYAxisLabel}
              />
            ) : (
              <div className="employee-list-view">
                <div className="header-actions">
                  <h3>Records Found ({dataList.length})</h3>
                  <div className="header-btns">
                    <button className='btn btn-pdf' onClick={downloadFullTablePDF}>PDF Report</button>
                    {user.role === "admin" && (
                      <button className='btn btn-add' onClick={() => setAddSection(true)}>Add Employee</button>
                    )}
                  </div>
                </div>
                <div className='tableContainer' style={{ overflowX: 'auto' }}>
                  {dataList.length === 0 ? <p>No records found for your account.</p> : (
                    <table>
                      <thead>
                        <tr>
                          <th>Profile</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Contact</th>
                          <th>Age</th>
                          <th>Location</th>
                          <th>Adhaar</th>
                          <th>Company</th>
                          <th>CTC</th>
                          <th>Position</th>
                          <th>Exp (yrs)</th>
                          <th style={{ width: '180px', textAlign: 'center' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dataList.map((el) => (
                          <tr key={el._id}>
                            <td>
                              {el.image ? (
                                <img src={`http://localhost:1314/uploads/${el.image}`} className="table-img" alt="" style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                              ) : "N/A"}
                            </td>
                            <td>{el.name}</td>
                            <td>{el.email}</td>
                            <td>{el.mobile}</td>
                            <td>{el.age}</td>
                            <td>{el.location}</td>
                            <td>{el.adhar_number}</td>
                            <td>{el.previous_company_name}</td>
                            <td>{el.previous_company_ctc}</td>
                            <td>{el.previous_company_position}</td>
                            <td>{el.experience}</td>
                            <td className="actions-cell">
                              <div style={{ display: 'flex', gap: '5px', justifyContent: 'center' }}>
                                <button className='btn btn-view' onClick={() => handleView(el)}>View</button>
                                {user.role === "admin" && (
                                  <>
                                    <button className='btn btn-edit' onClick={() => handleEdit(el)}>Edit</button>
                                    <button className='btn btn-delete' onClick={() => handleDelete(el._id)}>Delete</button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {viewSection && selectedUser && (
        <div className="basic-form-overlay">
          <div className="view-card">
            <div className="view-header">
              <FaTimes className="close-icon" onClick={handleCloseForm} />
              <h2>Details</h2>
            </div>
            <div className="view-body">
              <div className="view-image-section">
                {selectedUser.image ? (
                  <img src={`http://localhost:1314/uploads/${selectedUser.image}`} alt="Profile" />
                ) : (
                  <div className="view-no-image">No Photo</div>
                )}
              </div>
              <div className="view-details-grid">
                <p><strong>Name:</strong> {selectedUser.name}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Mobile:</strong> {selectedUser.mobile}</p>
                <p><strong>Age:</strong> {selectedUser.age}</p>
                <p><strong>Location:</strong> {selectedUser.location}</p>
                <p><strong>Adhaar:</strong> {selectedUser.adhar_number}</p>
                <p><strong>Company:</strong> {selectedUser.previous_company_name}</p>
                <p><strong>CTC:</strong> {selectedUser.previous_company_ctc}</p>
                <p><strong>Position:</strong> {selectedUser.previous_company_position}</p>
                <p><strong>Experience:</strong> {selectedUser.experience} Years</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {(addSection || editSection) && (
        <div className="basic-form-overlay">
          <FormTable
            handleSubmit={handleFinalSubmit}
            handleOnChange={handleOnChange}
            handleImageUpload={(e) => handleImageUpload(e, editSection)}
            handleclose={handleCloseForm}
            rest={editSection ? formDataEdit : formData}
            isEdit={editSection}
            loading={loading}
          />
        </div>
      )}
    </div>
  );
}

function App() { 
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  ); 
}

export default App;