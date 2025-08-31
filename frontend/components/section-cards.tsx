import { IconTrendingDown, IconTrendingUp, IconLoader } from "@tabler/icons-react"
import { useBatches } from "@/api/getBatches"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function SectionCards() {
  const { data: batchesData, isLoading, error } = useBatches()

  if (isLoading) {
    return (
      <div className="flex h-[200px] items-center justify-center">
        <IconLoader className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (error || !batchesData) {
    return null
  }

  // Calculate statistics
  const totalQuantity = batchesData.reduce(
    (sum, batch) => sum + parseFloat(batch.quantity_kg),
    0
  )

  const freshBatches = batchesData.filter(
    (batch) => batch.status === "Fresh"
  ).length

  const nearRipeBatches = batchesData.filter(
    (batch) => batch.status === "Near Ripe"
  ).length

  const totalBatches = batchesData.length

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Inventory</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {totalQuantity.toFixed(2)} kg
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              Active
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground">
            Total quantity across all batches
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Fresh Batches</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {freshBatches}
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className="text-green-500">
              <IconTrendingUp />
              Good
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground">
            Number of fresh batches in storage
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Near Ripe Batches</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {nearRipeBatches}
          </CardTitle>
          <CardAction>
            <Badge variant="outline" className="text-yellow-500">
              <IconTrendingUp />
              Warning
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground">
            Batches requiring attention
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Batches</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {totalBatches}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              Active
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground">
            Total number of batches in system
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
