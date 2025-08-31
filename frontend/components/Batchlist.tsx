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

const mockData = {
  success: true,
  count: 9,
  data: [
    {
      id: 6,
      variety: "Cavendish",
      quantity_kg: "450.00",
      harvest_date: "Aug 14, 2025",
      source_farm: "Mindanao Banana Farm",
      storage_location: "Warehouse A - Priority Section",
      estimated_shelf_life: 14,
      quality_grade: "A",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "in_storage",
      qr_code_url: "https://api.anilytics.com/qr/batch-cv-003",
      created_at: "2025-08-26T19:54:26.409Z",
      updated_at: "2025-08-26T19:54:26.409Z",
      days_remaining: "1"
    },
    {
      id: 2,
      variety: "Cavendish",
      quantity_kg: "950.50",
      harvest_date: "Aug 19, 2025",
      source_farm: "Davao Plantation",
      storage_location: "Warehouse A - Section 2",
      estimated_shelf_life: 14,
      quality_grade: "B",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "in_storage",
      qr_code_url: "https://api.anilytics.com/qr/batch-cv-002",
      created_at: "2025-08-26T19:54:25.209Z",
      updated_at: "2025-08-26T19:54:25.209Z",
      days_remaining: "6"
    },
    {
      id: 4,
      variety: "Saba",
      quantity_kg: "1050.00",
      harvest_date: "Aug 21, 2025",
      source_farm: "Batangas Crop Co-op",
      storage_location: "Warehouse B - Section 2",
      estimated_shelf_life: 12,
      quality_grade: "A",
      temperature_requirement: "14-16",
      humidity_requirement: "85-90",
      status: "in_storage",
      qr_code_url: "https://api.anilytics.com/qr/batch-sb-001",
      created_at: "2025-08-26T19:54:25.869Z",
      updated_at: "2025-08-26T19:54:25.869Z",
      days_remaining: "6"
    },
    {
      id: 5,
      variety: "Latundan",
      quantity_kg: "720.50",
      harvest_date: "Aug 25, 2025",
      source_farm: "Quezon Fruit Growers",
      storage_location: "Warehouse C - Section 1",
      estimated_shelf_life: 8,
      quality_grade: "A",
      temperature_requirement: "14-16",
      humidity_requirement: "85-90",
      status: "in_storage",
      qr_code_url: "https://api.anilytics.com/qr/batch-lt-001",
      created_at: "2025-08-26T19:54:26.127Z",
      updated_at: "2025-08-26T19:54:26.127Z",
      days_remaining: "6"
    },
    {
      id: 3,
      variety: "Lakatan",
      quantity_kg: "850.00",
      harvest_date: "Aug 24, 2025",
      source_farm: "Laguna Fruit Farm",
      storage_location: "Warehouse B - Section 1",
      estimated_shelf_life: 10,
      quality_grade: "A",
      temperature_requirement: "14-16",
      humidity_requirement: "85-90",
      status: "in_storage",
      qr_code_url: "https://api.anilytics.com/qr/batch-lk-001",
      created_at: "2025-08-26T19:54:25.534Z",
      updated_at: "2025-08-26T19:54:25.534Z",
      days_remaining: "7"
    },
    {
      id: 1,
      variety: "Cavendish",
      quantity_kg: "1200.00",
      harvest_date: "Aug 23, 2025",
      source_farm: "Mindanao Banana Farm",
      storage_location: "Warehouse A - Section 1",
      estimated_shelf_life: 14,
      quality_grade: "A",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "in_storage",
      qr_code_url: "https://api.anilytics.com/qr/batch-cv-001",
      created_at: "2025-08-26T19:54:24.940Z",
      updated_at: "2025-08-26T19:54:24.940Z",
      days_remaining: "10"
    },
    {
      id: 7,
      variety: "Cavendish",
      quantity_kg: "50.00",
      harvest_date: "Aug 27, 2025",
      source_farm: "Test Farm API",
      storage_location: "Warehouse A",
      estimated_shelf_life: 14,
      quality_grade: "A",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "in_storage",
      qr_code_url: "https://api.qrserver.com/v1/create-qr-code/?data=%7B%22id%22%3A7%2C%22variety%22%3A%22Cavendish%22%2C%22quantity_kg%22%3A50%2C%22harvest_date%22%3A%222025-08-27%22%2C%22source_farm%22%3A%22Test%20Farm%20API%22%7D&size=200x200",
      created_at: "2025-08-27T01:07:27.204Z",
      updated_at: "2025-08-27T01:07:27.204Z",
      days_remaining: "14"
    },
    {
      id: 8,
      variety: "Cavendish",
      quantity_kg: "50.00",
      harvest_date: "Aug 27, 2025",
      source_farm: "Test Farm API",
      storage_location: "Warehouse A",
      estimated_shelf_life: 14,
      quality_grade: "A",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "in_storage",
      qr_code_url: "https://api.qrserver.com/v1/create-qr-code/?data=%7B%22id%22%3A8%2C%22variety%22%3A%22Cavendish%22%2C%22quantity_kg%22%3A50%2C%22harvest_date%22%3A%222025-08-27%22%2C%22source_farm%22%3A%22Test%20Farm%20API%22%7D&size=200x200",
      created_at: "2025-08-27T01:09:27.279Z",
      updated_at: "2025-08-27T01:09:27.279Z",
      days_remaining: "14"
    },
    {
      id: 9,
      variety: "Cavendish",
      quantity_kg: "50.00",
      harvest_date: "Aug 27, 2025",
      source_farm: "Test Farm API",
      storage_location: "Warehouse A",
      estimated_shelf_life: 14,
      quality_grade: "A",
      temperature_requirement: "13-15",
      humidity_requirement: "90-95",
      status: "in_storage",
      qr_code_url: "https://api.qrserver.com/v1/create-qr-code/?data=%7B%22id%22%3A9%2C%22variety%22%3A%22Cavendish%22%2C%22quantity_kg%22%3A50%2C%22harvest_date%22%3A%222025-08-27%22%2C%22source_farm%22%3A%22Test%20Farm%20API%22%7D&size=200x200",
      created_at: "2025-08-27T01:10:29.084Z",
      updated_at: "2025-08-27T01:10:29.084Z",
      days_remaining: "14"
    }
  ]
}

export const Batchlist = ({ data = mockData.data }) => {
  return (
    <div className="w-full">
      <div className="text-lg font-semibold mb-4">Batchlist</div>
      <div className="bg-card rounded-lg shadow-sm p-4 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border">
              <TableHead className="text-muted-foreground">ID</TableHead>
              <TableHead className="text-muted-foreground">Variety</TableHead>
              <TableHead className="text-muted-foreground">Quantity (kg)</TableHead>
              <TableHead className="text-muted-foreground">Harvest Date</TableHead>
              <TableHead className="text-muted-foreground">Source Farm</TableHead>
              <TableHead className="text-muted-foreground">Location</TableHead>
              <TableHead className="text-muted-foreground">Grade</TableHead>
              <TableHead className="text-muted-foreground">Status</TableHead>
              <TableHead className="text-muted-foreground">Days Left</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((batch) => (
              <TableRow key={batch.id} className="border-border">
                <TableCell>{batch.id}</TableCell>
                <TableCell className="font-medium">{batch.variety}</TableCell>
                <TableCell>{Number(batch.quantity_kg).toLocaleString()}</TableCell>
                <TableCell>
                  {batch.harvest_date}
                </TableCell>
                <TableCell>{batch.source_farm}</TableCell>
                <TableCell>{batch.storage_location}</TableCell>
                <TableCell>
                  <Badge variant={batch.quality_grade === 'A' ? 'default' : 'secondary'}>
                    {batch.quality_grade}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="bg-accent/10">
                    {batch.status.replace('_', ' ')}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={
                    Number(batch.days_remaining) <= 3 ? 'destructive' : 
                    Number(batch.days_remaining) <= 7 ? 'secondary' : 'primary'
                  }>
                    {batch.days_remaining} days
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}