'use client'

import React, { use } from 'react'
import { Provider } from 'react-redux'
import { store } from '@store/index'

const ReduxProviders = ({ children }: { children: React.ReactNode }) => {
    return (
        <Provider store={store}>
            {children}
        </Provider>
    )
}

export default ReduxProviders