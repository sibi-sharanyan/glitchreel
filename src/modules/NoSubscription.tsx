import { Button } from '@/components/ui/button';
import { supabase } from '@/main';
import React, { useEffect } from 'react'
import { useAuth } from './AuthProvider';

declare global {
    interface Window {
        LemonSqueezy: any;
        createLemonSqueezy: any;
    }
}

const isDev = window.location.hostname === 'localhost';

export default function NoSubscription() {
    const { user } = useAuth();

    useEffect(() => {
        window.createLemonSqueezy()
        window.LemonSqueezy.Setup({
            eventHandler: (event: any) => {
                if (event?.event === 'Checkout.Success') {
                    console.log("Checkout.Success", event);
                }
            }
        })
    }, [])

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="bg-gray-50 flex space-x-10 shadow-2xl border w-full items-center justify-center max-w-md p-10">
                <div className="text-center">
                    <div className="text-xl font-semibold text-red-600">
                        No active subscription
                    </div>
                    <div className="text-gray-400 mt-4 mb-10 text-sm">
                        You don't have an active subscription to GlitchReel. Please buy a subscription to start using the service. Our pricing is very straightforward and you can cancel anytime. We also offer a 14-day free trial.
                    </div>
                    <Button className="mt-4" onClick={async () => {
                        const { data, error } = await supabase.functions.invoke("create-payment-link", {
                            body: {
                                productId: isDev ? 387449 : 387453,
                                userId: user?.id,
                                redirectUrl: window.location.href
                            },
                            method: "POST"
                        });

                        console.log("checkoutLink", data, data.checkoutUrl);

                        window.LemonSqueezy.Url.Open(data.checkoutUrl);
                    }}>
                        Buy now
                    </Button>
                </div>
            </div>
        </div>
    )
}
