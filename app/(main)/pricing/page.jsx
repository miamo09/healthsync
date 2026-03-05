import PageHeader from '@/components/page-header'
import Pricing from '@/components/pricing'
import { Badge } from '@/components/ui/badge'

import React from 'react'

const PricingPage = () => {
  return (
    <div className='container mx-auto px-4 py-12 full-screen'>
        <div className='flex justify-start mb-2'>

            <PageHeader
              backLink={`/`}
              backLabel={`Back to Home`}
            />
        </div>

        <div className='max-w-full mx-auto text-center mb-16'> 
            <Badge
                variant="outline"
                className="bg-white-900/30 border-blue-700/30 px-4 py-1 text-blue-400 text-sm font-medium mb-4"
            >
                Affordatale Healthcare
            </Badge>

            <h1 className='text-4xl md:text-5xl font-bold gradient-title mb-4'>
                Simple, Transparent Pricing
            </h1>

            <p>
                Choose from our flexible consultation credit packages with no hidden fees. 
                <br/>
                Each package is simple, transparent, and designed to suit your healthcare needs.
            </p>
        </div>

        <Pricing />
    </div>
  )
}

export default PricingPage