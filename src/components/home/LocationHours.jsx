import { MapPin, Clock, Phone } from "lucide-react";

export default function LocationHours() {
  return (
    <section className="py-16 bg-[#FAF7F5]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <header className="text-center mb-12">
          <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
            Visit <span className="text-yellow-800">Our Shop</span>
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Come experience the perfect cup
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map Section */}
          <div className="rounded-xl overflow-hidden shadow-md h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=..."
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Info Section */}
          <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-yellow-800 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Location</h3>
                <p className="text-muted-foreground">
                  123 Coffee Street
                  <br />
                  Mogadishu, Somalia
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-yellow-800 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Hours</h3>
                <div className="text-muted-foreground">
                  <p>Monday - Friday: 7:00 AM - 8:00 PM</p>
                  <p>Saturday - Sunday: 8:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-yellow-800 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Contact</h3>
                <p className="text-muted-foreground">+252 123 456 789</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
