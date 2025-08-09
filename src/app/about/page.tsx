import { Mail, MapPin, PhoneOutgoing, Store, BookOpenText, ChartLine, Gavel, Camera} from "lucide-react";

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
];

export default function AboutPage() {
  return (
    <main className="container mx-auto">
      
      <section className="flex justify-center items-center text-center bg-cover bg-center flex-col w-full h-100 bg-[url('https://cdnparap40.paragonrels.com/ParagonImages/Property/P4/COLUMBIA/613042/0/0/0/5f6688bd978decf21c1db856a93d2052/1/13aac5ce88769ad5aa421686a1db7584/613042-49f1cc87-102f-45bf-ad7d-9dbd55e01043.JPG')]">
        <h1 className="text-5xl text-outline-black font-bold mb-6">About Our Real Estate Agency</h1>
      </section>

      <section className="flex flex-col bg-primary/30 items-center justify-center py-10 space-y-5">
        <h2 className="text-4xl font-semibold mb-4 text-outline-black">Our Services</h2>
        <section className="mb-8 px-4 flex gap-4">
            {services.map((service, index)=>(
              <div className="bg-primary/50  text-white py-6 px-8 rounded-xl" key={index}>{service.title}</div>
            ))}
        </section>
      </section>



      <section className="flex flex-col bg-primary/30 items-center justify-center py-10 space-y-5 border-t-2 border-primary">
        <h2 className="text-4xl font-semibold mb-4 text-outline-black">Contact Us</h2>
        <section className="mb-8 px-4 flex gap-4">
          <div className="flex gap-2 bg-primary/50 text-white py-6 px-8 rounded-xl">
            <Mail/>
            <p>Email: info@primebuilds.com</p>
          </div>
          <div className="flex gap-2 bg-primary/50 text-white py-6 px-8 rounded-xl">
            <PhoneOutgoing/>
            <p>Phone: +123 456 789</p>
          </div>
          <div className="flex gap-2 bg-primary/50 text-white py-6 px-8 rounded-xl">
            <MapPin/>
            <p>Address: 123 Real Estate Ave, Business City</p>
          </div>
        </section>
      </section>

      
    </main>
  )
}