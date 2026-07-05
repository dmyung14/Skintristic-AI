import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface AnalysisState {
  mostProbableRace: string | null
  mostProbableAge: string | null
  mostProbableGender: string | null
  mostProbableRacePercentage: number | null
  mostProbableAgePercentage: number | null
  mostProbableGenderPercentage: number | null
  raceScores: Record<string, number> | null
  ageScores: Record<string, number> | null
  genderScores: Record<string, number> | null
}

const initialState: AnalysisState = {
  mostProbableRace: null,
  mostProbableAge: null,
  mostProbableGender: null,
  mostProbableRacePercentage: null,
  mostProbableAgePercentage: null,
  mostProbableGenderPercentage: null,
  raceScores: null,
  ageScores: null,
  genderScores: null,
}

interface AnalysisPayload {
  race: Record<string, number>
  age: Record<string, number>
  gender: Record<string, number>
}

const getTopEntry = (scores: Record<string, number>): [string, number] =>
  Object.entries(scores).sort(([, a], [, b]) => b - a)[0]

const analysisSlice = createSlice({
  name: 'analysis',
  initialState,
  reducers: {
    setAnalysis: (state, action: PayloadAction<AnalysisPayload>) => {
      const [raceKey, raceValue] = getTopEntry(action.payload.race)
      const [ageKey, ageValue] = getTopEntry(action.payload.age)
      const [genderKey, genderValue] = getTopEntry(action.payload.gender)

      state.mostProbableRace = raceKey
      state.mostProbableAge = ageKey
      state.mostProbableGender = genderKey
      state.mostProbableRacePercentage = Math.round(raceValue * 100)
      state.mostProbableAgePercentage = Math.round(ageValue * 100)
      state.mostProbableGenderPercentage = Math.round(genderValue * 100)
      state.raceScores = action.payload.race
      state.ageScores = action.payload.age
      state.genderScores = action.payload.gender
    },
    restoreAnalysis: (_state, action: PayloadAction<AnalysisState>) => action.payload,
  },
})

export const { setAnalysis, restoreAnalysis } = analysisSlice.actions
export default analysisSlice.reducer
