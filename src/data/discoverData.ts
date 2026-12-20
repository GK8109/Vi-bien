import type { LocalizedText } from '../context/LanguageContext';

export type PillarId =
  | 'dac-san'
  | 'canh-quan'
  | 'van-hoa'
  | 'lang-nghe'
  | 'con-nguoi'
  | 'diem-den';

export interface DiscoverStory {
  id: string;
  pillar: PillarId;
  pillarLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  location: LocalizedText;
  readTime: LocalizedText;
  image: string;
  excerpt: LocalizedText;
  paragraphs: LocalizedText[];
  tip: LocalizedText;
}

export interface RecipeItem {
  id: string;
  title: LocalizedText;
  time: LocalizedText;
  difficulty: LocalizedText;
  bestWith: LocalizedText;
  steps: LocalizedText[];
}

export interface PostcardItem {
  id: string;
  code: string;
  title: LocalizedText;
  location: LocalizedText;
  image: string;
  frontCaption: LocalizedText;
  backMessage: LocalizedText;
  storyNote: LocalizedText;
}

export const PILLARS: { id: 'all' | PillarId; label: LocalizedText }[] = [
  { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
  { id: 'dac-san', label: { vi: 'Đặc sản', en: 'Specialties' } },
  { id: 'canh-quan', label: { vi: 'Cảnh quan', en: 'Landscapes' } },
  { id: 'van-hoa', label: { vi: 'Văn hóa', en: 'Culture' } },
  { id: 'lang-nghe', label: { vi: 'Làng nghề', en: 'Craft Villages' } },
  { id: 'con-nguoi', label: { vi: 'Con người', en: 'People' } },
  { id: 'diem-den', label: { vi: 'Điểm đến', en: 'Destinations' } },
];

export const DISCOVER_STORIES: DiscoverStory[] = [
  {
    id: 'story-dac-san',
    pillar: 'dac-san',
    pillarLabel: { vi: 'Đặc sản', en: 'Specialties' },
    title: {
      vi: 'Hương vị nắng gió trong từng mẻ hải sản khô Trần Đề',
      en: 'Sun, Sea Breeze & Flavor in Tran De Dried Seafood',
    },
    subtitle: {
      vi: 'Từ cá đù, cá khoai đến tôm khô, mực khô gắn với nguồn hải sản cửa biển giàu phù sa.',
      en: 'From croaker and Bombay duck to coastal shrimp and squid shaped by nutrient-rich estuary waters.',
    },
    location: { vi: 'Cửa biển Trần Đề', en: 'Tran De Estuary' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    image: './images/seafood-assortment.jpg',
    excerpt: {
      vi: 'Sự giao thoa giữa sông Hậu và biển Đông tạo nên nguồn hải sản đậm vị, là nền tảng để các hộ dân làm nên những mẻ khô đặc trưng.',
      en: 'Where the Hau River meets the East Sea, rich brackish waters yield naturally savory seafood ideal for traditional sun-drying.',
    },
    paragraphs: [
      {
        vi: 'Trần Đề vốn được biết đến như vựa hải sản lớn bậc nhất ven biển miền Tây. Nhờ vị trí ngay cửa biển, nguồn tôm, mực, cá tươi luôn dồi dào mỗi khi đoàn tàu cập bến sáng sớm.',
        en: 'Tran De is widely known as one of the richest coastal seafood hubs in the Mekong Delta. Each dawn, fishing boats land fresh shrimp, squid, and coastal fish right at the estuary.',
      },
      {
        vi: 'Thay vì chỉ bày bán riêng lẻ trong túi ni-lông thông thường, VỊ BIỂN cùng các hộ cung ứng lựa chọn sản phẩm đạt độ ráo, mùi thơm tự nhiên, giữ đầy đủ thông tin nguồn gốc, hạn sử dụng và hướng dẫn bảo quản rõ ràng.',
        en: 'Instead of selling items loosely in plain bags, VI BIEN partners with trusted local households to select naturally dried batches packed cleanly with traceable origin, expiry info, and storage instructions.',
      },
      {
        vi: 'Mỗi gói khô mang theo không chỉ vị mặn mòi của biển mà còn là câu chuyện mưu sinh bền bỉ, nay được gói ghém chỉn chu hơn để xứng đáng làm món quà biếu ý nghĩa.',
        en: 'Every sealed pack carries the aroma of the coast and the pride of local families, presented thoughtfully as a keepsake-worthy gift.',
      },
    ],
    tip: {
      vi: 'Mẹo chọn khô ngon: miếng khô có mùi thơm dịu tự nhiên, bề mặt ráo không ẩm dính và màu sắc hài hòa.',
      en: 'Selection tip: choose dried seafood with a clean ocean aroma, dry surface, and natural sun-cured color.',
    },
  },
  {
    id: 'story-canh-quan',
    pillar: 'canh-quan',
    pillarLabel: { vi: 'Cảnh quan', en: 'Landscapes' },
    title: {
      vi: 'Hoàng hôn Biển Mỏ Ó & dải rừng ngập mặn yên bình',
      en: 'Sunset Over Mo O Beach & Coastal Mangroves',
    },
    subtitle: {
      vi: 'Khoảnh khắc mặt trời chạm mặt nước phẳng lặng bên thảm rừng bần, đước xanh mát.',
      en: 'Golden light reflecting across calm coastal shallows lined with lush mangrove greenery.',
    },
    location: { vi: 'Khu du lịch sinh thái Biển Mỏ Ó', en: 'Mo O Eco-Coastal Area' },
    readTime: { vi: '2 phút đọc', en: '2 min read' },
    image: './images/trande-mo-o.jpg',
    excerpt: {
      vi: 'Không ồn ào náo nhiệt, Biển Mỏ Ó chinh phục du khách bằng nét hoang sơ, không khí trong lành và sắc chiều vàng cam đầy thi vị.',
      en: 'Quiet and unhurried, Mo O welcomes visitors with pristine tidal breezes, wooden boardwalks, and glowing coral sunsets.',
    },
    paragraphs: [
      {
        vi: 'Chỉ cách trung tâm Trần Đề không xa, Biển Mỏ Ó mở ra không gian sinh thái đặc trưng của vùng bãi bồi phù sa ven biển Nam Bộ. Đường cầu gỗ uốn lượn giữa rừng ngập mặn là nơi lý tưởng để hít thở gió biển.',
        en: 'A short ride from Tran De center, Mo O showcases the signature mangrove ecology of southern Vietnam’s alluvial coastline, inviting slow walks along rustic wooden trails.',
      },
      {
        vi: 'Vào buổi chiều muộn, khi thủy triều rút nhẹ, cả mặt bãi như tấm gương lớn phản chiếu ánh hoàng hôn rực rỡ — cũng chính là nguồn cảm hứng cho sắc cam ấm trên logo của VỊ BIỂN.',
        en: 'At dusk, receding tides turn the shallows into a shimmering mirror reflecting coral-gold skies — inspiring the warm sunset hue inside the VI BIEN emblem.',
      },
      {
        vi: 'Nếu ghé thăm, bạn đừng quên giữ gìn vệ sinh môi trường, hạn chế rác thải nhựa dùng một lần để vẻ đẹp xanh mát ấy còn mãi với thế hệ sau.',
        en: 'When visiting, help protect this coastal sanctuary by carrying out waste and choosing reusable or biodegradable packaging.',
      },
    ],
    tip: {
      vi: 'Thời điểm đẹp nhất để ngắm cảnh là từ 16:30 đến 18:00, nhớ mang theo mũ rộng vành và nước uống cá nhân.',
      en: 'Best visiting hours are 4:30 PM to 6:00 PM; bring a sun hat and reusable water bottle.',
    },
  },
  {
    id: 'story-van-hoa',
    pillar: 'van-hoa',
    pillarLabel: { vi: 'Văn hóa', en: 'Culture' },
    title: {
      vi: 'Lễ hội Nghinh Ông – Dấu ấn tín ngưỡng vùng cửa biển',
      en: 'Nghinh Ong Festival – Living Maritime Heritage',
    },
    subtitle: {
      vi: 'Sắc cờ rực rỡ trên sóng nước và lời cầu nguyện mưa thuận gió hòa, tàu về đầy ắp cá tôm.',
      en: 'Colorful pennants fluttering above sunlit waves in gratitude for safe voyages and bountiful harvests.',
    },
    location: { vi: 'Lăng Ông & cửa biển Trần Đề', en: 'Ong Temple & Tran De Estuary' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    image: './images/trande-nghinh-ong.jpg',
    excerpt: {
      vi: 'Mỗi mùa lễ hội, hàng chục đoàn tàu kết hoa giăng cờ cùng nhau rước lễ trên biển, gắn kết cộng đồng ngư dân bao thế hệ.',
      en: 'Each festival season, decorated fishing boats sail in harmony across the estuary, uniting coastal generations in shared gratitude.',
    },
    paragraphs: [
      {
        vi: 'Với người dân miền biển Trần Đề, Lễ hội Nghinh Ông (thường diễn ra vào tháng 3 âm lịch) là dịp sinh hoạt văn hóa cộng đồng lớn nhất trong năm. Người dân gửi gắm lòng biết ơn đối với biển cả và cầu mong những chuyến ra khơi bình an.',
        en: 'For fishing families in Tran De, the Nghinh Ong Festival (typically held in the 3rd lunar month) is the year’s most cherished gathering — honoring the ocean and wishing safe passages at sea.',
      },
      {
        vi: 'Không khí lễ hội rộn ràng tiếng trống, đoàn thuyền rực màu cờ hoa cùng sự giao thoa văn hóa đặc sắc giữa các cộng đồng Kinh – Khmer – Hoa tại địa phương.',
        en: 'Drums echo across the harbor as flag-adorned wooden vessels glide past, celebrating the vibrant cultural harmony of Kinh, Khmer, and Hoa communities.',
      },
      {
        vi: 'Thông qua bưu ảnh và website số gắn trên mỗi hộp quà, VỊ BIỂN mong muốn những câu chuyện văn hóa này theo chân du khách đi xa hơn sau mỗi chuyến du lịch.',
        en: 'Through printed postcards and QR-linked stories inside each gift box, VI BIEN helps this coastal heritage travel far beyond a single weekend trip.',
      },
    ],
    tip: {
      vi: 'Hãy theo dõi thông tin địa phương vào dịp tháng 3 âm lịch để trải nghiệm trực tiếp không khí rước lễ trên biển.',
      en: 'Check local calendars around the 3rd lunar month if you wish to witness the ceremonial sea procession.',
    },
  },
  {
    id: 'story-lang-nghe',
    pillar: 'lang-nghe',
    pillarLabel: { vi: 'Làng nghề', en: 'Craft Villages' },
    title: {
      vi: 'Đôi bàn tay giữ lửa tại làng nghề phơi cá khô truyền thống',
      en: 'Keeping Tradition Alive in the Dried-Fish Craft Village',
    },
    subtitle: {
      vi: 'Những giàn tre thẳng tắp đón nắng sớm và bí quyết canh độ mặn, độ gió qua nhiều thế hệ.',
      en: 'Rows of bamboo drying racks bathed in morning sun, guided by generations of coastal craft.',
    },
    location: { vi: 'Các cơ sở chế biến ven biển Trần Đề', en: 'Coastal Workshops, Tran De' },
    readTime: { vi: '3 phút đọc', en: '3 min read' },
    image: './images/trande-craft.jpg',
    excerpt: {
      vi: 'Làm khô nghe tưởng đơn giản nhưng đòi hỏi sự tỉ mỉ từ khâu chọn cá tươi, làm sạch, ướp vừa vị đến trở mặt dưới nắng đúng giờ.',
      en: 'Sun-drying seafood looks effortless, yet relies on careful selection, clean preparation, gentle seasoning, and exact sun timing.',
    },
    paragraphs: [
      {
        vi: 'Từ sáng tinh mơ khi sương biển chưa tan hẳn, các hộ làm khô đã bắt đầu sơ chế mẻ cá tươi vừa lên bờ. Độ ngọt của khô quyết định ngay từ độ tươi của nguyên liệu đầu vào.',
        en: 'Before the morning mist lifts, craft households sort and prep the freshest catch off the boats. Quality starts with freshness at daybreak.',
      },
      {
        vi: 'Nắng Trần Đề không quá gắt nhưng có gió biển thổi đều giúp cá khô se bề mặt mà vẫn giữ được độ dẻo ngọt bên trong. Mỗi mẻ cá đều được canh giờ lật trở cẩn thận.',
        en: 'Steady sea breezes paired with warm sunshine dry the fish evenly, sealing in tender sweetness without harsh saltiness.',
      },
      {
        vi: 'Một lợi thế lớn của VỊ BIỂN là có sự kết nối trực tiếp với hoạt động sản xuất hải sản khô ngay từ gia đình thành viên, giúp kiểm soát nguồn hàng minh bạch và hỗ trợ sinh kế địa phương.',
        en: 'Because one of our team members’ families directly produces dried seafood, VI BIEN maintains transparent sourcing while supporting neighborhood livelihoods.',
      },
    ],
    tip: {
      vi: 'Khi mua quà cho người ở xa, ưu tiên gói hút chân không để giữ trọn mùi thơm và hạn chế tỏa mùi khi di chuyển.',
      en: 'For long-distance travel, choose vacuum-sealed pouches to lock in aroma and pack cleanly in luggage.',
    },
  },
  {
    id: 'story-con-nguoi',
    pillar: 'con-nguoi',
    pillarLabel: { vi: 'Con người', en: 'People' },
    title: {
      vi: 'Bình minh Cảng cá & nét chân chất của người dân miền biển',
      en: 'Harbor Dawn & the Warm Spirit of Coastal People',
    },
    subtitle: {
      vi: 'Nụ cười hào sảng, sự gắn bó với từng con nước và tinh thần hiếu khách mộc mạc.',
      en: 'Open smiles, deep respect for the tides, and heartfelt hospitality along the wharf.',
    },
    location: { vi: 'Cảng cá Trần Đề', en: 'Tran De Fishing Port' },
    readTime: { vi: '2 phút đọc', en: '2 min read' },
    image: './images/trande-port.jpg',
    excerpt: {
      vi: 'Điều đọng lại lâu nhất sau mỗi chuyến đi Trần Đề đôi khi không chỉ là món ăn ngon, mà còn là sự thân tình của con người nơi cửa biển.',
      en: 'What lingers longest after visiting Tran De is often not just the food, but the warmth and resilience of its coastal community.',
    },
    paragraphs: [
      {
        vi: 'Khi bầu trời chuyển sắc cam hồng, Cảng cá Trần Đề bừng tỉnh với nhịp điệu rộn ràng: tàu cập bến, tiếng gọi nhau thân quen và những giỏ hải sản óng ánh dưới nắng sớm.',
        en: 'As the sky turns peach and coral, the fishing port awakens with rhythmic energy — engines humming home, friendly greetings, and baskets glistening in early light.',
      },
      {
        vi: 'Cũng chính từ môi trường đầy sức sống ấy, thế hệ học sinh Trường THCS và THPT Trần Đề muốn góp một phần nhỏ bé qua công nghệ số để quảng bá quê hương theo cách trẻ trung hơn.',
        en: 'Inspired by this lively harbor, students at Tran De Middle & High School are combining digital storytelling with local craft to share their hometown with fresh energy.',
      },
      {
        vi: 'Mỗi lời cảm ơn trên tấm bưu ảnh là một lời chào mến khách gửi từ vùng biển Trần Đề đến người nhận quà ở mọi miền đất nước.',
        en: 'Every note printed on a keepsake postcard carries a warm coastal greeting from Tran De to recipients near and far.',
      },
    ],
    tip: {
      vi: 'Dậy sớm quanh 5:30 – 6:30 để cảm nhận trọn vẹn khoảnh khắc bình minh và nhịp sống sôi động tại cảng cá.',
      en: 'Rise around 5:30–6:30 AM to experience golden sunrise views and authentic harbor life.',
    },
  },
  {
    id: 'story-diem-den',
    pillar: 'diem-den',
    pillarLabel: { vi: 'Điểm đến', en: 'Destinations' },
    title: {
      vi: 'Tuyến tàu cao tốc Trần Đề – Côn Đảo: Cửa ngõ kết nối hành trình',
      en: 'Tran De – Con Dao High-Speed Ferry: Gateway to the Sea',
    },
    subtitle: {
      vi: 'Trạm trung chuyển thuận tiện biến Trần Đề thành điểm dừng chân mua quà đầy cảm hứng.',
      en: 'A vibrant coastal gateway turning every island voyage into a chance to discover Tran De.',
    },
    location: { vi: 'Bến tàu cao tốc Trần Đề', en: 'Tran De High-Speed Ferry Terminal' },
    readTime: { vi: '2 phút đọc', en: '2 min read' },
    image: './images/trande-ferry.jpg',
    excerpt: {
      vi: 'Mỗi chuyến tàu cao tốc ra Côn Đảo kết nối hàng nghìn lượt du khách — mở ra cơ hội đưa câu chuyện đặc sản Trần Đề đi khắp mọi nơi.',
      en: 'High-speed ferries linking the mainland to Con Dao bring travelers daily through Tran De — turning our gift box into a natural travel companion.',
    },
    paragraphs: [
      {
        vi: 'Tuyến tàu cao tốc Trần Đề – Côn Đảo giúp hành trình từ miền Tây ra đảo trở nên nhanh chóng và thuận tiện hơn bao giờ hết. Nhiều du khách tranh thủ dừng chân tham quan, ăn uống và chọn mua hải sản khô làm quà.',
        en: 'The Tran De – Con Dao high-speed ferry makes island travel faster and easier than ever, giving travelers a perfect stopover for local food and coastal souvenirs.',
      },
      {
        vi: 'VỊ BIỂN thiết kế hộp quà gọn gàng, sạch sẽ, không ám mùi và có quai xách tiện lợi — phù hợp hoàn hảo cho hành khách mang lên tàu hoặc gửi làm quà ngay sau chuyến đi.',
        en: 'VI BIEN packages are designed to be tidy, odor-sealed, and easy to carry aboard — fitting smoothly into weekend bags and family reunions.',
      },
      {
        vi: 'Chỉ cần quét mã QR trên hộp khi đang ngồi trên tàu hoặc khi đã trở về nhà, bạn vẫn có thể tiếp tục khám phá văn hóa, cảnh quan và ẩm thực Trần Đề trọn vẹn.',
        en: 'By scanning the QR card on deck or back home, the journey continues online through curated local stories and recipes.',
      },
    ],
    tip: {
      vi: 'Hành khách nên có mặt tại bến tàu trước giờ khởi hành khoảng 45–60 phút để làm thủ tục thoải mái.',
      en: 'Arrive 45–60 minutes before ferry departure for smooth boarding and relaxed last-minute souvenir pickup.',
    },
  },
];

export const SEAFOOD_RECIPES: RecipeItem[] = [
  {
    id: 'rec-nuong',
    title: {
      vi: 'Mực khô / cá khoai nướng thơm lừng',
      en: 'Aromatic Grilled Squid / Bombay Duck',
    },
    time: { vi: '5 phút', en: '5 mins' },
    difficulty: { vi: 'Rất dễ', en: 'Easy' },
    bestWith: { vi: 'Mực khô câu, Khô cá khoai, Cá chỉ vàng', en: 'Dried squid, Bombay duck, Yellowstripe scad' },
    steps: [
      {
        vi: 'Làm sạch bề mặt nhẹ nhàng, nướng trên than hồng hoặc nồi chiên không dầu 180°C trong 3–4 phút.',
        en: 'Brush lightly and grill over charcoal or air-fry at 180°C for 3–4 minutes.',
      },
      {
        vi: 'Trở đều tay tránh cháy xém để giữ vị ngọt tự nhiên.',
        en: 'Flip once halfway to keep the natural sweetness from scorching.',
      },
      {
        vi: 'Đập nhẹ cho mềm tơi, xé sợi ăn kèm tương ớt vắt chanh.',
        en: 'Pound gently, shred, and enjoy with lime-squeezed chili sauce.',
      },
    ],
  },
  {
    id: 'rec-chien',
    title: {
      vi: 'Khô cá đù chiên giòn chấm mắm me',
      en: 'Crispy Pan-Fried Croaker & Tamarind Dip',
    },
    time: { vi: '10 phút', en: '10 mins' },
    difficulty: { vi: 'Dễ', en: 'Easy' },
    bestWith: { vi: 'Khô cá đù, Khô cá dứa / lù đù tẩm vị', en: 'Dried croaker, Seasoned dried fish' },
    steps: [
      {
        vi: 'Ngâm nhanh khô với nước ấm 3–5 phút rồi thấm ráo để cá đỡ mặn và không bị dai.',
        en: 'Rinse briefly in warm water for 3–5 minutes and pat dry for tender texture.',
      },
      {
        vi: 'Chiên lửa nhỏ vừa ngập dầu đến khi vàng đều hai mặt.',
        en: 'Pan-fry over gentle heat until crisp and golden on both sides.',
      },
      {
        vi: 'Dọn nóng cùng cơm trắng, dưa leo và chén mắm me chua ngọt.',
        en: 'Serve hot beside steamed rice, sliced cucumber, and tangy tamarind sauce.',
      },
    ],
  },
  {
    id: 'rec-goi',
    title: {
      vi: 'Gỏi xoài xanh trộn khô biển & tôm khô',
      en: 'Green Mango & Coastal Dried Seafood Salad',
    },
    time: { vi: '15 phút', en: '15 mins' },
    difficulty: { vi: 'Trung bình', en: 'Medium' },
    bestWith: { vi: 'Tôm khô biển, Khô cá khoai, Cá chỉ vàng', en: 'Dried shrimp, Bombay duck, Scad' },
    steps: [
      {
        vi: 'Bào sợi xoài xanh chua dịu, thêm rau răm và hành phi thơm.',
        en: 'Julienne crisp green mango, add Vietnamese coriander and fried shallots.',
      },
      {
        vi: 'Trộn khô đã nướng xé sợi cùng tôm khô ngâm mềm với nước mắm đường tỏi ớt.',
        en: 'Toss shredded grilled fish and soaked dried shrimp with sweet-chili lime dressing.',
      },
      {
        vi: 'Rắc đậu phộng rang giã dập và thưởng thức ngay cho giòn ngon.',
        en: 'Finish with crushed roasted peanuts and serve immediately.',
      },
    ],
  },
];

export const POSTCARDS: PostcardItem[] = [
  {
    id: 'pc-01',
    code: '01/06',
    title: { vi: 'Bình minh Cảng cá Trần Đề', en: 'Sunrise at Tran De Port' },
    location: { vi: 'Cửa biển Trần Đề', en: 'Tran De Estuary' },
    image: './images/trande-port.jpg',
    frontCaption: {
      vi: 'Sắc cam rực rỡ trên những con thuyền vươn khơi.',
      en: 'Golden morning light across wooden fishing boats.',
    },
    backMessage: {
      vi: 'Gửi bạn chút nắng sớm cửa biển Trần Đề — nơi mỗi buổi bình minh đều bắt đầu bằng tiếng sóng và hy vọng.',
      en: 'Sending you a slice of Tran De sunrise — where every morning begins with sea breeze and quiet hope.',
    },
    storyNote: {
      vi: 'Mỗi hộp quà Vị Biển gồm 02 bưu ảnh chọn ngẫu nhiên từ bộ sưu tập 06 tấm.',
      en: 'Each Vi Bien gift box includes 02 surprise postcards drawn from our 6-card collection.',
    },
  },
  {
    id: 'pc-02',
    code: '02/06',
    title: { vi: 'Hoàng hôn Biển Mỏ Ó', en: 'Mo O Mangrove Sunset' },
    location: { vi: 'Biển Mỏ Ó', en: 'Mo O Beach' },
    image: './images/trande-mo-o.jpg',
    frontCaption: {
      vi: 'Mặt nước phẳng lặng soi bóng rừng ngập mặn xanh mướt.',
      en: 'Tranquil waters mirroring lush coastal mangroves.',
    },
    backMessage: {
      vi: 'Chúc bạn luôn giữ được khoảng trời bình yên như hoàng hôn Mỏ Ó bên cạnh những ngày bận rộn.',
      en: 'May you always carry a quiet horizon like Mo O at sunset through busy days.',
    },
    storyNote: {
      vi: 'Mỏ Ó là điểm dừng chân sinh thái nổi bật dành cho du khách yêu thiên nhiên.',
      en: 'Mo O is a favorite eco-tourism stop for travelers seeking peaceful coastal trails.',
    },
  },
  {
    id: 'pc-03',
    code: '03/06',
    title: { vi: 'Chuyến tàu ra Côn Đảo', en: 'Voyage to Con Dao' },
    location: { vi: 'Bến tàu cao tốc', en: 'High-Speed Ferry Pier' },
    image: './images/trande-ferry.jpg',
    frontCaption: {
      vi: 'Cánh cửa mở ra hành trình khám phá đảo ngọc.',
      en: 'Gateway connecting mainland Mekong to the islands.',
    },
    backMessage: {
      vi: 'Cảm ơn bạn đã đồng hành trên chuyến hải trình qua Trần Đề. Hẹn ngày trở lại miền biển nắng gió!',
      en: 'Thank you for passing through Tran De on your island voyage. Come back anytime!',
    },
    storyNote: {
      vi: 'Tuyến tàu cao tốc Trần Đề – Côn Đảo giúp gắn kết đặc sản với du lịch.',
      en: 'The ferry route links local specialty makers directly with curious travelers.',
    },
  },
  {
    id: 'pc-04',
    code: '04/06',
    title: { vi: 'Rộn ràng Lễ hội Nghinh Ông', en: 'Nghinh Ong Festival' },
    location: { vi: 'Vùng biển Trần Đề', en: 'Tran De Coast' },
    image: './images/trande-nghinh-ong.jpg',
    frontCaption: {
      vi: 'Sắc cờ hoa rực sáng trong ngày hội lớn của ngư dân.',
      en: 'Vibrant pennants celebrating the sea and safe voyages.',
    },
    backMessage: {
      vi: 'Chúc hành trình của bạn luôn thuận buồm xuôi gió như những đoàn thuyền mùa lễ hội Nghinh Ông.',
      en: 'Wishing you smooth sails and abundant joy like the boats of Nghinh Ong.',
    },
    storyNote: {
      vi: 'Nét di sản văn hóa cộng đồng gắn liền đời sống ngư dân miền Tây.',
      en: 'A living cultural tradition uniting coastal communities across generations.',
    },
  },
  {
    id: 'pc-05',
    code: '05/06',
    title: { vi: 'Nắng gió làng nghề khô', en: 'Artisan Drying Racks' },
    location: { vi: 'Làng nghề Trần Đề', en: 'Tran De Craft Village' },
    image: './images/trande-craft.jpg',
    frontCaption: {
      vi: 'Bí quyết phơi nắng tự nhiên giữ trọn hương vị quê nhà.',
      en: 'Traditional sun-drying preserving pure hometown flavor.',
    },
    backMessage: {
      vi: 'Từng mẻ khô mang theo nắng gió và sự tỉ mỉ của những hộ gia đình gắn bó với nghề biển.',
      en: 'Every batch holds coastal sunshine and the dedicated care of local families.',
    },
    storyNote: {
      vi: 'Vị Biển hướng đến mở rộng kênh tiêu thụ bền vững cho hộ sản xuất nhỏ.',
      en: 'Vi Bien helps small-scale drying households reach new gift buyers directly.',
    },
  },
  {
    id: 'pc-06',
    code: '06/06',
    title: { vi: 'Hương vị trọn vẹn của biển', en: 'Flavors of the Coast' },
    location: { vi: 'Quà tặng Vị Biển', en: 'Vi Bien Gift Collection' },
    image: './images/souvenir-postcards.jpg',
    frontCaption: {
      vi: 'Gói ghém ẩm thực, ký ức và lời chào từ Trần Đề.',
      en: 'Culinary craft, keepsakes, and stories in one gift.',
    },
    backMessage: {
      vi: 'Mỗi món quà được trao đi là thêm một câu chuyện đẹp về vùng đất Trần Đề được lan tỏa.',
      en: 'Each gift shared carries another heartfelt story of Tran De to new hands.',
    },
    storyNote: {
      vi: 'Bưu ảnh in trên giấy dày dặn, mặt sau có khung viết lời nhắn thủ công.',
      en: 'Printed on thick textured stock with space on the back for handwritten notes.',
    },
  },
];
