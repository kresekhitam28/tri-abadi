// src/data/caseStudies.js
import { projects } from "./projects";

export const caseStudies = [
  {
    slug: "pengaspalan-akses-pabrik-cikupa",
    path: "/proyek/pengaspalan-akses-pabrik-cikupa",
    servicePath: "/layanan/infrastruktur/pengaspalan",
    areaPath: "/layanan/infrastruktur/pengaspalan/tangerang-cikupa",
    serviceName: "Jasa Pengaspalan Hotmix",
    quoteRequest: "asphaltSurvey",
    location: "Cikupa, Tangerang",
    areaServed: ["Tangerang", "Cikupa"],
    year: 2025,
    areaM2: 1200,
    photo: projects.find(({ id }) => id === 26),
    title: {
      id: "Pengaspalan Akses & Area Bongkar Muat Pabrik di Cikupa",
      en: "Factory Access Road and Loading Area Paving in Cikupa",
    },
    client: {
      id: "Perusahaan manufaktur di Kawasan Industri Cikupa",
      en: "Manufacturing company in the Cikupa industrial area",
    },
    summary: {
      id: "Rekonstruksi akses dan area bongkar muat sekitar 1.200 m² di Cikupa, Tangerang. Tim membagi pekerjaan menjadi dua zona malam agar distribusi pabrik tetap berjalan.",
      en: "Reconstruction of about 1,200 m² of factory access and loading areas in Cikupa, Tangerang. Work was split into two nighttime zones to keep factory distribution running.",
    },
    specifications: {
      id: "Rekonstruksi pondasi agregat Base Course dan penghamparan hotmix AC-BC serta AC-WC dengan ketebalan padat total 6 cm untuk lalu lintas truk logistik berat.",
      en: "Aggregate base course reconstruction and placement of AC-BC and AC-WC hotmix with a combined compacted thickness of 6 cm for heavy logistics trucks.",
    },
    challenge: {
      id: "Aktivitas bongkar muat pabrik tetap berjalan penuh pada siang hari, sehingga jalur distribusi harus tetap tersedia.",
      en: "Daytime loading and unloading continued at full capacity, so distribution routes had to remain available.",
    },
    method: {
      id: "Pekerjaan dibagi menjadi dua zona yang dikerjakan bertahap pada malam hari, di luar jam operasional pabrik.",
      en: "The crew worked in two zones in stages at night, outside the factory’s operating hours.",
    },
    outcome: {
      id: "Jalur akses rata tanpa genangan, dapat digunakan oleh truk logistik harian, dan diserahterimakan sesuai jadwal pabrik. Distribusi tetap berjalan selama pekerjaan.",
      en: "The access road was even and free of standing water, accommodated daily logistics trucks, and was handed over on the factory’s schedule. Distribution continued during the work.",
    },
    area: {
      title: {
        id: "Jasa Pengaspalan Tangerang & Kawasan Industri Cikupa",
        en: "Asphalt Paving in Tangerang and Industrial Cikupa",
      },
      location: "Tangerang / Cikupa",
      summary: {
        id: "Survei pengaspalan akses pabrik, pergudangan, dan area bongkar muat di Tangerang dan Cikupa. Rencanakan pekerjaan dari arus truk, kondisi pondasi, dan jadwal operasional lokasi.",
        en: "Site surveys for factory access roads, warehouses, and loading areas in Tangerang and Cikupa. Plan around truck movements, base conditions, and site operating hours.",
      },
      guide: [
        {
          title: {
            id: "Rute truk dan tahapan pekerjaan",
            en: "Truck routes and work phases",
          },
          text: {
            id: "Petakan pintu masuk, titik putar kontainer, jalur forklift, dan akses bongkar muat yang harus tetap terbuka. Tentukan bersama pengelola zona yang bisa ditutup dan jadwal malam atau antarshift yang tersedia.",
            en: "Map entrances, container truck turning points, forklift routes, and loading bays that must remain open. Agree on closure zones and available night or between-shift work windows with site management.",
          },
        },
        {
          title: {
            id: "Pondasi, drainase, dan ketebalan",
            en: "Base, drainage, and pavement thickness",
          },
          text: {
            id: "Survei memeriksa kondisi aspal dan pondasi, titik genangan, serta jenis dan beban kendaraan. Data ini membantu menentukan bagian yang bisa dioverlay dan bagian yang perlu dibangun ulang, termasuk ketebalan lapisannya.",
            en: "The survey checks the existing asphalt and base, standing-water points, and vehicle types and loads. This helps determine which sections can be resurfaced, which need rebuilding, and the required layer thicknesses.",
          },
        },
      ],
      survey: {
        id: "Untuk survei, siapkan pin lokasi, perkiraan luas, foto kondisi jalan, jenis truk, serta jam bongkar muat yang tidak boleh terganggu.",
        en: "For a survey, share the site pin, estimated area, pavement photos, truck types, and loading hours that must remain uninterrupted.",
      },
    },
  },
{
    slug: "pengaspalan-hotmix-area-parkir-indy-office-park-bintaro",
    path: "/proyek/pengaspalan-hotmix-area-parkir-indy-office-park-bintaro",
    servicePath: "/layanan/infrastruktur/pengaspalan",
    areaPath: "/layanan/infrastruktur/pengaspalan/tangerang-selatan-bintaro",
    serviceName: "Jasa Pengaspalan Hotmix",
    quoteRequest: "asphaltSurvey",
    location: "Gedung Indy Office Park Bintaro, Pondok Aren, Tangerang Selatan",
    areaServed: ["Tangerang Selatan", "Bintaro", "Pondok Aren"],
    year: 2026,
    areaM2: 60, // sesuaikan luas aslinya
    photo: projects.find(({ id }) => id === 126),
    title: {
      id: "Pengaspalan Hotmix di Area Parkir Gedung Indy Office Park Bintaro",
      en: "Hotmix Asphalt Paving in the Parking Area of Indy Office Park Bintaro",
    },
    client: {
      id: "Area parkir dan fasilitas gedung Indy Office Park Bintaro, Tangerang Selatan",
      en: "Parking area and building facility at Indy Office Park Bintaro, South Tangerang",
    },
    summary: {
      id: "Penghamparan, perataan, dan pemadatan aspal hotmix di area parkir Gedung Indy Office Park Bintaro, Pondok Aren, Tangerang Selatan, yang berbatasan langsung dengan saluran drainase dan area paving block.",
      en: "Hotmix asphalt laying, leveling, and compaction in the parking area of Indy Office Park Bintaro, Pondok Aren, South Tangerang, bordering the drainage grate and paving block surface.",
    },
    specifications: {
      id: "Aspal Hotmix lapis aus (AC-WC), perekat aspal cair (tack coat), perataan manual dengan garu aspal, serta pemadatan menggunakan baby roller.",
      en: "Hotmix asphalt wearing course (AC-WC), tack coat asphalt emulsion, manual leveling with asphalt rakes, and compaction using a baby roller.",
    },
    challenge: {
      id: "Area kerja bersebelahan langsung dengan deretan parkir kendaraan, pagar pembatas, dan saluran drainase (grating besi) sehingga membutuhkan pengerjaan yang rapi serta pengamanan area agar tidak mengganggu aktivitas pengguna gedung.",
      en: "The work area directly borders parked vehicles, guardrails, and a drainage grate, requiring neat execution and safety barriers so building activities remain undisturbed.",
    },
    method: {
      id: "Pemasangan pembatas area kerja (traffic cone dan garis pengaman), pembersihan permukaan lama, pelapisan tack coat, penghamparan dan perataan aspal hotmix secara merata di tepi saluran drainase, lalu pemadatan menyeluruh menggunakan baby roller.",
      en: "Setting up safety barriers (traffic cones and warning tape), cleaning the existing surface, applying tack coat, spreading and leveling hotmix asphalt neatly along the drainage grate edge, and compacting thoroughly with a baby roller.",
    },
    outcome: {
      id: "Permukaan area parkir menjadi hitam rata, padat, tidak bergelombang, dan menyatu rapi dengan saluran drainase serta paving block di sekitarnya.",
      en: "The parking area surface is smooth, dense, even, and neatly aligned with the adjacent drainage grate and paving blocks.",
    },
    area: {
      title: {
        id: "Jasa Pengaspalan Hotmix Bintaro–Tangerang Selatan",
        en: "Hotmix Asphalt Paving Services in Bintaro & South Tangerang",
      },
      location: "Bintaro / Tangerang Selatan",
      summary: {
        id: "Survei pengaspalan hotmix, tambal sulam, dan pelapisan ulang area parkir, akses gedung perkantoran, serta jalan lingkungan di Bintaro dan Tangerang Selatan.",
        en: "Site surveys for hotmix asphalt paving, patching, and resurfacing of parking areas, office building access lanes, and residential roads in Bintaro and South Tangerang.",
      },
      guide: [
        {
          title: {
            id: "Pemilihan jenis aspal dan pemadatan",
            en: "Asphalt type selection and compaction",
          },
          text: {
            id: "Sesuaikan jenis aspal hotmix (sand sheet, AC-WC, atau AC-BC) dengan beban kendaraan yang melintas. Untuk area parkir atau akses sempit, pemadatan menggunakan baby roller memberikan hasil padat dan rapi di setiap tepian.",
            en: "Match the hotmix asphalt type (sand sheet, AC-WC, or AC-BC) to expected traffic loads. For parking or narrow access areas, compaction with a baby roller delivers a dense, neat finish along edges.",
          },
        },
        {
          title: {
            id: "Drainase dan sambungan permukaan",
            en: "Drainage and surface joints",
          },
          text: {
            id: "Pastikan elevasi aspal sejajar dengan grating saluran air dan sambungan paving block agar air hujan mengalir lancar ke drainase dan tidak menimbulkan genangan.",
            en: "Ensure the asphalt elevation aligns properly with drainage grates and paving block joints so rainwater flows smoothly into the drain without ponding.",
          },
        },
      ],
      survey: {
        id: "Untuk survei, siapkan perkiraan luas area, kondisi permukaan lama, foto lokasi, akses alat, dan jadwal pengerjaan yang diinginkan.",
        en: "For a survey, share the estimated area, existing surface condition, site photos, equipment access, and preferred schedule.",
      },
    },
  },
  {
    slug: "pembangunan-gedung-dan-jalan-beton-cilangkap-jakarta-timur",
    path: "/proyek/pembangunan-gedung-dan-jalan-beton-cilangkap-jakarta-timur",
    servicePath: "/layanan/infrastruktur/cor-beton-ready-mix",
    areaPath: "/layanan/infrastruktur/cor-beton-ready-mix/jakarta-timur-cilangkap",
    serviceName: "Jasa Konstruksi Bangunan & Cor Beton",
    quoteRequest: "concreteSurvey",
    location: "Cilangkap, Jakarta Timur",
    areaServed: ["Jakarta Timur", "Cipayung", "Cilangkap"],
    year: 2026,
    areaM2: 1500,
    photo: projects.find(({ id }) => id === 99),
    title: {
      id: "Pembangunan Bangunan & Akses Jalan Beton di Cilangkap, Jakarta Timur",
      en: "Building and Concrete Access Road Construction in Cilangkap, East Jakarta",
    },
    client: {
      id: "Pengembang fasilitas bangunan di Cilangkap, Cipayung",
      en: "Facility developer in Cilangkap, Cipayung",
    },
    summary: {
      id: "Pekerjaan konstruksi bangunan dua lantai dengan dinding bata merah dan rangka atap baja, dilengkapi pembangunan jalan akses beton bertulang, saluran U-ditch, kanstin, serta pemasangan paving block di Cilangkap, Jakarta Timur.",
      en: "Construction of a two-story building with red brick walls and steel roof framing, completed with a reinforced concrete access road, U-ditch drainage, curbs, and paving block installation in Cilangkap, East Jakarta.",
    },
    specifications: {
      id: "Struktur rangka atap baja, dinding bata merah dengan bukaan jendela lengkung, jalan akses beton bertulang wiremesh, kanstin beton, saluran pracetak U-ditch, serta paving block area halaman.",
      en: "Steel roof frame structure, red brick walls with arched window openings, wiremesh reinforced concrete access road, concrete curbs, precast U-ditch drainage, and courtyard paving blocks.",
    },
    challenge: {
      id: "Area proyek berada di lahan bukaan tepi hutan dengan akses tanah berlumpur saat hujan, sementara material struktur bangunan dan infrastruktur jalan harus ditata agar mobilitas kerja tetap lancar.",
      en: "The project site is on cleared land at a forest edge with muddy dirt access during rain, while structural and road infrastructure materials had to be staged to keep site mobility smooth.",
    },
    method: {
      id: "Pekerjaan dilakukan bertahap mulai dari pematangan lahan, pengecoran jalan akses beton bertulang per segmen, pemasangan kanstin dan saluran U-ditch, konstruksi dinding serta atap bangunan, hingga pemasangan paving block.",
      en: "Work was carried out in stages: land preparation, segmental casting of the reinforced concrete access road, curb and U-ditch installation, building wall and roof construction, through to paving block installation.",
    },
    outcome: {
      id: "Struktur bangunan utama berdiri kokoh dengan dinding bata merah dan rangka atap baja terpasang, sementara jalan akses beton bertulang dan area paving siap menopang operasional lokasi.",
      en: "The main building structure stands firmly with red brick walls and steel roof framing installed, while the reinforced concrete access road and paved area are ready to support site operations.",
    },
    area: {
      title: {
        id: "Jasa Konstruksi Bangunan & Cor Beton Jakarta Timur (Cilangkap–Cipayung)",
        en: "Building Construction and Concrete Works in East Jakarta (Cilangkap–Cipayung)",
      },
      location: "Jakarta Timur / Cilangkap",
      summary: {
        id: "Survei pembangunan bangunan, jalan akses beton bertulang, drainase U-ditch, dan paving block di Cilangkap, Cipayung, dan sekitar Jakarta Timur. Rencanakan pekerjaan berdasarkan kondisi lahan dan kebutuhan struktur.",
        en: "Site surveys for building construction, reinforced concrete access roads, U-ditch drainage, and paving blocks in Cilangkap, Cipayung, and surrounding East Jakarta. Plan based on site conditions and structural requirements.",
      },
      guide: [
        {
          title: {
            id: "Struktur bangunan dan penataan material",
            en: "Building structure and material staging",
          },
          text: {
            id: "Tentukan kebutuhan pondasi, struktur rangka atap baja, serta bukaan dinding dan jendela. Penumpukan material seperti paving block, pipa beton, dan genteng perlu ditempatkan di area yang tidak mengganggu jalur kerja alat berat.",
            en: "Define foundation needs, steel roof framing, and wall/window openings. Staging of materials such as paving blocks, concrete pipes, and roof tiles must be placed where it does not obstruct heavy equipment routes.",
          },
        },
        {
          title: {
            id: "Akses kerja, drainase, dan pengerasan jalan",
            en: "Site access, drainage, and road hardening",
          },
          text: {
            id: "Periksa kondisi tanah dan saluran tepi untuk mencegah genangan saat hujan. Pengerasan jalan akses dengan beton bertulang wiremesh serta pemasangan kanstin membantu menjaga lintasan kendaraan proyek tetap stabil.",
            en: "Check soil conditions and perimeter drainage to prevent waterlogging during rain. Hardening access roads with wiremesh reinforced concrete and installing curbs helps keep construction vehicle tracks stable.",
          },
        },
      ],
      survey: {
        id: "Untuk survei, siapkan pin lokasi, perkiraan luas bangunan dan jalan, foto kondisi lahan/akses, serta kebutuhan material drainase dan paving.",
        en: "For a survey, prepare the site pin, estimated building and road area, photos of land/access conditions, and requirements for drainage and paving materials.",
      },
    },
  },
];

export const caseStudyReviewer = "Tim Teknis & Estimator PT Tri Abadi Makmur";