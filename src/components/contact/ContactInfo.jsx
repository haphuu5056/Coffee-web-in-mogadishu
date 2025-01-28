import { MapPin, Phone, Mail, Clock } from "lucide-react";
export function ContactInfo() {
  return (
    <div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-card rounded-lg p-6 lg:p-8 space-y-8"
    >
      <div>
        <h2 className="text-2xl font-bold mb-6">Visit Us</h2>
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold">Address</h3>
              <p className="text-muted-foreground">
                123 Coffee Street, Mogadishu, Somalia
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-muted-foreground">+252 61 234 5678</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-muted-foreground">info@mogcoffee.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-primary mt-1" />
            <div>
              <h3 className="font-semibold">Hours</h3>
              <p className="text-muted-foreground">
                Monday - Friday: 7am - 7pm
                <br />
                Saturday - Sunday: 8am - 6pm
              </p>
            </div>
          </div>
        </div>
      </div>

    
    </div>
  );
}
