import React, { useState, useEffect } from 'react';
import './Add_Vaccine_Info.css';

const VaccinationTracker = () => {
  const [selectedVaccine, setSelectedVaccine] = useState('');
  const [completedVaccinations, setCompletedVaccinations] = useState([]);
  const [pendingVaccinations, setPendingVaccinations] = useState([]);
  const [birthDate] = useState(new Date('2025-09-29')); // Sample birth date
  const [currentDate, setCurrentDate] = useState(new Date()); // Current date - you can change this for testing
  const [clickedVaccine, setClickedVaccine] = useState(null);

  // WHO Vaccination Schedule based on birth date
  const whoVaccinationSchedule = [
    { name: "BCG (Tuberculosis)", daysAfterBirth: 0, code: "BCG" },
    { name: "Hepatitis B - Birth dose", daysAfterBirth: 0, code: "HEPB-0" },
    { name: "OPV-0 (Polio)", daysAfterBirth: 0, code: "OPV-0" },
    { name: "DTwP-1", daysAfterBirth: 42, code: "DTWP-1" },
    { name: "Hib-1", daysAfterBirth: 42, code: "HIB-1" },
    { name: "Hepatitis B-1", daysAfterBirth: 42, code: "HEPB-1" },
    { name: "IPV-1", daysAfterBirth: 42, code: "IPV-1" },
    { name: "PCV-1", daysAfterBirth: 42, code: "PCV-1" },
    { name: "RV-1 (Rotavirus)", daysAfterBirth: 42, code: "RV-1" },
    { name: "DTwP-2", daysAfterBirth: 70, code: "DTWP-2" },
    { name: "Hib-2", daysAfterBirth: 70, code: "HIB-2" },
    { name: "Hepatitis B-2", daysAfterBirth: 70, code: "HEPB-2" },
    { name: "IPV-2", daysAfterBirth: 70, code: "IPV-2" },
    { name: "PCV-2", daysAfterBirth: 70, code: "PCV-2" },
    { name: "RV-2 (Rotavirus)", daysAfterBirth: 70, code: "RV-2" },
    { name: "DTwP-3", daysAfterBirth: 98, code: "DTWP-3" },
    { name: "Hib-3", daysAfterBirth: 98, code: "HIB-3" },
    { name: "Hepatitis B-3", daysAfterBirth: 98, code: "HEPB-3" },
    { name: "IPV-3", daysAfterBirth: 98, code: "IPV-3" },
    { name: "PCV-3", daysAfterBirth: 98, code: "PCV-3" },
    { name: "RV-3 (Rotavirus)", daysAfterBirth: 98, code: "RV-3" },
    { name: "Measles-1", daysAfterBirth: 270, code: "MEASLES-1" },
    { name: "MMR-1", daysAfterBirth: 270, code: "MMR-1" },
    { name: "Vitamin A-1", daysAfterBirth: 270, code: "VITA-1" },
    { name: "JE-1 (Japanese Encephalitis)", daysAfterBirth: 270, code: "JE-1" },
    { name: "Measles-2", daysAfterBirth: 540, code: "MEASLES-2" },
    { name: "MMR-2", daysAfterBirth: 540, code: "MMR-2" },
    { name: "Vitamin A-2", daysAfterBirth: 540, code: "VITA-2" },
    { name: "JE-2 (Japanese Encephalitis)", daysAfterBirth: 540, code: "JE-2" },
    { name: "DPT Booster-1", daysAfterBirth: 540, code: "DPT-B1" },
    { name: "IPV Booster", daysAfterBirth: 540, code: "IPV-B" },
    { name: "Typhoid Conjugate Vaccine", daysAfterBirth: 540, code: "TYPHOID" }
  ];

  // Calculate due dates for all vaccines
  const calculateVaccineSchedule = () => {
    const schedule = whoVaccinationSchedule.map(vaccine => {
      const dueDate = new Date(birthDate);
      dueDate.setDate(dueDate.getDate() + vaccine.daysAfterBirth);
      return {
        ...vaccine,
        dueDate: dueDate,
        isOverdue: dueDate < currentDate && !completedVaccinations.some(completed => completed.code === vaccine.code),
        isToday: dueDate.toDateString() === currentDate.toDateString(),
        isUpcoming: dueDate > currentDate && dueDate <= new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000)
      };
    });
    return schedule;
  };

  // Initialize vaccination status
  useEffect(() => {
    const schedule = calculateVaccineSchedule();
    const pending = schedule.filter(vaccine => 
      (vaccine.dueDate <= currentDate) && 
      !completedVaccinations.some(completed => completed.code === vaccine.code)
    );
    setPendingVaccinations(pending);
  }, [completedVaccinations, currentDate, birthDate]);

  // Get vaccines due today (for selection)
  const getVaccinesDueToday = () => {
    const schedule = calculateVaccineSchedule();
    return schedule.filter(vaccine => 
      vaccine.dueDate.toDateString() === currentDate.toDateString() &&
      !completedVaccinations.some(completed => completed.code === vaccine.code)
    );
  };

  const handleAddVaccine = () => {
    if (clickedVaccine) {
      const vaccineToAdd = whoVaccinationSchedule.find(v => v.code === clickedVaccine);
      if (vaccineToAdd) {
        const dueDate = new Date(birthDate);
        dueDate.setDate(dueDate.getDate() + vaccineToAdd.daysAfterBirth);
        
        const newCompletedVaccine = {
          id: Date.now(),
          name: vaccineToAdd.name,
          code: vaccineToAdd.code,
          completedDate: new Date().toLocaleDateString(),
          dueDate: dueDate.toLocaleDateString()
        };
        
        setCompletedVaccinations(prev => [...prev, newCompletedVaccine]);
        setSelectedVaccine('');
        setClickedVaccine(null);
      }
    }
  };

  const handleVaccineClick = (vaccineCode) => {
    setClickedVaccine(vaccineCode);
    setSelectedVaccine(vaccineCode);
  };

  const handleDeleteCompleted = (vaccineId) => {
    setCompletedVaccinations(prev => prev.filter(v => v.id !== vaccineId));
  };

  // Function to test with birth date as current date
  const testWithBirthDate = () => {
    setCurrentDate(new Date(birthDate));
    setClickedVaccine(null);
    setSelectedVaccine('');
  };

  // Function to reset to actual current date
  const resetToCurrentDate = () => {
    setCurrentDate(new Date());
    setClickedVaccine(null);
    setSelectedVaccine('');
  };

  const vaccinesDueToday = getVaccinesDueToday();
  const allPending = calculateVaccineSchedule().filter(vaccine => 
    vaccine.dueDate <= currentDate && 
    !completedVaccinations.some(completed => completed.code === vaccine.code)
  );

  return (
    <div className="vaccination-tracker">
      <header className="tracker-header">
        <h1>Vaccination Tracker</h1>
        <p>Keep track of your vaccination schedule according to WHO guidelines</p>
        <div className="date-info">
          <p><strong>Birth Date:</strong> {birthDate.toLocaleDateString()}</p>
          <p><strong>Current Date:</strong> {currentDate.toLocaleDateString()}</p>
          <div className="date-controls">
            <button onClick={testWithBirthDate} className="test-button">
              Test with Birth Date
            </button>
            <button onClick={resetToCurrentDate} className="test-button">
              Reset to Today
            </button>
          </div>
        </div>
      </header>

      <section className="add-vaccination">
        <h2>Add Vaccination for {currentDate.toLocaleDateString()}</h2>
        <div className="today-vaccines">
          <h4>Vaccines due on {currentDate.toLocaleDateString()}:</h4>
          {vaccinesDueToday.length === 0 ? (
            <p className="no-vaccines-today">No vaccines due for this date</p>
          ) : (
            <div className="vaccine-options">
              {vaccinesDueToday.map(vaccine => (
                <div
                  key={vaccine.code}
                  className={`vaccine-option ${clickedVaccine === vaccine.code ? 'selected' : ''} ${vaccine.isToday ? 'today' : ''}`}
                  onClick={() => handleVaccineClick(vaccine.code)}
                >
                  <span className="vaccine-name">{vaccine.name}</span>
                  <span className="vaccine-due">Due: {vaccine.dueDate.toLocaleDateString()}</span>
                  {clickedVaccine === vaccine.code && (
                    <div className="selection-indicator">✓ Selected</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        
        {vaccinesDueToday.length > 0 && (
          <div className="input-group">
            <button 
              onClick={handleAddVaccine} 
              className={`add-button ${!clickedVaccine ? 'disabled' : ''}`}
              disabled={!clickedVaccine}
            >
              + Add Selected Vaccine to Completed
            </button>
          </div>
        )}
        {clickedVaccine && (
          <p className="selection-hint">Click the button above to add the selected vaccine to completed vaccinations</p>
        )}
      </section>

      <hr className="divider" />

      <div className="vaccination-lists">
        <section className="pending-vaccinations">
          <h3>Pending Vaccinations ({allPending.length})</h3>
          {allPending.length === 0 ? (
            <p className="empty-state">No pending vaccinations</p>
          ) : (
            <ul className="vaccination-list">
              {allPending.map(vaccine => (
                <li key={vaccine.code} className={`vaccine-item pending ${vaccine.isOverdue ? 'overdue' : ''} ${vaccine.isToday ? 'today' : ''}`}>
                  <div className="vaccine-info">
                    <span className="vaccine-name">{vaccine.name}</span>
                    <span className="due-date">
                      Due: {vaccine.dueDate.toLocaleDateString()}
                      {vaccine.isOverdue && <span className="overdue-badge">OVERDUE</span>}
                      {vaccine.isToday && <span className="today-badge">TODAY</span>}
                    </span>
                  </div>
                  <div className="vaccine-status">
                    {vaccine.isOverdue && <span className="status-overdue">Missed</span>}
                    {vaccine.isToday && <span className="status-today">Due Today</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="completed-vaccinations">
          <h3>Completed Vaccinations ({completedVaccinations.length})</h3>
          {completedVaccinations.length === 0 ? (
            <p className="empty-state">No completed vaccinations yet.</p>
          ) : (
            <ul className="vaccination-list">
              {completedVaccinations.map(vaccine => (
                <li key={vaccine.id} className="vaccine-item completed">
                  <div className="vaccine-info">
                    <span className="vaccine-name">{vaccine.name}</span>
                    <span className="completion-date">
                      Completed on {vaccine.completedDate} 
                      {vaccine.dueDate && ` (Was due: ${vaccine.dueDate})`}
                    </span>
                  </div>
                  <button 
                    onClick={() => handleDeleteCompleted(vaccine.id)}
                    className="delete-button"
                    title="Remove from completed"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Debug info */}
      <div className="debug-info">
        <strong>Debug Info:</strong> 
        Current Date: {currentDate.toDateString()} | 
        Birth Date: {birthDate.toDateString()} | 
        Clicked Vaccine: {clickedVaccine || 'None'} | 
        Completed: {completedVaccinations.length} |
        All Pending: {allPending.length} |
        Due Today: {vaccinesDueToday.length}
      </div>
    </div>
  );
};

export default VaccinationTracker;




