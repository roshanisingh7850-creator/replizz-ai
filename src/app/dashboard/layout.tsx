import NavigationDashboard from '@/components/global/Navigation'
import React from 'react'

const layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div>
            <NavigationDashboard/>
            {children}
        </div>
    )
}

export default layout