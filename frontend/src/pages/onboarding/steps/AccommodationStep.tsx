
type AccommodationData = {
  accommodationType: string
  bedrooms: string
  bathrooms: string
  furnishingPreference: string
}

type AccommodationStepProps = {
  data: AccommodationData
  updateData: (updates: Partial<AccommodationData>) => void
  onNext: () => void
  onBack: () => void
}

function AccommodationStep({
  data,
  updateData,
  onNext,
  onBack,
}: AccommodationStepProps) {
  const accommodationOptions = [
    'Entire apartment',
    'Shared apartment with roommates',
    'Private room in an existing shared apartment',
    'Not sure yet',
  ]

  const bedroomOptions = [
    'Studio',
    '1 bedroom',
    '2 bedrooms',
    '3 bedrooms',
    '4+ bedrooms',
    'Flexible',
  ]

  const bathroomOptions = [
    '1',
    '1.5',
    '2',
    '2+',
    'Flexible',
  ]

  const furnishingOptions = [
    'Furnished',
    'Unfurnished',
    'Either',
  ]

  const canContinue =
    data.accommodationType !== '' &&
    data.bedrooms !== '' &&
    data.bathrooms !== '' &&
    data.furnishingPreference !== ''

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900">
        What kind of home are you looking for?
      </h2>

      <p className="mt-2 text-gray-600">
        Tell us your accommodation preferences so we can find suitable options.
      </p>

      {/* Accommodation type */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          1. What type of accommodation are you looking for?
        </label>

        <div className="grid grid-cols-1 gap-3">
          {accommodationOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => updateData({ accommodationType: option })}
              className={`rounded-xl border p-4 text-left transition ${
                data.accommodationType === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Bedrooms */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          2. How many bedrooms do you need?
        </label>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {bedroomOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => updateData({ bedrooms: option })}
              className={`rounded-xl border p-3 transition ${
                data.bedrooms === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          3. How many bathrooms would you prefer?
        </label>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {bathroomOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => updateData({ bathrooms: option })}
              className={`rounded-xl border p-3 transition ${
                data.bathrooms === option
                  ? 'border-teal-700 bg-teal-50 text-teal-800'
                  : 'border-gray-200 bg-white hover:border-teal-400'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Furnishing */}
      <div className="mt-8">
        <label className="mb-3 block font-medium text-gray-900">
          4. Do you prefer a furnished or unfurnished apartment?
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {furnishingOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() =>
                updateData({ furnishingPreference: option })
              }
              className={`rounded-xl border p-3 transition ${
                data.furnishingPreference === option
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

export default AccommodationStep