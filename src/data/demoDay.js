// Työntekijöiden yhden esimerkkipäivän kovakoodatut tiedot demoa varten.
export function createDemoDay() {
  return {
    employees: [
      { id: 'kerttu', name: 'Kerttu', shiftStart: '08:00', shiftEnd: '16:00', isAbsent: false, history: {} },
      { id: 'helmi', name: 'Helmi', shiftStart: '08:00', shiftEnd: '16:00', isAbsent: false, history: { 'home-a': 2 } },
      { id: 'otso', name: 'Otso', shiftStart: '08:00', shiftEnd: '12:00', isAbsent: false, history: {} },
      { id: 'vilma', name: 'Vilma', shiftStart: '08:00', shiftEnd: '16:00', isAbsent: false, history: {} },
    ],
    
    visits: [
      { id: 'a', customerId: 'home-a', customerName: 'Koti A', start: '09:00', end: '11:00', assignedEmployeeId: 'kerttu', status: 'scheduled' },
      { id: 'd', customerId: 'home-d', customerName: 'Koti D', start: '09:00', end: '11:30', assignedEmployeeId: 'vilma', status: 'scheduled' },
      { id: 'c', customerId: 'home-c', customerName: 'Koti C', start: '12:30', end: '15:30', assignedEmployeeId: 'helmi', status: 'scheduled' },
      { id: 'b', customerId: 'home-b', customerName: 'Koti B', start: '13:00', end: '15:00', assignedEmployeeId: 'kerttu', status: 'scheduled' },
      { id: 'e', customerId: 'home-e', customerName: 'Koti E', start: '13:00', end: '15:00', assignedEmployeeId: 'vilma', status: 'scheduled' },
    ],
  };
}