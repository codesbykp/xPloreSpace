import { Landmark, Sparkles, BookOpen } from 'lucide-react';

export default function HeritagePage({ user }) {
  const heritageItems = [
    {
      id: 1,
      title: "Appliqué Art of Pipili",
      emoji: "🎨",
      description: "Vibrant fabric art created with colorful cloth pieces stitched together to create beautiful patterns and designs.",
      funFact: "Pipili appliqué work is famous worldwide for its bright colors and intricate designs used in canopies and wall hangings!",
      color: "from-[#FF6B9D] to-[#F4976C]"
    },
    {
      id: 2,
      title: "Terracotta Temples",
      emoji: "🏛️",
      description: "Ancient temples decorated with beautiful terracotta sculptures and carvings showing stories from mythology.",
      funFact: "The terracotta temples of Odisha are over 400 years old and still stand tall with their amazing artwork!",
      color: "from-[#F4976C] to-[#FFD166]"
    },
    {
      id: 3,
      title: "Wooden Carvings",
      emoji: "🪵",
      description: "Skilled artisans create beautiful sculptures and decorative items from wood, showing incredible craftsmanship.",
      funFact: "The famous Jagannath idols in Puri temple are made of sacred neem wood and replaced every 12-19 years!",
      color: "from-[#FFD166] to-[#06D6A0]"
    },
    {
      id: 4,
      title: "Silver Filigree",
      emoji: "💍",
      description: "Delicate silver jewelry made by twisting thin silver wires into intricate designs and patterns.",
      funFact: "Cuttack's silver filigree work is so fine that artisans work with wires thinner than a strand of hair!",
      color: "from-[#06D6A0] to-[#6DCFF6]"
    },
    {
      id: 5,
      title: "Pattachitra Paintings",
      emoji: "🖼️",
      description: "Traditional scroll paintings with detailed artwork showing stories of gods, goddesses, and nature.",
      funFact: "Pattachitra artists use natural colors made from stones, vegetables, and flowers - no artificial paints!",
      color: "from-[#6DCFF6] to-[#A5D8FF]"
    },
    {
      id: 6,
      title: "Sambalpuri Textiles",
      emoji: "👗",
      description: "Beautiful handwoven sarees and fabrics with unique tie-dye patterns created through traditional methods.",
      funFact: "Each Sambalpuri saree can take 15-20 days to weave and has over 250 different traditional designs!",
      color: "from-[#A5D8FF] to-[#9D4EDD]"
    }
  ];

  if (user?.total_osp < 1000) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-white rounded-3xl p-12 text-center shadow-xl">
          <div className="text-8xl mb-6">🔒</div>
          <h2 className="font-poppins font-bold text-3xl text-[#1a1a2e] mb-4">
            Heritage Zone Locked
          </h2>
          <p className="font-inter text-lg text-[#6B7280] mb-6">
            Keep learning and earning OSP points to unlock this special zone!
          </p>
          <div className="bg-gradient-to-r from-[#6DCFF6]/20 to-[#F4976C]/20 rounded-2xl p-6">
            <div className="flex items-center justify-center gap-3">
              <Sparkles className="text-[#F4976C]" size={32} />
              <div>
                <p className="font-inter text-sm text-[#6B7280]">Your Progress</p>
                <p className="font-poppins font-bold text-2xl text-[#1a1a2e]">
                  {user?.total_osp} / 1000 OSP
                </p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
              <div
                className="bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] h-3 rounded-full transition-all duration-500"
                style={{ width: `${(user?.total_osp / 1000) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 pb-20 md:pb-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="text-6xl mb-4">🏛️✨</div>
        <h1 className="font-poppins font-bold text-4xl md:text-5xl text-[#1a1a2e] mb-3">
          Odisha Heritage Zone
        </h1>
        <p className="font-inter text-lg text-[#6B7280] max-w-2xl mx-auto">
          Congratulations! Explore the beautiful art and culture of Odisha, India
        </p>
      </div>

      {/* Congratulations Banner */}
      <div className="bg-gradient-to-r from-[#FFD166] to-[#F4976C] rounded-3xl p-8 md:p-12 text-white mb-12 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="text-7xl">🎉</div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-poppins font-bold text-3xl mb-3">
              Amazing Achievement!
            </h2>
            <p className="font-inter text-lg leading-relaxed">
              You've earned <span className="font-bold">1000 OSP</span> and unlocked the Heritage Zone! 
              Now you can explore the rich cultural heritage of Odisha while learning about space. 
              This shows how science and culture connect beautifully! 🌟
            </p>
          </div>
        </div>
      </div>

      {/* Heritage Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {heritageItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            {/* Header with Gradient */}
            <div className={`bg-gradient-to-r ${item.color} p-6 text-center`}>
              <div className="text-6xl mb-3">{item.emoji}</div>
              <h3 className="font-poppins font-bold text-xl text-white">
                {item.title}
              </h3>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="font-inter text-[#6B7280] leading-relaxed mb-4">
                {item.description}
              </p>

              {/* Fun Fact */}
              <div className="bg-gradient-to-r from-[#6DCFF6]/10 to-[#F4976C]/10 rounded-xl p-4 border-l-4 border-[#F4976C]">
                <div className="flex items-start gap-2">
                  <div className="text-2xl">💡</div>
                  <div>
                    <p className="font-poppins font-bold text-sm text-[#1a1a2e] mb-1">
                      Fun Fact!
                    </p>
                    <p className="font-inter text-sm text-[#6B7280] leading-relaxed">
                      {item.funFact}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Connection to Space */}
      <div className="mt-12 bg-gradient-to-br from-[#1a1a2e] to-[#0f3460] rounded-3xl p-8 md:p-12 text-white">
        <div className="flex items-start gap-4 mb-6">
          <BookOpen className="text-[#FFD166]" size={40} />
          <div>
            <h2 className="font-poppins font-bold text-3xl mb-3">
              Connecting Culture and Space 🌟
            </h2>
            <p className="font-inter text-lg leading-relaxed text-white/90">
              Just like how space exploration requires creativity, precision, and teamwork, 
              Odisha's artisans have used these same qualities for centuries to create 
              beautiful art and crafts!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-4xl mb-3">🎨</div>
            <h3 className="font-poppins font-bold text-xl mb-2">Creativity</h3>
            <p className="font-inter text-white/80">
              Artists and astronauts both need imagination to create something new and wonderful!
            </p>
          </div>

          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-4xl mb-3">🔬</div>
            <h3 className="font-poppins font-bold text-xl mb-2">Precision</h3>
            <p className="font-inter text-white/80">
              Silver filigree work and spacecraft engineering both require incredible attention to detail!
            </p>
          </div>

          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="font-poppins font-bold text-xl mb-2">Teamwork</h3>
            <p className="font-inter text-white/80">
              Creating traditional crafts and exploring space both need people working together!
            </p>
          </div>

          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="font-poppins font-bold text-xl mb-2">Learning</h3>
            <p className="font-inter text-white/80">
              Both traditions pass knowledge from generation to generation, preserving important skills!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
