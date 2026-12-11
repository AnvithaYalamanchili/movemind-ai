
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import MovingDetailsStep from './steps/MovingDetailsStep'
import AccommodationStep from './steps/AccommodationStep'
import BudgetStep from './steps/BudgetStep'
import LifestylePreferencesStep from './steps/LifestylePreferencesStep'
import RoommatePreferencesStep from './steps/RoommatePreferencesStep'

export type OnboardingData = {
  // Step 1: Moving details
  movingSituation: string
  currentCity: string
  currentState: string
  destinationCountry: string
  destinationState: string
  destinationCity: string
  preferredNeighborhood: string
  moveInDate: string
  moveInTimeframe: string

  // Step 2: Accommodation
  accommodationType: string
  bedrooms: string
  bathrooms: string
  furnishingPreference: string

  // Step 3: Budget
  minimumBudget: string
  maximumBudget: string
  budgetType: string
  utilitiesPreference: string

  // Step 4: Lifestyle preferences
  amenities: string[]
  commutePreference: string
  hasPets: string

  // Step 5: Roommate preferences
  roommateSearchPreference: string
  roommateLifestylePreferences: string[]
}

function RenterOnboardingPage() {
  const navigate = useNavigate()

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const [onboardingData, setOnboardingData] =
    useState<OnboardingData>({
      // Step 1
      movingSituation: '',
      currentCity: '',
      currentState: '',
      destinationCountry: '',
      destinationState: '',
      destinationCity: '',
      preferredNeighborhood: '',
      moveInDate: '',
      moveInTimeframe: '',

      // Step 2
      accommodationType: '',
      bedrooms: '',
      bathrooms: '',
      furnishingPreference: '',

      // Step 3
      minimumBudget: '',
      maximumBudget: '',
      budgetType: '',
      utilitiesPreference: '',

      // Step 4
      amenities: [],
      commutePreference: '',
      hasPets: '',

      // Step 5
      roommateSearchPreference: '',
      roommateLifestylePreferences: [],
    })

  // Update onboarding answers without losing previous answers
  const updateData = (updates: Partial<OnboardingData>) => {
    setOnboardingData((previousData) => ({
      ...previousData,
      ...updates,
    }))
  }

  // Determine whether the user needs roommate onboarding
  const shouldShowRoommateStep = [
    'Shared apartment with roommates',
    'Private room in an existing shared apartment',
    'Not sure yet',
  ].includes(onboardingData.accommodationType)

  // Total steps depend on accommodation selection
  const totalSteps = shouldShowRoommateStep ? 5 : 4

  // Save onboarding data to the backend
  const handleSubmit = async () => {
    if (isSubmitting) return

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const token = localStorage.getItem('accessToken')

      if (!token) {
        throw new Error(
          'Please log in again. Authentication token not found.'
        )
      }

      const response = await fetch(
        'http://localhost:8082/api/v1/users/onboarding',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...onboardingData,
            moveInDate: onboardingData.moveInDate || null,
          }),
        }
      )

      if (!response.ok) {
        throw new Error(
          'Failed to save onboarding. Please try again.'
        )
      }

      const result = await response.json()

      console.log('Onboarding saved successfully:', result)

      // Navigate to dashboard after successful saving
      navigate('/dashboard', { replace: true })

    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  // Navigate forward
  const handleNext = () => {
    if (isSubmitting) return

    if (currentStep === totalSteps) {
      handleSubmit()
      return
    }

    setCurrentStep((previousStep) => {
      return Math.min(totalSteps, previousStep + 1)
    })
  }

  // Navigate backward
  const handleBack = () => {
    setCurrentStep((previousStep) => {
      return Math.max(1, previousStep - 1)
    })
  }

  const progressStep = Math.min(currentStep, totalSteps)

  const progressPercentage = Math.round(
    (progressStep / totalSteps) * 100
  )

  return (
    <div className="min-h-screen bg-[#F7F8F5] px-6 py-12">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <p className="text-sm font-medium text-teal-700">
          MOVEMIND AI · GETTING STARTED
        </p>

        <h1 className="mt-4 text-3xl font-semibold text-gray-900">
          Let's personalize your move
        </h1>

        <p className="mt-2 text-gray-600">
          Answer a few questions to help us find the right options for you.
        </p>

        {/* Progress */}
        <div className="mt-8">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-medium text-gray-700">
              Step {currentStep} of {totalSteps}
            </span>

            <span className="text-gray-500">
              {progressPercentage}% completed
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-teal-700 transition-all duration-300"
              style={{
                width: `${progressPercentage}%`,
              }}
            />
          </div>
        </div>

        {/* Onboarding Content */}
        <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

          {/* Submission error */}
          {submitError && (
            <div
              role="alert"
              className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {submitError}
            </div>
          )}

          {/* Step 1: Moving Details */}
          {currentStep === 1 && (
            <MovingDetailsStep
              data={onboardingData}
              updateData={updateData}
              onNext={handleNext}
            />
          )}

          {/* Step 2: Accommodation */}
          {currentStep === 2 && (
            <AccommodationStep
              data={onboardingData}
              updateData={updateData}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}

          {/* Step 3: Budget */}
          {currentStep === 3 && (
            <BudgetStep
              data={onboardingData}
              updateData={updateData}
              onNext={handleNext}
              onBack={handleBack}
            />
          )}

          {/* Step 4: Lifestyle Preferences */}
          {currentStep === 4 && (
            <LifestylePreferencesStep
              data={onboardingData}
              updateData={updateData}
              onNext={handleNext}
              onBack={handleBack}
              isSubmitting={isSubmitting}
            />
          )}

          {/* Step 5: Roommate Preferences */}
          {currentStep === 5 && shouldShowRoommateStep && (
            <RoommatePreferencesStep
              data={onboardingData}
              updateData={updateData}
              onNext={handleNext}
              onBack={handleBack}
              isSubmitting={isSubmitting}
            />
          )}

        </div>
      </div>
    </div>
  )
}

export default RenterOnboardingPage
