// منطق مهام نقي (Pure Logic) تستخدمه واجهة React/Next.
// مهمة: { id, title, done }
export function addTask(tasks, title) {
  return tasks; // TODO: أضف مهمة جديدة بمعرّف فريد، وارفض العنوان الفارغ
}
export function toggleTask(tasks, id) {
  return tasks; // TODO: اقلب done للمهمة المطلوبة دون تعديل الأصل
}
export function filterTasks(tasks, filter) {
  return tasks; // TODO: filter واحد من all | active | done
}
export function taskStats(tasks) {
  return { total: 0, done: 0, active: 0 }; // TODO
}
