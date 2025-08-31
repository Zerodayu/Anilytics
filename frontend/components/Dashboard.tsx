import React from 'react'
import { SectionCards } from './section-cards'
import { ChartAreaInteractive } from './chart-area-interactive'
import { DataTable } from './data-table'
import { useBatches } from '@/api/getBatches'

export function Dashboard() {
  const { data: batches, isLoading } = useBatches();

  return (
    <section>
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <SectionCards />
              <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
              </div>
              {isLoading ? (
                <div className="flex justify-center p-4">Loading...</div>
              ) : (
                <DataTable data={batches || []} />
              )}
            </div>
          </div>
        </div>
    </section>
  )
}

