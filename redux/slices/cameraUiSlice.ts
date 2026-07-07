import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CameraUiState {
  photoTaken: boolean
}

const initialState: CameraUiState = {
  photoTaken: false,
}

const cameraUiSlice = createSlice({
  name: 'cameraUi',
  initialState,
  reducers: {
    setPhotoTaken: (state, action: PayloadAction<boolean>) => {
      state.photoTaken = action.payload
    },
  },
})

export const { setPhotoTaken } = cameraUiSlice.actions
export default cameraUiSlice.reducer
