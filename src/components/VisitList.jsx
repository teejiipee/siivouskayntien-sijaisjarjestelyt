
// Näyttää päivän käynnit, niiden työntekijät ja käsittelytilat.
// Kokoaa yhteen sijais- ja yhteydenottotarpeet sekä mahdollistaa käynnin valitsemisen sijaisvalintaan.

function VisitList({ visits, employees, selectedVisitId, onSelectVisit }) {

    const needsSubstituteCount = visits.filter(
        (visit) => visit.status === 'needsSubstitute'
    ).length

    const awaitingContactCount = visits.filter(
        (visit) => visit.status === 'awaitingContact'
    ).length

    return (
        <section>
            <h2>Päivän käynnit</h2>

            <p>
                {needsSubstituteCount > 0
                    ? `${needsSubstituteCount} ${needsSubstituteCount === 1
                        ? 'käynti tarvitsee'
                        : 'käyntiä tarvitsee'
                    } sijaisen`
                    : awaitingContactCount > 0
                        ? 'Sijaisjärjestelyt käsitelty'
                        : 'Kaikilla käynneillä on tekijä'}
            </p>

            {awaitingContactCount > 0 && (
                <p>
                    {awaitingContactCount}{' '}
                    {awaitingContactCount === 1
                        ? 'käynti odottaa'
                        : 'käyntiä odottaa'} yhteydenottoa asiakkaaseen.
                </p>
            )}

            <ul className="visit-list">
                {visits.map((visit) => {
                    const employee = employees.find(
                        (employee) => employee.id === visit.assignedEmployeeId
                    )

                    const content = (
                        <>
                            <span className="visit-time">
                                {visit.start}–{visit.end}
                            </span>

                            <span className="visit-home">
                                {visit.customerName}
                            </span>

                            <span className="visit-assignment">
                                {visit.status === 'awaitingContact' ? (
                                    <span className="status-badge status-pending">
                                        Odottaa yhteydenottoa asiakkaaseen
                                    </span>
                                ) : employee ? (
                                    <span>{employee.name}</span>
                                ) : (
                                    <span className="status-badge">
                                        Tarvitsee sijaisen
                                    </span>
                                )}
                            </span>
                        </>
                    )

                    return (
                        <li key={visit.id}>
                            {visit.status === 'needsSubstitute' ? (
                                <button
                                    className={`visit-row visit-button ${selectedVisitId === visit.id ? 'is-selected' : ''
                                        }`}
                                    onClick={() => onSelectVisit(visit.id)}
                                    aria-pressed={selectedVisitId === visit.id}
                                >
                                    {content}
                                </button>
                            ) : (
                                <div className="visit-row">
                                    {content}
                                </div>
                            )}
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}

export default VisitList