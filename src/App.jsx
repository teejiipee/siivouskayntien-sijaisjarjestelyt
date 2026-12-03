import { useState } from 'react'
import { createDemoDay } from './data/demoDay'
import { getAvailability } from './logic/substitutes'
import EmployeeList from './components/EmployeeList'
import VisitList from './components/VisitList'
import SubstitutePanel from './components/SubstitutePanel'
import './App.css'

function App() {

  const [day, setDay] = useState(createDemoDay)
  const [selectedVisitId, setSelectedVisitId] = useState(null)
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null)
  const [message, setMessage] = useState('')


  // Merkitsee valitun työntekijän poissaolevaksi ja vapauttaa hänen käyntinsä
  function markAbsent(employeeId) {
    setMessage('')
    setDay((previousDay) => ({
      ...previousDay,
      employees: previousDay.employees.map((employee) =>
        employee.id === employeeId
          ? { ...employee, isAbsent: true }
          : employee
      ),
      visits: previousDay.visits.map((visit) =>
        visit.assignedEmployeeId === employeeId
          ? {
            ...visit,
            assignedEmployeeId: null,
            status: 'needsSubstitute',
          }
          : visit
      ),
    }))
  }


  // Palauttaa työntekijät ja käynnit alkuperäiseen tilanteeseen.
  function resetDay() {
    setMessage('')
    setDay(createDemoDay())
    setSelectedVisitId(null)
    setSelectedEmployeeId(null)
  }


  const selectedVisit = day.visits.find(
    (visit) => visit.id === selectedVisitId
  )

  // Tarkistetaan onko yhtään tuuraajaa vapaana
  const hasAvailableSubstitute = selectedVisit
    ? day.employees.some((employee) =>
      getAvailability(employee, selectedVisit, day.visits).available
    )
    : false




  // sijaisen vahvistaminen
  function confirmSubstitute() {
    const employee = day.employees.find(
      (employee) => employee.id === selectedEmployeeId
    )

    if (!selectedVisit || !employee) {
      return
    }

    const availability = getAvailability(
      employee,
      selectedVisit,
      day.visits
    )

    if (!availability.available) {
      return
    }

    setDay((previousDay) => ({
      ...previousDay,
      visits: previousDay.visits.map((visit) =>
        visit.id === selectedVisitId
          ? {
            ...visit,
            assignedEmployeeId: selectedEmployeeId,
            status: 'scheduled',
          }
          : visit
      ),
    }))

    setMessage(
      `${employee.name} valittu käynnille ${selectedVisit.customerName}. ` +
      `Asiakkaan aika säilyy ${selectedVisit.start}–${selectedVisit.end}.`
    )

    setSelectedVisitId(null)
    setSelectedEmployeeId(null)
  }



  function markAwaitingContact() {
    if (!selectedVisit || hasAvailableSubstitute) {
      return
    }

    setDay((previousDay) => ({
      ...previousDay,
      visits: previousDay.visits.map((visit) =>
        visit.id === selectedVisitId
          ? { ...visit, status: 'awaitingContact' }
          : visit
      ),
    }))
    setMessage(
      `${selectedVisit.customerName} merkitty odottamaan yhteydenottoa. ` +
      'Sovi asiakkaan kanssa uusi aika. Demo ei lähetä asiakkaalle viestiä.'
    )

    setSelectedVisitId(null)
    setSelectedEmployeeId(null)
  }




  return (
    <main className="app">
      <header className="page-header">
        <div>
          <h1>Päivän työnjohto</h1>
          <p>Tiistai 1.12.2026</p>
        </div>

        <button
          className="button button-outline"
          onClick={resetDay}
        >
          Palauta esimerkkipäivä
        </button>
      </header>

      <div role="status" aria-live="polite">
        {message && (
          <p className="feedback-message">{message}</p>
        )}
      </div>

      <div className="day-layout">
        <div>
          <VisitList
            visits={day.visits}
            employees={day.employees}
            selectedVisitId={selectedVisitId}
            onSelectVisit={(visitId) => {
              setSelectedVisitId(visitId)
              setSelectedEmployeeId(null)
              setMessage('')
            }}
          />

          {day.employees.some((employee) => employee.isAbsent) && (
            <section className="employee-summary">
              <h3>Työntekijät</h3>

              <ul>
                {day.employees.map((employee) => (
                  <li key={employee.id}>
                    {employee.name}
                    {employee.isAbsent && ' · Poissa'}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {selectedVisit ? (
          <SubstitutePanel
            visit={selectedVisit}
            employees={day.employees}
            visits={day.visits}
            selectedEmployeeId={selectedEmployeeId}
            hasAvailableSubstitute={hasAvailableSubstitute}
            onSelectEmployee={setSelectedEmployeeId}
            onConfirm={confirmSubstitute}
            onContact={markAwaitingContact}
            onBack={() => {
              setSelectedVisitId(null)
              setSelectedEmployeeId(null)
            }}
          />
        ) : (
          <EmployeeList
            employees={day.employees}
            onAbsent={markAbsent}
          />
        )}
      </div>
      <footer className="page-footer">
        Minidemo · Kaikki tiedot ovat kuvitteellisia.
        Siirtymäaikoja ei huomioida.
      </footer>
    </main>
  )
}

export default App