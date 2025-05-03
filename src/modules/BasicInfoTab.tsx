import { useMainStore } from '@/store'

export default function BasicInfoTab() {

    const { basicInfo, basicState } = useMainStore((state) => state);

    return (
        <div className='overflow-y-auto h-full w-full'>
            <div className="flex flex-col space-y-4 text-sm">

                <div className="py-4 font-semibold border-b-2">
                    Basic Info
                </div>

                {Object.keys(basicInfo).map((key) => {
                    return (
                        <div key={key} className='flex space-x-3 items-center border-b pb-2'>
                            <div className='text-gray-400'>{key}</div>
                            <div className="line-clamp-4">
                                {basicInfo[key]}
                            </div>
                        </div>
                    );
                })}

                {Object.keys(basicState).length > 0 && (
                    <>

                        <div className="py-4 font-semibold border-b-2">
                            Additional Info
                        </div>


                        {Object.keys(basicState).map((key) => {
                            return (
                                <div key={key} className='flex space-x-3 items-center border-b pb-2'>
                                    <div className='text-gray-400'>{key}</div>
                                    <div className="line-clamp-4">
                                        {basicState[key]}
                                    </div>
                                </div>
                            );
                        })}
                    </>
                )}
            </div>
        </div>
    )
}
