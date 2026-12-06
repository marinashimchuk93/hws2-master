const initState = {
  themeId: 1,
}

type InitStateType = typeof initState

export const themeReducer = (state: InitStateType = initState, action: ChangeThemeIdActionType): InitStateType => {
  switch (action.type) {
    case 'SET_THEME_ID': {
      return {...state, themeId: action.id}
    }

    default:
      return state
  }
}

type ChangeThemeIdActionType = {
  type: 'SET_THEME_ID',
  id: number
}

export const changeThemeId = (id: number): ChangeThemeIdActionType => ({
  type: 'SET_THEME_ID',
  id
})
