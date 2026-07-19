import { collection, doc, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore'
import { db } from '../firebase'
import type { StudentDoc } from '../types/game'

export const STUDENTS_COLLECTION = 'students'

export function studentDocId(riderName: string, house: string): string {
  const raw = `${riderName}_${house}`.toLowerCase()
  return raw.replace(/[^a-z0-9_]/g, '_').slice(0, 100)
}

export async function writeStudentDoc(data: StudentDoc): Promise<void> {
  if (!db) return
  try {
    const id = studentDocId(data.riderName, data.house)
    await setDoc(doc(db, STUDENTS_COLLECTION, id), data, { merge: true })
  } catch (err) {
    console.warn('[Dragonstone] Failed to sync progress to Firestore:', err)
  }
}

export function subscribeToStudents(onChange: (students: (StudentDoc & { id: string })[]) => void): Unsubscribe | null {
  if (!db) return null
  return onSnapshot(collection(db, STUDENTS_COLLECTION), (snapshot) => {
    const students = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as StudentDoc) }))
    onChange(students)
  })
}
