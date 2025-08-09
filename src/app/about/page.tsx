import { Mail, MapPin, PhoneOutgoing, Store, BookOpenText, ChartLine, Gavel, Camera, Headphones} from "lucide-react";
import Head from "next/head";

const services = [
  {
    "title": "Property buying and selling assistance",
    "icon": "Store"
  },
  {
    "title": "Rental property management",
    "icon": "BookOpenText"
  },
  {
    "title": "Market analysis and pricing strategy",
    "icon": "ChartLine"
  },
  {
    "title": "Legal and financial guidance",
    "icon": "Gavel"
  },
  {
    "title": "Home staging and photography",
    "icon": "Camera"
  },
  {
    "title": "Customer support and consultation",
    "icon": "Headphones"
  }
];

const iconComponents = {
  Store: Store,
  BookOpenText: BookOpenText,
  ChartLine: ChartLine,
  Gavel: Gavel,
  Camera: Camera,
  Headphones: Headphones
};

export default function AboutPage() {
  return (
    <main className="container mx-auto">
      
      <section className="flex justify-center items-center text-center bg-cover bg-center flex-col w-full h-100 bg-[url('https://cdnparap40.paragonrels.com/ParagonImages/Property/P4/COLUMBIA/613042/0/0/0/5f6688bd978decf21c1db856a93d2052/1/13aac5ce88769ad5aa421686a1db7584/613042-49f1cc87-102f-45bf-ad7d-9dbd55e01043.JPG')]">
        <h1 className="text-5xl text-outline-black font-bold mb-6">About Our Real Estate Agency</h1>
      </section>

      <section className="flex flex-col bg-primary/30 items-center justify-center py-10 border-t-2 border-primary space-y-5">
        <h2 className="text-4xl font-semibold mb-4 text-outline-black">Our Services</h2>
        <section className="grid grid-cols-1 lg:grid-cols-3 mb-8 px-4 gap-4">
            {services.map((service, index) => {
              const Icon = iconComponents[service.icon];
              return (
                <div className="bg-primary/50 flex flex-col justify-center items-center text-white py-6 px-8 rounded-xl" key={index}>
                  <Icon className="h-10 w-10" /> 
                  <p>{service.title}</p>
                </div>
              );
            })}
        </section>
      </section>



      <section className="flex flex-col bg-primary/30 items-center justify-center py-10 space-y-5 border-t-2 border-primary">
        <h2 className="text-4xl font-semibold mb-4 text-outline-black">Contact Us</h2>
        <section className="grid grid-cols-1 lg:grid-cols-3 mb-8 px-4 gap-4">
          <div className="flex flex-col justify-center items-center gap-2 bg-primary/50 text-white py-6 px-8 rounded-xl">
            <Mail className="h-10 w-10" />
            <p>Email: info@primebuilds.com</p>
          </div>
          <div className="flex flex-col justify-center items-center gap-2 bg-primary/50 text-white py-6 px-8 rounded-xl">
            <PhoneOutgoing className="h-10 w-10" />
            <p>Phone: +123 456 789</p>
          </div>
          <div className="flex flex-col justify-center items-center gap-2 bg-primary/50 text-white py-6 px-8 rounded-xl">
            <MapPin className="h-10 w-10" />
            <p>Address: 123 Real Estate Ave, Business City</p>
          </div>
        </section>
      </section>

      
    </main>
  )
}