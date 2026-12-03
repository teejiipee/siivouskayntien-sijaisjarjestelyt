// Tarkistaa työntekijän saatavuuden poissaolon, työajan ja päällekkäisten käyntien perusteella.
// Palauttaa saatavuuden ja perustelun sekä suosittelee sopivaa työntekijää, joka tuntee kohteen ennestään.

export function getAvailability(employee, visit, visits) {
    if (employee.isAbsent) {
        return { available: false, reason: 'Poissa tänään' }
    }

    if (employee.shiftStart > visit.start) {
        return {
            available: false,
            reason: `Työvuoro alkaa klo ${employee.shiftStart}`,
        }
    }

    if (employee.shiftEnd < visit.end) {
        return {
            available: false,
            reason: `Työvuoro päättyy klo ${employee.shiftEnd}`,
        }
    }

    const overlappingVisit = visits.find((otherVisit) =>
        otherVisit.id !== visit.id &&
        otherVisit.assignedEmployeeId === employee.id &&
        otherVisit.start < visit.end &&
        otherVisit.end > visit.start
    )

    if (overlappingVisit) {
        return {
            available: false,
            reason: `Päällekkäinen käynti: ${overlappingVisit.customerName} klo ${overlappingVisit.start}–${overlappingVisit.end}`,
        }
    }

    const previousVisits = employee.history[visit.customerId] ?? 0

    if (previousVisits > 0) {
        return {
            available: true,
            reason: `Käynyt tässä kodissa aiemmin ${previousVisits} kertaa`,
            recommended: true,
        }
    }

    return {
        available: true,
        reason: 'Vapaa koko käynnin ajan',
        recommended: false,
    }
}