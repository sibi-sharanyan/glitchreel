import React from 'react'
import IntegrationInfo from './IntegrationInfo'

export default function IntegratePage() {
    return (
        <div className="flex flex-col space-y-4 h-screen w-full">
            <div className="mt-7 text-xl font-semibold">
                Integrate
            </div>

            <div className="text-gray-800 font-semibold mb-4">
                Hate reading documentation?
                <a href="https://youtu.be/kzSimyLeno0" target="_blank" className="text-blue-500 font-bold hover:text-blue-700 px-1">
                    Watch the video guide
                </a>
                to learn how to integrate GlitchReel into your project.
            </div>

            <div className="w-full overflow-y-auto  h-[calc(100%-5rem)] max-w-screen-2xl mx-auto">
                <IntegrationInfo />

            </div>
        </div>
    )
}
