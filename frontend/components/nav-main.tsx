"use client"

import { IconCirclePlusFilled,  type Icon } from "@tabler/icons-react"
import { useQRCode } from 'next-qrcode'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import React from "react"
import { postBatch } from "@/api/postBatch";

export function NavMain({
  items,
  setCurrentView,
  currentView
}: {
  items: {
    title: string
    value: string
    icon?: Icon
  }[]
  setCurrentView: (view: 'dashboard' | 'batch' | 'history') => void
  currentView: 'dashboard' | 'batch' | 'history'
}) {
  const { Canvas } = useQRCode()
  const [formData, setFormData] = React.useState({
    variety: '',
    quantity_kg: '',
    storage_location: '',
    status: ''
  })
  const [showConfirmation, setShowConfirmation] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    if (!formData.variety || !formData.quantity_kg || !formData.storage_location || !formData.status) {
      alert("Please fill in all required fields");
      return;
    }

    // Validate quantity is a number
    if (isNaN(Number(formData.quantity_kg))) {
      alert("Quantity must be a valid number");
      return;
    }

    try {
      const response = await postBatch(formData);
      console.log('Form submission successful:', response);
      setShowConfirmation(true);
      // Clear form after successful submission
      setFormData({
        variety: '',
        quantity_kg: '',
        storage_location: '',
        status: ''
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create batch';
      alert(errorMessage);
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleStatusChange = (value: string) => {
    setFormData({
      ...formData,
      status: value
    })
  }

  const generateQRText = () => {
    return JSON.stringify({
      variety: formData.variety,
      quantity_kg: formData.quantity_kg,
      storage_location: formData.storage_location,
      status: formData.status
    })
  }

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <SidebarMenuButton
                  tooltip="Quick Create"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
                >
                  <IconCirclePlusFilled />
                  <span>Quick Create</span>
                </SidebarMenuButton>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Quick Create</DialogTitle>
                  <DialogDescription>
                    Quickly create a new item. Fill in the details below.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4">
                  <div className="grid gap-3">
                    <Label htmlFor="variety">Product Name</Label>
                    <Input 
                      id="variety" 
                      name="variety" 
                      value={formData.variety}
                      onChange={handleInputChange}
                      placeholder="Enter product name..." 
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="quantity_kg">Initial Quantity (kg)</Label>
                    <Input 
                      id="quantity_kg" 
                      name="quantity_kg" 
                      value={formData.quantity_kg}
                      onChange={handleInputChange}
                      placeholder="Enter quantity in kg..." 
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="storage_location">Location</Label>
                    <Input 
                      id="storage_location" 
                      name="storage_location" 
                      value={formData.storage_location}
                      onChange={handleInputChange}
                      placeholder="Enter location..." 
                    />
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="status">Status</Label>
                    <Select onValueChange={handleStatusChange} value={formData.status}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel className="font-mono font-bold">Status</SelectLabel>
                          <SelectItem value="fresh">Fresh</SelectItem>
                          <SelectItem value="near-ripe">Near Ripe</SelectItem>
                          <SelectItem value="ripe">Ripe</SelectItem>
                          <SelectItem value="overripe">Overripe</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline" type="button">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Generate</Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>

            <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Confirmation</DialogTitle>
                  <DialogDescription>
                    Here are the details you entered:
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4">
                  <div>
                    <strong>Product Name:</strong> {formData.variety}
                  </div>
                  <div>
                    <strong>Quantity:</strong> {formData.quantity_kg} kg
                  </div>
                  <div>
                    <strong>Location:</strong> {formData.storage_location}
                  </div>
                  <div>
                    <strong>Status:</strong> {formData.status}
                  </div>
                  <div className="flex justify-center pt-4">
                    <Canvas
                      text={generateQRText()}
                      options={{
                        type: 'image/png',
                        errorCorrectionLevel: 'M',
                        quality: 100,
                        margin: 4,
                        scale: 10,
                        width: 250,
                        color: {
                          dark: '#000000FF',
                          light: '#FFFFFFFF',
                        },
                      }}
                      logo={{
                        src: '/logo-bg.png',
                        options: {
                          width: 70,
                          x: undefined,
                          y: undefined,
                        }
                      }} 
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={() => setShowConfirmation(false)}>Print</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                tooltip={item.title}
                onClick={() => setCurrentView(item.value as 'dashboard' | 'batch' | 'history')}
                className={item.value === currentView ? "bg-muted text-primary-foreground" : ""}
              >
                {item.icon && <item.icon />}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
