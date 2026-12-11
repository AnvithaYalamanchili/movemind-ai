
type LifestyleData = {
  amenities: string[]
  commutePreference: string
  hasPets: string
}

type LifestylePreferencesStepProps = {
  data: LifestyleData
  updateData: (updates: Partial<LifestyleData>) => void
  onNext: () => void
  onBack: () => void
  isSubmitting: boolean
}

function LifestylePreferencesStep({
  data,
  updateData,
  onNext,
  onBack,
  isSubmitting,
}: LifestylePreferencesStepProps) {
  const amenityOptions = [
    'Parking',
    'In-unit laundry',
    'Gym',
    'Swimming pool',
    'Pet-friendly',
    'Balcony',
    'Public transportation nearby',
    'Nearby grocery stores',
    'Furnished apartment',
    'Gated community',
  ]

  const commuteOptions = [
    'Near my workplace',
    'Near my university',
    'Near public transportation',
    'No specific preference',
  ]

  const petOptions = [
    'Yes',
    'No',
    'Planning to get one',
  ]

  const toggleAmenity = (amenity: string) => {
    const updatedAmenities = data.amenities.includes(amenity)
      ? data.amenities.filter((item) => item !== amenity)
      : [...data.amenities, amenity]

    updateData({ amenities: updatedAmenities })
  }

  const canContinue =
    data.commutePreference !== '' &&
    data.hasPets !== ''

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900">
        Let's understand your lifestyle
      </h2>

      <p className="mt-2 text-gray-600">
        Select the features and preferences that matter most to you.
      </p>

      {/* Amenities */}
      <div className="mt-8">
        <label className="mb-2 block font-medium text-gray-900">
          1. What features are important to you?
        </label>

        <p className="mb-4 text-sm text-gray-500">
          Select all that apply. You can skip this question.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {amenityOptions.map((amenity) => {
            const selected = data.amenities.includes(amenity)

            return (
              <button
                key={amenity}
                type="button"
                onClick={() => toggleAmenity(amenity)}
                className={`rounded-xl border p-3 text-left transition ${
                  selected
                    ? 'border-teal-700 bg-teal-50 text-teal-800'
                    : 'border-gray-200 bg-white hover:border-teal-400'
                }`}
              >
                <span className="mr-2">
                  {selected ? '✓' : '+'}
                </span>
                {amenity}
              </button>
            )
          })}
        </div>
      </div>

      {/* Commute preference */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          2. What is your preferred commute?
        </label>

        <div className="grid grid-cols-1 gap-3">
          {commuteOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => updateData({ commutePreference: option })}
              className={`rounded-xl border p-4 text-left transition ${
                data.commutePreference === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Pets */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          3. Do you have pets?
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {petOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => updateData({ hasPets: option })}
              className={`rounded-xl border p-3 transition ${
                data.hasPets === option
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
          disabled={isSubmitting}
          className="rounded-xl border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-50 disabled:opacity-40"
        >
          Back
        </button>

        <button
          type="button"
          disabled={!canContinue || isSubmitting}
          onClick={onNext}
          className="rounded-xl bg-teal-700 px-8 py-3 font-medium text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? 'Saving...' : 'Continue'}
        </button>
      </div>
    </div>
  )
}

export default LifestylePreferencesStep
