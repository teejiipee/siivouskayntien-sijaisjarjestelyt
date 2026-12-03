import { getAvailability } from '../logic/substitutes'

// Näyttää valitun käynnin sijaisvaihtoehdot ja saatavuuden perustelut.
// Käyttäjä voi vahvistaa sijaisen tai kirjata yhteydenottotarpeen, jos sijaista ei löydy.
function SubstitutePanel({
    visit,
    employees,
    visits,
    selectedEmployeeId,
    hasAvailableSubstitute,
    onSelectEmployee,
    onConfirm,
    onContact,
    onBack
}) {


    const candidates = employees.map((employee) => ({
        employee,
        availability: getAvailability(employee, visit, visits),
    }))


    // Sijaislista järjestykseen vapaat ja suositellut ensiksi
    candidates.sort((a, b) => {
        if (a.availability.available !== b.availability.available) {
            return a.availability.available ? -1 : 1
        }

        if (
            Boolean(a.availability.recommended) !==
            Boolean(b.availability.recommended)
        ) {
            return a.availability.recommended ? -1 : 1
        }

        return 0
    })


    return (
        <section className="detail-panel">
            <h2>
                {hasAvailableSubstitute
                    ? 'Valitse sijainen'
                    : 'Ei sopivaa sijaista'}
            </h2>

            <p>
                {visit.customerName}: {visit.start}–{visit.end}
            </p>

            <ul className="candidate-list">
                {candidates.map(({ employee, availability }) => {

                    return (
                        <li key={employee.id}>
                            <label
                                className={`candidate-row ${selectedEmployeeId === employee.id ? 'is-selected' : ''
                                    } ${!hasAvailableSubstitute
                                        ? 'candidate-blocked'
                                        : !availability.available
                                            ? 'is-disabled'
                                            : ''
                                    }`}
                            >
                                {hasAvailableSubstitute && (
                                    <input
                                        type="radio"
                                        name="substitute"
                                        value={employee.id}
                                        checked={selectedEmployeeId === employee.id}
                                        disabled={!availability.available}
                                        onChange={() => onSelectEmployee(employee.id)}
                                        aria-label={employee.name}
                                    />
                                )}

                                <span className="candidate-info">
                                    <span className="candidate-heading">
                                        <strong>{employee.name}</strong>

                                        {availability.recommended && (
                                            <span className="status-badge">Suositeltu</span>
                                        )}
                                    </span>

                                    <span className="candidate-reason">
                                        {availability.reason}
                                    </span>
                                </span>
                            </label>
                        </li>
                    )
                })}
            </ul>

            {hasAvailableSubstitute ? (
                <div className="panel-actions">
                    <button
                        className="button button-primary"
                        onClick={onConfirm}
                        disabled={selectedEmployeeId === null}
                    >
                        Vahvista sijainen
                    </button>
                </div>
            ) : (
                <div className="panel-actions">
                    <p>
                        Kukaan työntekijöistä ei voi hoitaa tätä käyntiä.
                        Asiakkaan kanssa pitää sopia uusi aika.
                    </p>

                    <button
                        className="button button-primary"
                        onClick={onContact}
                    >
                        Merkitse odottamaan yhteydenottoa
                    </button>
                </div>
            )}
            <button
                className="button button-back"
                onClick={onBack}
            >
                Takaisin työntekijöihin
            </button>
        </section>
    )
}

export default SubstitutePanel