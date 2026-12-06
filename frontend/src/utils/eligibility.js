export function getEligibility(student, drive, now = new Date('2026-12-06')) {
  const reasons = []
  if (!drive.departments.includes(student.department)) reasons.push('Department is not eligible')
  if (student.cgpa < drive.minCgpa) reasons.push(`CGPA must be ${drive.minCgpa}+`)
  if (student.backlogs > 0) reasons.push('Active backlogs are not allowed')
  if (new Date(drive.deadline) < now) reasons.push('Application deadline has passed')
  return { eligible: reasons.length === 0, reasons }
}
