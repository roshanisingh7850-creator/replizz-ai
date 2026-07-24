"use client"

import { useState } from "react"
import { Search, Filter, Download, Mail, Phone, Calendar, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface Lead {
    id: string
    name: string
    email: string
    phone: string
    company: string
    status: "new" | "contacted" | "qualified" | "converted" | "lost"
    source: string
    lastActivity: string
    value: number
    avatar?: string
}

const mockLeads: Lead[] = [
    {
        id: "1",
        name: "Anish Kumar",
        email: "anish@insayy.com",
        phone: "+91 98765 43210",
        company: "Insayy",
        status: "qualified",
        source: "Website Chat",
        lastActivity: "2 hours ago",
        value: 50000,
        avatar: "/placeholder.svg?height=32&width=32",
    },
    {
        id: "2",
        name: "Priya Sharma",
        email: "priya.sharma@techcorp.com",
        phone: "+91 87654 32109",
        company: "TechCorp",
        status: "new",
        source: "Playground",
        lastActivity: "1 day ago",
        value: 25000,
    },
    {
        id: "3",
        name: "Rahul Gupta",
        email: "rahul@startup.io",
        phone: "+91 76543 21098",
        company: "Startup.io",
        status: "contacted",
        source: "Mobile App",
        lastActivity: "3 days ago",
        value: 75000,
    },
    {
        id: "4",
        name: "Sneha Patel",
        email: "sneha.patel@enterprise.com",
        phone: "+91 65432 10987",
        company: "Enterprise Solutions",
        status: "converted",
        source: "Referral",
        lastActivity: "1 week ago",
        value: 100000,
    },
    {
        id: "5",
        name: "Amit Singh",
        email: "amit@digitalagency.com",
        phone: "+91 54321 09876",
        company: "Digital Agency",
        status: "lost",
        source: "Social Media",
        lastActivity: "2 weeks ago",
        value: 30000,
    },
]

const statusColors = {
    new: "bg-blue-100 text-blue-800",
    contacted: "bg-yellow-100 text-yellow-800",
    qualified: "bg-green-100 text-green-800",
    converted: "bg-purple-100 text-purple-800",
    lost: "bg-red-100 text-red-800",
}

export function Leads() {
    const [leads, setLeads] = useState(mockLeads)
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

    const filteredLeads = leads.filter(
        (lead) =>
            lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.company.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    const handleStatusChange = (leadId: string, newStatus: Lead["status"]) => {
        setLeads((prev) => prev.map((lead) => (lead.id === leadId ? { ...lead, status: newStatus } : lead)))
    }

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 0,
        }).format(amount)
    }

    return (
        <div className="flex h-full">
            {/* Leads List */}
            <div className="flex-1 bg-white">
                <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Leads</h3>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm">
                                <Filter className="h-4 w-4 mr-1" />
                                Filter
                            </Button>
                            <Button variant="default" size="sm">
                                <Download className="h-4 w-4 mr-1" />
                                Export
                            </Button>
                        </div>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            placeholder="Search leads..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                </div>

                <ScrollArea className="h-[calc(100vh-140px)]">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Contact</TableHead>
                                <TableHead>Company</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Source</TableHead>
                                <TableHead>Value</TableHead>
                                <TableHead>Last Activity</TableHead>
                                <TableHead className="w-12"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredLeads.map((lead) => (
                                <TableRow
                                    key={lead.id}
                                    className={`cursor-pointer hover:bg-gray-50 ${selectedLead?.id === lead.id ? "bg-blue-50" : ""}`}
                                    onClick={() => setSelectedLead(lead)}
                                >
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={lead.avatar || "/placeholder.svg"} />
                                                <AvatarFallback>
                                                    {lead.name
                                                        .split(" ")
                                                        .map((n) => n[0])
                                                        .join("")}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">{lead.name}</div>
                                                <div className="text-sm text-gray-500">{lead.email}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{lead.company}</TableCell>
                                    <TableCell>
                                        <Badge className={statusColors[lead.status]}>
                                            {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{lead.source}</TableCell>
                                    <TableCell>{formatCurrency(lead.value)}</TableCell>
                                    <TableCell className="text-sm text-gray-500">{lead.lastActivity}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleStatusChange(lead.id, "contacted")}>
                                                    Mark as Contacted
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleStatusChange(lead.id, "qualified")}>
                                                    Mark as Qualified
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleStatusChange(lead.id, "converted")}>
                                                    Mark as Converted
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleStatusChange(lead.id, "lost")}>
                                                    Mark as Lost
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ScrollArea>
            </div>

            {/* Lead Detail Panel */}
            {selectedLead && (
                <div className="w-80 border-l border-gray-200 bg-white p-4">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={selectedLead.avatar || "/placeholder.svg"} />
                                <AvatarFallback>
                                    {selectedLead.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h4 className="font-semibold">{selectedLead.name}</h4>
                                <p className="text-sm text-gray-500">{selectedLead.company}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-gray-400" />
                                <span className="text-sm">{selectedLead.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-gray-400" />
                                <span className="text-sm">{selectedLead.phone}</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Status</span>
                                <Badge className={statusColors[selectedLead.status]}>
                                    {selectedLead.status.charAt(0).toUpperCase() + selectedLead.status.slice(1)}
                                </Badge>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Source</span>
                                <span className="text-sm">{selectedLead.source}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Value</span>
                                <span className="text-sm font-medium">{formatCurrency(selectedLead.value)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-500">Last Activity</span>
                                <span className="text-sm">{selectedLead.lastActivity}</span>
                            </div>
                        </div>

                        <div className="space-y-2 pt-4">
                            <Button className="w-full" size="sm">
                                <Mail className="h-4 w-4 mr-2" />
                                Send Email
                            </Button>
                            <Button variant="outline" className="w-full bg-transparent" size="sm">
                                <Phone className="h-4 w-4 mr-2" />
                                Call Lead
                            </Button>
                            <Button variant="outline" className="w-full bg-transparent" size="sm">
                                <Calendar className="h-4 w-4 mr-2" />
                                Schedule Meeting
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
