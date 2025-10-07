import { useState } from "react";
import { Search, Home, Key, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const sampleProperties = [
    {
      id: 1,
      title: "Modern Villa in Downtown",
      price: 850000,
      type: "buy",
      bedrooms: 4,
      bathrooms: 3,
      area: 2500,
      location: "Downtown",
    },
    {
      id: 2,
      title: "Luxury Apartment",
      price: 2500,
      type: "rent",
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      location: "City Center",
    },
    {
      id: 3,
      title: "Family House",
      price: 650000,
      type: "sell",
      bedrooms: 5,
      bathrooms: 3,
      area: 3000,
      location: "Suburbs",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Luxury home" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Find Your Dream Property
          </h1>
          <p className="text-xl mb-8 text-muted-foreground">
            Buy, Sell, or Rent - Your Perfect Home Awaits
          </p>
          
          <div className="flex gap-3 max-w-2xl mx-auto">
            <Input
              placeholder="Search by location or property type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-14 text-lg"
            />
            <Button size="lg" className="h-14 px-8">
              <Search className="mr-2 h-5 w-5" />
              Search
            </Button>
          </div>

          <div className="flex gap-4 justify-center mt-8">
            <Button variant="secondary" size="lg">
              <Home className="mr-2 h-5 w-5" />
              Buy
            </Button>
            <Button variant="secondary" size="lg">
              <Building2 className="mr-2 h-5 w-5" />
              Sell
            </Button>
            <Button variant="secondary" size="lg">
              <Key className="mr-2 h-5 w-5" />
              Rent
            </Button>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Properties</h2>
          <Button onClick={() => navigate("/auth")}>List Property</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProperties.map((property) => (
            <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-muted" />
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg">{property.title}</h3>
                  <Badge variant={property.type === "rent" ? "secondary" : "default"}>
                    {property.type.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-2xl font-bold text-primary mb-4">
                  ${property.price.toLocaleString()}
                  {property.type === "rent" && "/mo"}
                </p>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>{property.bedrooms} beds</span>
                  <span>{property.bathrooms} baths</span>
                  <span>{property.area} sq ft</span>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button variant="outline" className="w-full">View Details</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;