import test from 'node:test'
import assert from 'node:assert/strict'
import { createDemoDay } from '../data/demoDay.js'
import { getAvailability } from './substitutes.js'

test('Helmi sopii aamukäynnille ja häntä suositellaan', () => {
    const day = createDemoDay()

    const employee = day.employees.find(
        (employee) => employee.id === 'helmi'
    )

    const visit = day.visits.find(
        (visit) => visit.id === 'a'
    )

    const result = getAvailability(employee, visit, day.visits)

    assert.equal(result.available, true)
    assert.equal(result.recommended, true)
})

test('Otson työvuoro ei kata iltapäiväkäyntiä', () => {
    const day = createDemoDay()

    const employee = day.employees.find(
        (employee) => employee.id === 'otso'
    )

    const visit = day.visits.find(
        (visit) => visit.id === 'b'
    )

    const result = getAvailability(employee, visit, day.visits)

    assert.equal(result.available, false)
    assert.equal(result.reason, 'Työvuoro päättyy klo 12:00')
})

test('Osittain päällekkäinen käynti estää sijaisuuden', () => {
    const day = createDemoDay()

    const employee = day.employees.find(
        (employee) => employee.id === 'otso'
    )

    const visit = day.visits.find(
        (visit) => visit.id === 'a'
    )

    const otherVisit = {
        id: 'test-visit',
        customerName: 'Koti X',
        start: '10:30',
        end: '11:30',
        assignedEmployeeId: 'otso',
        status: 'scheduled',
    }

    const result = getAvailability(
        employee,
        visit,
        [...day.visits, otherVisit]
    )

    assert.equal(result.available, false)
    assert.match(result.reason, /Koti X/)
})

test('Edellisen käynnin päättymishetkellä alkava käynti sallitaan', () => {
    const day = createDemoDay()

    const employee = day.employees.find(
        (employee) => employee.id === 'otso'
    )

    const visit = day.visits.find(
        (visit) => visit.id === 'a'
    )

    const otherVisit = {
        id: 'test-visit',
        customerName: 'Koti X',
        start: '08:00',
        end: '09:00',
        assignedEmployeeId: 'otso',
        status: 'scheduled',
    }

    const result = getAvailability(
        employee,
        visit,
        [...day.visits, otherVisit]
    )

    assert.equal(result.available, true)
})


test('Tuttu mutta varattu työntekijä ei sovi eikä saa suositusta', () => {
    const day = createDemoDay()

    const employee = day.employees.find(
        (employee) => employee.id === 'helmi'
    )

    const visit = day.visits.find(
        (visit) => visit.id === 'a'
    )

    const otherVisit = {
        id: 'test-visit',
        customerName: 'Koti X',
        start: '10:00',
        end: '12:00',
        assignedEmployeeId: 'helmi',
        status: 'scheduled',
    }

    const result = getAvailability(
        employee,
        visit,
        [...day.visits, otherVisit]
    )

    assert.equal(result.available, false)
    assert.equal(Boolean(result.recommended), false)
    assert.match(result.reason, /Koti X/)
})

test('Poissaoleva työntekijä ei sovi vapaasta työajasta huolimatta', () => {
    const day = createDemoDay()

    const employee = {
        ...day.employees.find((employee) => employee.id === 'otso'),
        isAbsent: true,
    }

    const visit = day.visits.find(
        (visit) => visit.id === 'a'
    )

    const result = getAvailability(employee, visit, day.visits)

    assert.equal(result.available, false)
    assert.equal(result.reason, 'Poissa tänään')
})

test('Liian myöhään alkava työvuoro estää sijaisuuden', () => {
    const day = createDemoDay()

    const employee = {
        ...day.employees.find((employee) => employee.id === 'otso'),
        shiftStart: '09:01',
    }

    const visit = day.visits.find((visit) => visit.id === 'a')
    const result = getAvailability(employee, visit, day.visits)

    assert.equal(result.available, false)
    assert.equal(result.reason, 'Työvuoro alkaa klo 09:01')
})

test('Liian aikaisin päättyvä työvuoro estää sijaisuuden', () => {
    const day = createDemoDay()

    const employee = {
        ...day.employees.find((employee) => employee.id === 'otso'),
        shiftEnd: '10:59',
    }

    const visit = day.visits.find((visit) => visit.id === 'a')
    const result = getAvailability(employee, visit, day.visits)

    assert.equal(result.available, false)
    assert.equal(result.reason, 'Työvuoro päättyy klo 10:59')
})

test('Täsmälleen työvuoron rajoihin mahtuva käynti sallitaan', () => {
    const day = createDemoDay()

    const employee = {
        ...day.employees.find((employee) => employee.id === 'otso'),
        shiftStart: '09:00',
        shiftEnd: '11:00',
    }

    const visit = day.visits.find((visit) => visit.id === 'a')
    const result = getAvailability(employee, visit, day.visits)

    assert.equal(result.available, true)
})