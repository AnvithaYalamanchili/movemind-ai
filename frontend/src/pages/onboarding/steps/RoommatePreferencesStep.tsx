
type RoommateData = {
  roommateSearchPreference: string
  roommateLifestylePreferences: string[]
}

type RoommatePreferencesStepProps = {
  data: RoommateData
  updateData: (updates: Partial<RoommateData>) => void
  onNext: () => void
  onBack: () => void
  isSubmitting:boolean
}

function RoommatePreferencesStep({
  data,
  updateData,
  onNext,
  onBack,
  isSubmitting,
}: RoommatePreferencesStepProps) {
  const searchOptions = [
    {
      value: 'FIND_INDIVIDUALS',
      title: 'Find individual roommates',
      description: 'Connect with people who are also looking for roommates.',
    },
    {
      value: 'JOIN_GROUP',
      title: 'Join an existing roommate group',
      description: 'Explore groups that have an available room or vacancy.',
    },
    {
      value: 'CREATE_GROUP',
      title: 'Create a group with friends',
      description: 'Start a group with your friends and find additional roommates.',
    },
    {
      value: 'ENOUGH_ROOMMATES',
      title: 'I already have enough roommates',
      description: 'I have my group and am ready to look for an apartment.',
    },
    {
      value: 'NOT_INTERESTED',
      title: 'Not interested right now',
      description: 'I prefer to search for accommodation independently.',
    },
  ]

  const lifestyleOptions = [
    'Clean and organized',
    'Early bird',
    'Night owl',
    'Non-smoker',
    'Occasionally social',
    'Quiet environment',
    'Work or study from home',
    'Shares household responsibilities',
  ]

  const togglePreference = (preference: string) => {
    const updatedPreferences =
      data.roommateLifestylePreferences.includes(preference)
        ? data.roommateLifestylePreferences.filter(
            (item) => item !== preference
          )
        : [...data.roommateLifestylePreferences, preference]

    updateData({
      roommateLifestylePreferences: updatedPreferences,
    })
  }

  const isInterested =
    data.roommateSearchPreference !== '' &&
    data.roommateSearchPreference !== 'NOT_INTERESTED' &&
    data.roommateSearchPreference !== 'ENOUGH_ROOMMATES'

  const canContinue = data.roommateSearchPreference !== ''

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900">
        Let's find your roommate match
      </h2>

      <p className="mt-2 text-gray-600">
        Tell us how you would like to find or organize your roommate group.
      </p>

      {/* Roommate search preference */}
      <div className="mt-8">
        <label className="mb-4 block font-medium text-gray-900">
          1. How would you like to find roommates?
        </label>

        <div className="space-y-3">
          {searchOptions.map((option) => {
            const selected =
              data.roommateSearchPreference === option.value

            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  updateData({
                    roommateSearchPreference: option.value,
                  })
                }
                className={`w-full rounded-xl border p-4 text-left transition ${
                  selected
                    ? 'border-teal-700 bg-teal-50'
                    : 'border-gray-200 hover:border-teal-400'
                }`}
              >
                <span
                  className={`font-medium ${
                    selected ? 'text-teal-800' : 'text-gray-900'
                  }`}
                >
                  {option.title}
                </span>

                <p className="mt-1 text-sm text-gray-500">
                  {option.description}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Roommate lifestyle preferences */}
      {isInterested && (
        <div className="mt-8">
          <label className="mb-2 block font-medium text-gray-900">
            2. What kind of roommate would you prefer?
          </label>

          <p className="mb-4 text-sm text-gray-500">
            Select any preferences that matter to you. This question is optional.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {lifestyleOptions.map((preference) => {
              const selected =
                data.roommateLifestylePreferences.includes(preference)

              return (
                <button
                  key={preference}
                  type="button"
                  onClick={() => togglePreference(preference)}
                  className={`rounded-xl border p-3 text-left transition ${
                    selected
                      ? 'border-teal-700 bg-teal-50 text-teal-800'
                      : 'border-gray-200 hover:border-teal-400'
                  }`}
                >
                  <span className="mr-2">
                    {selected ? '✓' : '+'}
                  </span>
                  {preference}
                </button>
              )
            })}
          </div>
        </div>
      )}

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

export default RoommatePreferencesStep
