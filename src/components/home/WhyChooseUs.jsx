import { Coffee, Award, Users, Leaf } from "lucide-react";

const features = [
  {
    icon: Coffee,
    title: "Premium Quality",
    description: "Hand-selected beans and expert roasting techniques ensure the perfect cup every time.",
    color: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: Award,
    title: "Master Baristas",
    description: "Our certified baristas are passionate about crafting your perfect coffee experience.",
    color: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    icon: Users,
    title: "Community Focus",
    description: "More than coffee - we're a gathering place where connections flourish.",
    color: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Committed to ethical sourcing and eco-friendly practices in everything we do.",
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

const FeatureCard = ({ icon: Icon, title, description, color, iconColor }) => {
  return (
    <div
     
      className={`${color} rounded-xl p-6 hover:shadow-lg transition-shadow duration-300`}
    >
      <div className="flex items-start space-x-4">
        <div className={`${iconColor} p-3 rounded-lg bg-white`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-xl">{title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-amber-50/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div
       
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl mb-4">
              Why Choose <span className="text-yellow-800">MogCoffee</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the perfect blend of tradition and innovation. 
              We&apos;re committed to delivering excellence in every cup.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>

          {/* Stats Section */}
          <div
        
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "5K+", label: "Happy Customers" },
              { number: "15+", label: "Coffee Varieties" },
              { number: "3", label: "Locations" },
              { number: "4.9", label: "Average Rating" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center"
              >
                <div
                  
                  className="text-3xl font-bold text-yellow-800 mb-2"
                >
                  {stat.number}
                </div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
} 