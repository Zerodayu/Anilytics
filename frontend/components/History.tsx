import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const mockHistoryData = {
  success: true,
  count: 5,
  data: [
    {
      id: 102,
      variety: "Cavendish",
      quantity_kg: "1200.00",
      harvest_date: "Jul 15, 2025",
      source_farm: "Mindanao Banana Farm",
      storage_location: "Warehouse A - Section 1",
      estimated_shelf_life: 14,
      quality_grade: "A",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "sold",
      qr_code_url: "https://api.anilytics.com/qr/batch-cv-102",
      created_at: "2025-07-15T10:24:26.409Z",
      updated_at: "2025-07-29T15:30:26.409Z",
      sale_date: "Jul 29, 2025",
      customer: "FreshMart Groceries",
      sale_price: "78,000.00"
    },
    {
      id: 98,
      variety: "Lakatan",
      quantity_kg: "850.00",
      harvest_date: "Jul 10, 2025",
      source_farm: "Laguna Fruit Farm",
      storage_location: "Warehouse B - Section 1",
      estimated_shelf_life: 10,
      quality_grade: "A",
      temperature_requirement: "14-16",
      humidity_requirement: "85-90",
      status: "discarded",
      qr_code_url: "https://api.anilytics.com/qr/batch-lk-098",
      created_at: "2025-07-10T08:54:25.534Z",
      updated_at: "2025-07-20T09:15:25.534Z",
      disposal_date: "Jul 20, 2025",
      disposal_reason: "Quality deterioration"
    },
    {
      id: 95,
      variety: "Saba",
      quantity_kg: "950.00",
      harvest_date: "Jul 05, 2025",
      source_farm: "Batangas Crop Co-op",
      storage_location: "Warehouse B - Section 2",
      estimated_shelf_life: 12,
      quality_grade: "B",
      temperature_requirement: "14-16",
      humidity_requirement: "85-90",
      status: "sold",
      qr_code_url: "https://api.anilytics.com/qr/batch-sb-095",
      created_at: "2025-07-05T11:54:25.869Z",
      updated_at: "2025-07-15T14:20:25.869Z",
      sale_date: "Jul 15, 2025",
      customer: "Local Market Chain",
      sale_price: "47,500.00"
    },
    {
      id: 92,
      variety: "Latundan",
      quantity_kg: "720.50",
      harvest_date: "Jun 30, 2025",
      source_farm: "Quezon Fruit Growers",
      storage_location: "Warehouse C - Section 1",
      estimated_shelf_life: 8,
      quality_grade: "A",
      temperature_requirement: "14-16",
      humidity_requirement: "85-90",
      status: "sold",
      qr_code_url: "https://api.anilytics.com/qr/batch-lt-092",
      created_at: "2025-06-30T09:54:26.127Z",
      updated_at: "2025-07-07T16:45:26.127Z",
      sale_date: "Jul 07, 2025",
      customer: "Wholesale Market",
      sale_price: "43,230.00"
    },
    {
      id: 89,
      variety: "Cavendish",
      quantity_kg: "1100.00",
      harvest_date: "Jun 25, 2025",
      source_farm: "Davao Plantation",
      storage_location: "Warehouse A - Section 2",
      estimated_shelf_life: 14,
      quality_grade: "A",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "discarded",
      qr_code_url: "https://api.anilytics.com/qr/batch-cv-089",
      created_at: "2025-06-25T10:54:25.209Z",
      updated_at: "2025-07-05T11:30:25.209Z",
      disposal_date: "Jul 05, 2025",
      disposal_reason: "Storm damage"
    }
  ]
}

export const History = ({ data = mockHistoryData.data }) => {
  return (
    <div className="w-full">
      <div className="text-lg font-semibold mb-4">Batch History</div>
      <div className="bg-card rounded-lg shadow-sm p-4 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border">
              <TableHead className="text-muted-foreground">ID</TableHead>
              <TableHead className="text-muted-foreground">Variety</TableHead>
              <TableHead className="text-muted-foreground">Quantity (kg)</TableHead>
              <TableHead className="text-muted-foreground">Harvest Date</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground">Sale/Disposal Date</TableHead>
              <TableHead className="text-muted-foreground">Customer/Reason</TableHead>
              <TableHead className="text-muted-foreground">Sale Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((batch) => (
              <TableRow key={batch.id} className="border-border">
                <TableCell>{batch.id}</TableCell>
                <TableCell className="font-medium">{batch.variety}</TableCell>
                <TableCell>{Number(batch.quantity_kg).toLocaleString()}</TableCell>
                <TableCell>{batch.harvest_date}</TableCell>
                <TableCell>
                  <Badge variant={batch.status === 'sold' ? 'primary' : 'destructive'}>
                    {batch.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {batch.sale_date || batch.disposal_date}
                </TableCell>
                <TableCell>
                  {batch.customer || batch.disposal_reason}
                </TableCell>
                <TableCell>
                  {batch.sale_price ? (
                    <Badge variant="secondary">₱ {batch.sale_price}</Badge>
                  ) : '-'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}