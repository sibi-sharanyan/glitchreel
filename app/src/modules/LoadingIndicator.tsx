import { RefreshCcw } from 'lucide-react'
import React from 'react'

export default function LoadingIndicator() {
    return (
        <div className="h-screen w-screen flex items-center justify-center">
            <div className="flex space-x-2 items-center">
                <RefreshCcw className="mr-2 h-7 w-7 animate-spin" />
                <div className="text-lg">Loading...</div>
            </div>
        </div>)
}
