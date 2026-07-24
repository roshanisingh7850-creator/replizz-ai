import NavigationChatbot from '@/components/global/NavigationChatbot'
import React from 'react'

const layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div>
            <NavigationChatbot />
            {children}
        </div>
    )
}

export default layout