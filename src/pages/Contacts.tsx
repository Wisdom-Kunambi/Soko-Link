
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Plus, Search, Phone, Mail, User, MessageSquare } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const initialContacts = [
  {
    id: 1,
    name: "Juma Mwalimu",
    type: "Customer",
    phone: "+255 765 432 100",
    email: "juma.mwalimu@email.com",
    company: "Personal",
    tags: "VIP, Mteja wa Kawaida",
    description: "Mnunuzi mzuri, anapenda elektroniki"
  },
  {
    id: 2,
    name: "Kampuni ya Elektroniki ABC",
    type: "Supplier",
    phone: "+255 765 123 450",
    email: "mawasiliano@abcelectronics.co.tz",
    company: "ABC Electronics",
    tags: "Jumla, Elektroniki",
    description: "Muuzaji mkuu wa simu na vifaa vyake"
  },
  {
    id: 3,
    name: "Fatuma Ally",
    type: "Customer",
    phone: "+255 654 321 090",
    email: "fatuma.ally@email.com",
    company: "Personal",
    tags: "Mteja Mpya",
    description: "Mnunuzi wa mara ya kwanza, anapenda viatu"
  },
  {
    id: 4,
    name: "John Smith",
    type: "Client",
    phone: "+1 (555) 123-4567",
    email: "john@acmecorp.com",
    company: "Acme Corp",
    tags: "VIP, Regular",
    description: "Long-term business partner"
  },
  {
    id: 5,
    name: "Sarah Johnson",
    type: "Customer",
    phone: "+1 (555) 987-6543",
    email: "sarah@email.com",
    company: "Personal",
    tags: "Loyal",
    description: "Frequent buyer, prefers quality items"
  },
  {
    id: 6,
    name: "Tech Supply Co.",
    type: "Supplier",
    phone: "+1 (555) 456-7890",
    email: "orders@techsupply.com",
    company: "Tech Supply Co.",
    tags: "Bulk, Electronics",
    description: "Main electronics supplier"
  },
];

const Contacts = () => {
  const [contacts, setContacts] = useState(initialContacts);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    type: "Customer",
    phone: "",
    email: "",
    company: "",
    tags: "",
    description: ""
  });

  const getTypeColor = (type: string) => {
    const colors = {
      "Client": "default",
      "Customer": "bg-blue-100 text-blue-700 hover:bg-blue-200",
      "Supplier": "bg-purple-100 text-purple-700 hover:bg-purple-200"
    } as const;
    
    return colors[type as keyof typeof colors] || "default";
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.phone.includes(searchTerm) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || contact.type.toLowerCase() === typeFilter;
    return matchesSearch && matchesType;
  });

  const getContactCounts = () => {
    return {
      all: contacts.length,
      clients: contacts.filter(c => c.type === "Client").length,
      customers: contacts.filter(c => c.type === "Customer").length,
      suppliers: contacts.filter(c => c.type === "Supplier").length,
    };
  };

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone || !newContact.email) {
      toast({
        title: "Error",
        description: "Please fill in all required fields (Name, Phone, Email)",
        variant: "destructive",
      });
      return;
    }

    const contact = {
      ...newContact,
      id: Math.max(...contacts.map(c => c.id)) + 1
    };

    setContacts([...contacts, contact]);
    setNewContact({
      name: "",
      type: "Customer",
      phone: "",
      email: "",
      company: "",
      tags: "",
      description: ""
    });
    setIsAddDialogOpen(false);
    
    toast({
      title: "Success",
      description: "Contact added successfully!",
    });
  };

  const handleSendMessage = (contact: any) => {
    // In a real app, this would integrate with a messaging service
    toast({
      title: "Message",
      description: `Opening message composer for ${contact.name}`,
    });
  };

  const handleSendWhatsApp = (contact: any) => {
    const phoneNumber = contact.phone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${phoneNumber}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleSendEmail = (contact: any) => {
    const emailUrl = `mailto:${contact.email}`;
    window.open(emailUrl, '_blank');
  };

  const counts = getContactCounts();

  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Contacts</h1>
            <p className="text-muted-foreground">Manage your clients, customers, and suppliers</p>
          </div>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Contact
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Contact</DialogTitle>
                <DialogDescription>
                  Add a new contact to your directory. Fill in the required information below.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    value={newContact.name}
                    onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter contact name"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="type" className="text-right">
                    Type
                  </Label>
                  <Select value={newContact.type} onValueChange={(value) => setNewContact({...newContact, type: value})}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Customer">Customer</SelectItem>
                      <SelectItem value="Client">Client</SelectItem>
                      <SelectItem value="Supplier">Supplier</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="phone" className="text-right">
                    Phone *
                  </Label>
                  <Input
                    id="phone"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={newContact.email}
                    onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter email address"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="company" className="text-right">
                    Company
                  </Label>
                  <Input
                    id="company"
                    value={newContact.company}
                    onChange={(e) => setNewContact({...newContact, company: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter company name"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="tags" className="text-right">
                    Tags
                  </Label>
                  <Input
                    id="tags"
                    value={newContact.tags}
                    onChange={(e) => setNewContact({...newContact, tags: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter tags (comma separated)"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="description"
                    value={newContact.description}
                    onChange={(e) => setNewContact({...newContact, description: e.target.value})}
                    className="col-span-3"
                    placeholder="Enter description"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={handleAddContact}>Add Contact</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Contacts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{counts.all}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Clients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{counts.clients}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{counts.customers}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Suppliers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{counts.suppliers}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search contacts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="client">Clients</SelectItem>
                  <SelectItem value="customer">Customers</SelectItem>
                  <SelectItem value="supplier">Suppliers</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Contact Cards Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredContacts.map((contact) => (
            <Card key={contact.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Header with name, type and action buttons */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                        <User className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{contact.name}</h3>
                        <Badge className={getTypeColor(contact.type)}>
                          {contact.type}
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="flex gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleSendMessage(contact)}
                          >
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Send Message</p>
                        </TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                            onClick={() => handleSendWhatsApp(contact)}
                          >
                            <MessageSquare className="h-4 w-4 fill-current" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Chat on WhatsApp</p>
                        </TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleSendEmail(contact)}
                          >
                            <Mail className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Send Email</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <span>{contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{contact.email}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {contact.tags.split(", ").map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground">
                    {contact.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Contacts;
