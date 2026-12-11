
type BudgetData = {
  minimumBudget: string
  maximumBudget: string
  budgetType: string
  utilitiesPreference: string
}

type BudgetStepProps = {
  data: BudgetData
  updateData: (updates: Partial<BudgetData>) => void
  onNext: () => void
  onBack: () => void
}

function BudgetStep({
  data,
  updateData,
  onNext,
  onBack,
}: BudgetStepProps) {
  const canContinue =
    data.minimumBudget !== '' &&
    data.maximumBudget !== '' &&
    Number(data.minimumBudget) > 0 &&
    Number(data.maximumBudget) >= Number(data.minimumBudget) &&
    data.budgetType !== '' &&
    data.utilitiesPreference !== ''

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900">
        Let's talk about your budget
      </h2>

      <p className="mt-2 text-gray-600">
        Set a comfortable monthly housing budget. This helps us find options
        within your price range.
      </p>

      {/* Budget type */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          1. What does this budget represent?
        </label>

        <div className="grid grid-cols-1 gap-3">
          {[
            'Individual monthly budget',
            'Total household/group budget',
          ].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => updateData({ budgetType: option })}
              className={`rounded-xl border p-4 text-left transition ${
                data.budgetType === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Minimum and maximum budget */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          2. What is your monthly housing budget?
        </label>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm text-gray-500">
              Minimum ($)
            </label>
            <input
              type="number"
              min="0"
              value={data.minimumBudget}
              onChange={(e) =>
                updateData({ minimumBudget: e.target.value })
              }
              placeholder="800"
              className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-500">
              Maximum ($)
            </label>
            <input
              type="number"
              min="0"
              value={data.maximumBudget}
              onChange={(e) =>
                updateData({ maximumBudget: e.target.value })
              }
              placeholder="1500"
              className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
            />
          </div>
        </div>

        {data.minimumBudget !== '' &&
          data.maximumBudget !== '' &&
          Number(data.maximumBudget) < Number(data.minimumBudget) && (
            <p className="mt-2 text-sm text-red-600">
              Maximum budget must be greater than or equal to minimum budget.
            </p>
          )}
      </div>

      {/* Utilities */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          3. Should your budget include utilities?
        </label>

        <div className="grid grid-cols-1 gap-3">
          {[
            'Yes, include utilities',
            'No, rent only',
            'No preference',
          ].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() =>
                updateData({ utilitiesPreference: option })
              }
              className={`rounded-xl border p-4 text-left transition ${
                data.utilitiesPreference === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-10 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-50"
        >
          Back
        </button>

        <button
          type="button"
          disabled={!canContinue}
          onClick={onNext}
          className="rounded-xl bg-teal-700 px-8 py-3 font-medium text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue
        </button>
      </div>
    </div>
  )
}

export default BudgetStep
