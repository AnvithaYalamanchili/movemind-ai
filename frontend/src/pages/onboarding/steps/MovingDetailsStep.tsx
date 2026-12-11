
type MovingDetails = {
  movingSituation: string
  currentCity: string
  currentState: string
  destinationCountry: string
  destinationState: string
  destinationCity: string
  preferredNeighborhood: string
  moveInDate: string
  moveInTimeframe: string
}

type MovingDetailsStepProps = {
  data: MovingDetails
  updateData: (updates: Partial<MovingDetails>) => void
  onNext: () => void
}

function MovingDetailsStep({
  data,
  updateData,
  onNext,
}: MovingDetailsStepProps) {
  const movingOptions = [
    'Moving alone',
    'Moving with friends',
    'Moving with my partner',
    'Moving with my family',
  ]

  const timeframeOptions = [
    'Within 1 month',
    'Within 2–3 months',
    'Within 3–6 months',
    'Flexible',
  ]

  const canContinue =
    data.movingSituation !== '' &&
    data.destinationCountry.trim() !== '' &&
    data.destinationState.trim() !== '' &&
    data.destinationCity.trim() !== '' &&
    (data.moveInDate !== '' || data.moveInTimeframe !== '')

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900">
        Tell us about your move
      </h2>

      <p className="mt-2 text-gray-600">
        Let's start with a few details about your relocation.
      </p>

      {/* Moving situation */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          1. What best describes your moving situation?
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {movingOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => updateData({ movingSituation: option })}
              className={`rounded-xl border p-4 text-left transition ${
                data.movingSituation === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Current location */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          2. Where are you currently located?
          <span className="ml-2 text-sm font-normal text-gray-500">
            (Optional)
          </span>
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            value={data.currentCity}
            onChange={(e) => updateData({ currentCity: e.target.value })}
            placeholder="Current city"
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
          />

          <input
            value={data.currentState}
            onChange={(e) => updateData({ currentState: e.target.value })}
            placeholder="State"
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
          />
        </div>
      </div>

      {/* Destination */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          3. Where are you planning to move?
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            value={data.destinationCountry}
            onChange={(e) => updateData({ destinationCountry: e.target.value })}
            placeholder="Country"
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
          />

          <input
            value={data.destinationState}
            onChange={(e) => updateData({ destinationState: e.target.value })}
            placeholder="State"
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
          />

          <input
            value={data.destinationCity}
            onChange={(e) => updateData({ destinationCity: e.target.value })}
            placeholder="City"
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
          />

          <input
            value={data.preferredNeighborhood}
            onChange={(e) => updateData({ preferredNeighborhood: e.target.value })}
            placeholder="Preferred neighborhood (optional)"
            className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
          />
        </div>
      </div>

      {/* Move-in date */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          4. When are you planning to move?
        </label>

        <input
          type="date"
          value={data.moveInDate}
          onChange={(e) =>
            updateData({
              moveInDate: e.target.value,
              moveInTimeframe: '',
            })
          }
          className="w-full rounded-xl border border-gray-200 bg-white p-3 outline-none focus:border-teal-600"
        />

        <p className="my-3 text-sm text-gray-500">Or select a timeframe:</p>

        <div className="grid grid-cols-2 gap-3">
          {timeframeOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() =>
                updateData({
                  moveInTimeframe: option,
                  moveInDate: '',
                })
              }
              className={`rounded-xl border p-3 text-sm transition ${
                data.moveInTimeframe === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 flex justify-end">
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

export default MovingDetailsStep
