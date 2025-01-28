import Image from "next/image";
import mission from "../../../public/images/missi.jpg";
import vission from "../../../public/images/vis.jpg";

export function MissionVisionSection() {
  return (
    <section className="py-20 bg-[#FAF7F5]">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="mb-12">
          <h2 className="text-4xl font-bold">
            Our Mission <br />& <span className="text-yellow-800">Vision</span>
            <span className="block w-24 h-1 bg-primary mt-4"></span>
          </h2>
        </div>

        <div className="space-y-8">
          {/* Mission Section */}
          <div>
            <div className="bg-white rounded-3xl p-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={mission}
                      alt="Coffee being prepared"
                      fill
                      sizes="(max-width: 768px) 192px, 256px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4">Mission</h3>
                  <p className="text-gray-600">
                    To serve exceptional coffee, foster community connections,
                    and create a warm, inviting space where everyone feels
                    welcome. We are dedicated to bringing the finest coffee
                    experience to Mogadishu while building lasting relationships
                    with our community.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Vision Section */}
          <div>
            <div className="bg-white rounded-3xl p-8">
              <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={vission}
                      alt="Coffee shop atmosphere"
                      fill
                      sizes="(max-width: 768px) 192px, 256px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                <div className="text-center md:text-right flex-grow">
                  <h3 className="text-2xl font-bold mb-4">Vision</h3>
                  <p className="text-gray-600">
                    To be the heart of Mogadishu&apos;s coffee culture, known
                    for our outstanding quality, community engagement, and
                    positive impact on the local economy. We aim to transform
                    the coffee experience while preserving and celebrating local
                    traditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
