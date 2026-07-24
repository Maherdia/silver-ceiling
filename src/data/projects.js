const projects = [
  {
    id: "king-khaled-foundation",
    title: "King Khaled Foundation Head Office",
    client: "King Khaled Foundation",
    location: "Riyadh, Saudi Arabia",
    category: "Commercial",
    description:
      "Silver Ceiling carried out contracting and interior finishing works for the foundation’s head office. The scope focused on delivering practical, well-finished administrative spaces while coordinating architectural details, interior elements, and final execution requirements.",
  },
  {
    id: "prince-abdulaziz-palace",
    title: "HRH Prince Abdulaziz Bin Abdullah Palace",
    client: "",
    location: "Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "The project involved renovation and finishing works for a private bedroom suite within the palace. Silver Ceiling handled the interior improvements, decorative finishes, and detailed execution required to create a refined and comfortable private space.",
  },
  {
    id: "king-salman-social-center",
    title: "King Salman Social Center",
    client: "King Salman Social Center",
    location: "Riyadh, Saudi Arabia",
    category: "Community",
    description:
      "Silver Ceiling developed and finished the ladies’ entertainment area at King Salman Social Center. The works included interior preparation, finishing, architectural coordination, and the delivery of a welcoming environment suited to the center’s community activities.",
  },
  {
    id: "prince-mansour-palace",
    title: "HRH Prince Mansour Bin Saad Palace",
    client: "",
    location: "Diriyah, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling delivered turnkey construction and finishing works for this private palace. The project covered coordinated execution across architectural, interior, and finishing disciplines, with close attention to quality, functionality, and final presentation.",
  },
  {
    id: "princess-alanoud-commercial-building",
    title: "Princess Alanoud Bint Turki Commercial Building",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Commercial",
    description:
      "This commercial project included integrated design and construction services. Silver Ceiling coordinated the architectural concept, construction requirements, interior works, and final finishes to deliver a complete commercial building solution.",
  },
  {
    id: "albeer-alkhairiah-farmhouse",
    title: "Albeer Alkhairiah Farmhouse",
    client: "",
    location: "Diriyah, Saudi Arabia",
    category: "Renovation",
    description:
      "Silver Ceiling completed renovation and improvement works for the farmhouse and its surrounding spaces. The scope focused on upgrading the property, improving usability, refreshing finishes, and preserving the character of the private rural setting.",
  },
  {
    id: "rosa-farm",
    title: "Rosa Farm",
    client: "",
    location: "Diriyah, Saudi Arabia",
    category: "Landscape & Outdoor",
    description:
      "The Rosa Farm project included development works for a tent city, spa area, traditional house surroundings, and staff facilities. Silver Ceiling coordinated the outdoor, landscape, architectural, and support works as one integrated development.",
  },
  {
    id: "princess-munira-palace",
    title: "Princess Munira Bint Turki Palace",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Interior Fit-Out",
    description:
      "Silver Ceiling carried out interior finishing and architectural works for the private palace. The project required careful coordination of decorative details, surfaces, ceilings, doors, and interior elements to achieve a consistent high-quality finish.",
  },
  {
    id: "prince-fahad-farm-house",
    title: "HRH Prince Fahad Bin Bandar Farm House",
    client: "",
    location: "AlUla, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling provided full design and construction services for the main palace, prince diwaniyah, annex area, and surrounding lake zone. The project combined residential, hospitality, landscape, and outdoor components within one coordinated development.",
  },
  {
    id: "sheikh-khaled-alrasheed-palace",
    title: "Sheikh Khaled Alrasheed Palace",
    client: "",
    location: "Hittin, Riyadh",
    category: "Renovation",
    description:
      "The palace underwent comprehensive renovation and finishing works led by Silver Ceiling. The scope included upgrading interior spaces, renewing architectural finishes, coordinating decorative details, and improving the overall quality of the residence.",
  },
  {
    id: "sheikh-abdulrahman-alrasheed-palace",
    title: "Sheikh Abdulrahman Alrasheed Palace",
    client: "",
    location: "Hittin, Riyadh",
    category: "Renovation",
    description:
      "Silver Ceiling completed renovation and interior improvement works for this private palace. The project focused on modernizing key spaces while maintaining a cohesive architectural character and delivering carefully executed finishing details.",
  },
  {
    id: "sheikh-ahmed-alrasheed-palace",
    title: "Sheikh Ahmed Alrasheed Palace",
    client: "",
    location: "Hittin, Riyadh",
    category: "Renovation",
    description:
      "This project involved palace renovation, architectural enhancement, and interior finishing. Silver Ceiling coordinated the improvement works across multiple spaces to deliver a refreshed residence with consistent materials, details, and workmanship.",
  },
  {
    id: "euro-camp",
    title: "Euro Camp",
    client: "",
    location: "Ammariah, Saudi Arabia",
    category: "Renovation",
    description:
      "Silver Ceiling carried out renovation and improvement works for the camp facilities. The project focused on enhancing comfort, updating finishes, improving the use of indoor and outdoor areas, and delivering a more functional hospitality environment.",
  },
  {
    id: "prince-fahad-bin-bandar-palace",
    title: "HRH Prince Fahad Bin Bandar Palace",
    client: "",
    location: "Olaya, Riyadh",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling completed renovation and finishing works for this private palace in Olaya. The scope included coordinated interior upgrades, decorative finishing, architectural detailing, and final execution across selected residential areas.",
  },
  {
    id: "royal-palaces-sharma",
    title: "Royal Palaces",
    client: "",
    location: "Sharma, Saudi Arabia",
    category: "Architectural Details",
    description:
      "The works included custom stainless-steel and wooden architectural elements for royal palace environments. Silver Ceiling delivered specialized fabrication, installation, and finishing with attention to material quality, alignment, and detailed workmanship.",
  },
  {
    id: "najla-almohaya-office",
    title: "Najla Almohaya Office",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Commercial",
    description:
      "Silver Ceiling carried out interior finishing and architectural works for the private office. The project focused on producing a professional workplace through coordinated finishes, functional planning, decorative details, and carefully managed execution.",
  },
  {
    id: "princess-munira-country-villa",
    title: "Princess Munira Bint Turki Country Villa",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling provided design and construction services for the private country villa. The project included architectural planning, coordinated construction, interior works, and the final delivery of a complete residential environment.",
  },
  {
    id: "princess-munira-pool-villa",
    title: "Princess Munira Bint Turki Swimming Pool Villa",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Pools & Wellness",
    description:
      "This private villa project combined residential construction with integrated swimming-pool facilities. Silver Ceiling coordinated the villa, pool environment, surrounding finishes, and supporting architectural works as a unified development.",
  },
  {
    id: "princess-munira-guest-villa",
    title: "Princess Munira Bint Turki Guest Villa",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling designed and constructed a dedicated guest villa within the private property. The scope included architectural development, construction, interior finishing, and the creation of comfortable guest accommodation.",
  },
  {
    id: "king-salman-male-extension",
    title: "King Salman Social Center Male Extension",
    client: "King Salman Social Center",
    location: "Riyadh, Saudi Arabia",
    category: "Community",
    description:
      "Silver Ceiling delivered the design and development of a new male extension for King Salman Social Center. The work focused on integrating the new area with the existing facility while supporting its functional and community requirements.",
  },
  {
    id: "king-salman-preschool",
    title: "King Salman Social Center Preschool Area",
    client: "King Salman Social Center",
    location: "Riyadh, Saudi Arabia",
    category: "Community",
    description:
      "The preschool area was developed as a safe, practical, and welcoming environment for younger users. Silver Ceiling coordinated the planning, interior works, finishing, and functional requirements of the dedicated educational space.",
  },
  {
    id: "prince-fahad-main-palace-alula",
    title: "Prince Fahad Bin Bandar Main Palace",
    client: "",
    location: "AlUla, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling provided architectural design and project delivery services for the main palace in AlUla. The work involved coordinating residential planning, architectural character, interior requirements, and the wider palace environment.",
  },
  {
    id: "sheikh-mohamad-alrogaib-woodworks",
    title: "Sheikh Mohamad Alrogaib Wooden Works",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Architectural Details",
    description:
      "The project included bespoke wooden doors, cladding, decorative elements, and custom joinery. Silver Ceiling managed the detailing, fabrication coordination, finishing, and installation of the architectural woodwork.",
  },
  {
    id: "princess-daad-extension",
    title: "Princess Daad Bint Sultan Extension & Guest Area",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling delivered construction and finishing works for a new residential extension and private guest area. The scope included integrating the additional spaces with the existing property and completing all related interior finishes.",
  },
  {
    id: "prince-fahad-main-palace-jeddah",
    title: "Prince Fahad Bin Bandar Main Palace — Jeddah",
    client: "",
    location: "Jeddah, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "This main palace project included design, construction, and complete finishing services. Silver Ceiling coordinated the architectural, residential, interior, and final execution requirements to deliver a unified private palace environment.",
  },
  {
    id: "prince-abdulaziz-bin-ahmad-extension",
    title: "Prince Abdulaziz Bin Ahmad Palace Extension",
    client: "",
    location: "Riyadh, Saudi Arabia",
    category: "Palaces & Residences",
    description:
      "Silver Ceiling completed construction and finishing works for a new private-palace extension. The project required careful integration with the existing residence, coordinated architectural execution, and consistent interior detailing.",
  },
];

export default projects;