// Näyttää työntekijöiden työajat ja poissaolot.
// Käyttäjä voi merkitä työntekijän poissaolevaksi.
// Korostetaan Kertun valintaa demoa varten
function EmployeeList({ employees, onAbsent }) {

    const hasAbsences = employees.some(
        (employee) => employee.isAbsent
    )

    return (
        <section className="detail-panel">
            <h2>Työntekijät</h2>

            <p className="panel-description">
                {hasAbsences
                    ? 'Valitse sijaisen tarvitseva käynti päivän listalta tai merkitse toinen poissaolo.'
                    : 'Kerttu ilmoitti poissaolosta. Merkitse poissaolo aloittaaksesi.'}
            </p>

            <ul>
                {employees.map((employee) => (
                    <li key={employee.id} className="employee-row">
                        <div>
                            <h3>{employee.name}</h3>
                            <p>
                                {employee.shiftStart}–{employee.shiftEnd}
                            </p>
                        </div>

                        {employee.isAbsent ? (
                            <span>Poissa tänään</span>
                        ) : (
                            <button
                                className={`button ${!hasAbsences && employee.id === 'kerttu'
                                        ? 'button-primary'
                                        : 'button-outline'
                                    }`}
                                onClick={() => onAbsent(employee.id)}
                            >
                                Merkitse poissaolo
                            </button>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default EmployeeList