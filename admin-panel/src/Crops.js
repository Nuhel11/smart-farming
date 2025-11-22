import React, { useState, useEffect } from 'react';
import './Crops.css';

function Crops({ username, onLogout, activeTab, setActiveTab }) {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCrop, setEditingCrop] = useState(null);
  const [formData, setFormData] = useState({
    cropName: '',
    nitrogen: '',
    nitrogenMeasure: 'kg/ha',
    phosphorus: '',
    phosphorusMeasure: 'kg/ha',
    potassium: '',
    potassiumMeasure: 'kg/ha',
    water: '',
    waterMeasure: 'mm',
    otherNutrients: ''
  });

  useEffect(() => {
    fetchCrops();
  }, []);

  const fetchCrops = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('http://localhost:5000/api/nutrition/all');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch crops: ${response.statusText}`);
      }
      
      const data = await response.json();
      setCrops(data);
    } catch (err) {
      setError(err.message || 'Failed to load crops. Please try again.');
      console.error('Error fetching crops:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      cropName: '',
      nitrogen: '',
      nitrogenMeasure: 'kg/ha',
      phosphorus: '',
      phosphorusMeasure: 'kg/ha',
      potassium: '',
      potassiumMeasure: 'kg/ha',
      water: '',
      waterMeasure: 'mm',
      otherNutrients: ''
    });
    setEditingCrop(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.cropName.trim()) {
      setError('Crop name is required');
      return;
    }

    try {
      const payload = {
        cropName: formData.cropName.trim(),
        nitrogen: parseFloat(formData.nitrogen) || 0,
        nitrogenMeasure: formData.nitrogenMeasure,
        phosphorus: parseFloat(formData.phosphorus) || 0,
        phosphorusMeasure: formData.phosphorusMeasure,
        potassium: parseFloat(formData.potassium) || 0,
        potassiumMeasure: formData.potassiumMeasure,
        water: parseFloat(formData.water) || 0,
        waterMeasure: formData.waterMeasure,
        otherNutrients: formData.otherNutrients.trim() || undefined
      };

      let response;
      if (editingCrop) {
        // Update existing crop
        response = await fetch(`http://localhost:5000/api/nutrition/update/${editingCrop._id || editingCrop.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
      } else {
        // Add new crop
        response = await fetch('http://localhost:5000/api/nutrition/add', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Failed to ${editingCrop ? 'update' : 'add'} crop`);
      }

      resetForm();
      fetchCrops();
    } catch (err) {
      setError(err.message || `Failed to ${editingCrop ? 'update' : 'add'} crop. Please try again.`);
      console.error('Error saving crop:', err);
    }
  };

  const handleEdit = (crop) => {
    setEditingCrop(crop);
    setFormData({
      cropName: crop.cropName || '',
      nitrogen: crop.nitrogen || '',
      nitrogenMeasure: crop.nitrogenMeasure || 'kg/ha',
      phosphorus: crop.phosphorus || '',
      phosphorusMeasure: crop.phosphorusMeasure || 'kg/ha',
      potassium: crop.potassium || '',
      potassiumMeasure: crop.potassiumMeasure || 'kg/ha',
      water: crop.water || '',
      waterMeasure: crop.waterMeasure || 'mm',
      otherNutrients: crop.otherNutrients || ''
    });
    setShowForm(true);
    setError('');
  };

  const handleDelete = async (cropId) => {
    if (!window.confirm('Are you sure you want to delete this crop?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/nutrition/delete/${cropId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete crop');
      }

      fetchCrops();
    } catch (err) {
      setError(err.message || 'Failed to delete crop. Please try again.');
      console.error('Error deleting crop:', err);
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="header-content">
          <h1>Farming AP</h1>
          <div className="header-actions">
            <div className="navigation-tabs">
              <button
                className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                Users
              </button>
              <button
                className={`tab-button ${activeTab === 'crops' ? 'active' : ''}`}
                onClick={() => setActiveTab('crops')}
              >
                Crops
              </button>
            </div>
            <button onClick={onLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="home-main">
        <div className="crops-section">
          <div className="section-header">
            <h2>Crops Management</h2>
            <div className="section-actions">
              <button onClick={fetchCrops} className="refresh-button" disabled={loading}>
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
              <button 
                onClick={() => {
                  resetForm();
                  setShowForm(!showForm);
                }} 
                className="add-button"
              >
                {showForm ? 'Cancel' : 'Add New Crop'}
              </button>
            </div>
          </div>

          {error && (
            <div className="error-message">
              {error}
              <button onClick={() => setError('')} className="close-error">×</button>
            </div>
          )}

          {showForm && (
            <div className="crop-form-container">
              <h3>{editingCrop ? 'Edit Crop' : 'Add New Crop'}</h3>
              <form onSubmit={handleSubmit} className="crop-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="cropName">Crop Name *</label>
                    <input
                      type="text"
                      id="cropName"
                      name="cropName"
                      value={formData.cropName}
                      onChange={handleInputChange}
                      placeholder="e.g., wheat"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="nitrogen">Nitrogen</label>
                    <div className="input-with-measure">
                      <input
                        type="number"
                        id="nitrogen"
                        name="nitrogen"
                        value={formData.nitrogen}
                        onChange={handleInputChange}
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                      <select
                        name="nitrogenMeasure"
                        value={formData.nitrogenMeasure}
                        onChange={handleInputChange}
                      >
                        <option value="kg/ha">kg/ha</option>
                        <option value="g/ha">g/ha</option>
                        <option value="lbs/acre">lbs/acre</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="phosphorus">Phosphorus</label>
                    <div className="input-with-measure">
                      <input
                        type="number"
                        id="phosphorus"
                        name="phosphorus"
                        value={formData.phosphorus}
                        onChange={handleInputChange}
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                      <select
                        name="phosphorusMeasure"
                        value={formData.phosphorusMeasure}
                        onChange={handleInputChange}
                      >
                        <option value="kg/ha">kg/ha</option>
                        <option value="g/ha">g/ha</option>
                        <option value="lbs/acre">lbs/acre</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="potassium">Potassium</label>
                    <div className="input-with-measure">
                      <input
                        type="number"
                        id="potassium"
                        name="potassium"
                        value={formData.potassium}
                        onChange={handleInputChange}
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                      <select
                        name="potassiumMeasure"
                        value={formData.potassiumMeasure}
                        onChange={handleInputChange}
                      >
                        <option value="kg/ha">kg/ha</option>
                        <option value="g/ha">g/ha</option>
                        <option value="lbs/acre">lbs/acre</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="water">Water</label>
                    <div className="input-with-measure">
                      <input
                        type="number"
                        id="water"
                        name="water"
                        value={formData.water}
                        onChange={handleInputChange}
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                      <select
                        name="waterMeasure"
                        value={formData.waterMeasure}
                        onChange={handleInputChange}
                      >
                        <option value="mm">mm</option>
                        <option value="cm">cm</option>
                        <option value="inches">inches</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group full-width">
                    <label htmlFor="otherNutrients">Other Nutrients (Optional)</label>
                    <textarea
                      id="otherNutrients"
                      name="otherNutrients"
                      value={formData.otherNutrients}
                      onChange={handleInputChange}
                      placeholder="Optional additional nutrients info"
                      rows="3"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" onClick={resetForm} className="cancel-button">
                    Cancel
                  </button>
                  <button type="submit" className="submit-button">
                    {editingCrop ? 'Update Crop' : 'Add Crop'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {loading && (
            <div className="loading-message">Loading crops...</div>
          )}

          {!loading && !showForm && (
            <>
              {crops.length === 0 ? (
                <div className="empty-message">No crops found. Click "Add New Crop" to get started.</div>
              ) : (
                <div className="table-container">
                  <table className="crops-table">
                    <thead>
                      <tr>
                        <th>Crop Name</th>
                        <th>Nitrogen</th>
                        <th>Phosphorus</th>
                        <th>Potassium</th>
                        <th>Water</th>
                        <th>Other Nutrients</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {crops.map((crop) => (
                        <tr key={crop._id || crop.id}>
                          <td>{crop.cropName || 'N/A'}</td>
                          <td>{crop.nitrogen} {crop.nitrogenMeasure}</td>
                          <td>{crop.phosphorus} {crop.phosphorusMeasure}</td>
                          <td>{crop.potassium} {crop.potassiumMeasure}</td>
                          <td>{crop.water} {crop.waterMeasure}</td>
                          <td className="other-nutrients-cell">
                            {crop.otherNutrients || '-'}
                          </td>
                          <td className="actions-cell">
                            <button 
                              onClick={() => handleEdit(crop)} 
                              className="edit-button"
                              title="Edit"
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => handleDelete(crop._id || crop.id)} 
                              className="delete-button"
                              title="Delete"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Crops;

