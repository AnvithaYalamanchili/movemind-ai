
const movingTasks = [
  { title: 'Finalize your apartment', date: 'Week 1', completed: true },
  { title: 'Schedule moving services', date: 'Week 2', completed: true },
  { title: 'Pack your belongings', date: 'Week 3', completed: false },
  { title: 'Set up utilities', date: 'Week 3', completed: false },
]

function MovingPlannerSection() {
  return (
    <section className="py-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 md:grid-cols-2">

        {/* Moving plan preview */}
        <div className="rounded-2xl border border-[#E3EAE5] bg-white p-7 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#596B65]">Your relocation journey</p>
              <h3 className="mt-1 text-xl font-bold text-[#1C302D]">
                Moving checklist
              </h3>
            </div>
            <span className="rounded-full bg-[#EAF2ED] px-3 py-2 text-sm font-semibold text-[#287C70]">
              Preview
            </span>
          </div>

          <div className="mt-7">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium text-[#1C302D]">Your progress</span>
              <span className="font-semibold text-[#287C70]">50%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[#EAF2ED]">
              <div className="h-full w-1/2 rounded-full bg-[#287C70]" />
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {movingTasks.map((task) => (
              <div key={task.title} className="flex items-center gap-4">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    task.completed
                      ? 'bg-[#287C70] text-white'
                      : 'border-2 border-[#B7D2C4] text-transparent'
                  }`}
                >
                  {task.completed ? '✓' : ''}
                </div>

                <div className="flex-1">
                  <p
                    className={`text-sm font-medium ${
                      task.completed
                        ? 'text-[#596B65] line-through'
                        : 'text-[#1C302D]'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="mt-1 text-xs text-[#596B65]">{task.date}</p>
                </div>

                <span className="text-xs text-[#596B65]">
                  {task.completed ? 'Completed' : 'Upcoming'}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-[#F7F8F5] p-4">
            <p className="text-sm font-semibold text-[#164C48]">
              Your next step
            </p>
            <p className="mt-1 text-sm text-[#596B65]">
              Start organizing your belongings and prepare for moving day.
            </p>
          </div>
        </div>

        {/* Left content */}
        <div>
          <span className="inline-block rounded-full bg-[#EAF2ED] px-4 py-2 text-sm font-semibold text-[#287C70]">
            Move with confidence
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-[#1C302D] md:text-5xl">
            Moving to a new place?
            <span className="text-[#287C70]"> We've got a plan for that.</span>
          </h2>

          <p className="mt-6 leading-8 text-[#596B65]">
            A move involves more than finding an apartment.
            Keep your tasks, deadlines, moving expenses, and
            important milestones organized in one place.
          </p>

          <ul className="mt-8 space-y-4 text-[#1C302D]">
            <li>✓ Personalized moving checklists</li>
            <li>✓ Task deadlines and progress tracking</li>
            <li>✓ Moving expense and budget tracking</li>
            <li>✓ One organized relocation timeline</li>
          </ul>

          <a
            href="/register"
            className="mt-9 inline-block rounded-lg bg-[#164C48] px-7 py-4 font-semibold text-white transition hover:bg-[#103C39]"
          >
            Plan Your Move
          </a>
        </div>

      </div>
    </section>
  )
}

export default MovingPlannerSection