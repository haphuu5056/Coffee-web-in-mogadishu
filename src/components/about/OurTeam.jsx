import Image from "next/image";
import images from "../../../public/images";

const teamMembers = [
  {
    name: "Aisha Osman",
    role: "Founder & CEO",
    image: images.person5,
    bio: "Coffee enthusiast with a vision to transform Mogadishu's coffee culture.",
  },
  {
    name: "Hassan Ali",
    role: "Head Barista",
    image: images.person2,
    bio: "Award-winning barista with a passion for creating the perfect brew.",
  },
  {
    name: "Fatima Yusuf",
    role: "Community Manager",
    image: images.person3,
    bio: "Dedicated to fostering connections and building a vibrant coffee community.",
  },
  {
    name: "Ahmed Mohamed",
    role: "Head of Operations",
    image: images.person4,
    bio: "Ensures smooth daily operations and maintains our high standards.",
  },
];

export function OurTeam() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our <span className="text-yellow-800">Team</span>
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Meet the passionate individuals behind MogCoffee
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 mt-12">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="flex flex-col items-center bg-muted p-5 rounded-xl transition duration-300 hover:shadow-lg"
            >
              <div className="relative w-32 h-32 mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-semibold">{member.name}</h3>
              <p className="text-sm text-yellow-800 mb-4">{member.role}</p>
              <p className="text-muted-foreground text-center pb-4">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
