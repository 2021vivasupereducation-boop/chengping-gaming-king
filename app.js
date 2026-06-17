const STORAGE_KEY = "misi-sejarah-f1-data-v2";
const TEACHER_PIN = "2026";
const SUPABASE_URL = "";
const SUPABASE_ANON_KEY = "";
const GAME_LENGTH = 8;
const QUESTION_SECONDS = 20;

const GAME_MODES = {
  classic: {
    name: "Classic Quest",
    seconds: 20,
    hint: "Classic Quest: sesuai untuk ulang kaji biasa.",
    arenaTitle: "XP Mission",
    arenaText: "Jawab betul untuk naikkan XP dan aktifkan streak.",
  },
  rush: {
    name: "Time Rush",
    seconds: 14,
    hint: "Time Rush: jawab cepat untuk speed bonus lebih tinggi.",
    arenaTitle: "Speed Gate",
    arenaText: "Setiap saat yang dijimatkan memberi bonus XP.",
  },
  boss: {
    name: "Boss Battle",
    seconds: 20,
    hint: "Boss Battle: jawab betul untuk kurangkan HP boss.",
    arenaTitle: "Boss HP",
    arenaText: "Serang boss sejarah dengan jawapan betul.",
  },
  treasure: {
    name: "Treasure Hunt",
    seconds: 18,
    hint: "Treasure Hunt: jawapan betul boleh membuka peti bonus.",
    arenaTitle: "Treasure Map",
    arenaText: "Cari peti bonus untuk XP tambahan.",
  },
};

const PET_MAX_LEVEL = 5;
const PET_EXP_PER_LEVEL = 100;
const FOOD_ITEMS = {
  berry: { name: "灵果", cost: 20, exp: 18 },
  meat: { name: "神兽肉干", cost: 45, exp: 45 },
  elixir: { name: "升级灵药", cost: 90, exp: 100 },
};

const PET_ARCHETYPES = [
  ["青龙", "龙", "dragon", "东方守护神兽，掌控风云。"],
  ["朱雀", "凤", "phoenix", "南方火羽神兽，象征重生。"],
  ["白虎", "虎", "tiger", "西方战斗神兽，勇猛迅捷。"],
  ["玄武", "龟", "turtle", "北方守护神兽，防御极强。"],
  ["麒麟", "麟", "qilin", "祥瑞神兽，带来好运。"],
  ["凤凰", "凰", "phoenix", "烈焰神鸟，越战越强。"],
  ["貔貅", "貔", "beast", "招财神兽，最爱金币。"],
  ["九尾狐", "狐", "fox", "灵巧神兽，擅长迷惑对手。"],
  ["穷奇", "奇", "beast", "凶猛古兽，攻击力惊人。"],
  ["饕餮", "餮", "beast", "贪食古兽，喂养成长很快。"],
  ["梼杌", "杌", "beast", "上古猛兽，越挫越勇。"],
  ["混沌", "混", "spirit", "神秘古兽，力量难以预测。"],
  ["应龙", "应", "dragon", "有翼神龙，擅长空中突击。"],
  ["烛龙", "烛", "dragon", "掌昼夜之龙，眼神如火。"],
  ["毕方", "毕", "bird", "独足火鸟，带来火焰之力。"],
  ["英招", "招", "deer", "守护花园的神兽。"],
  ["陆吾", "吾", "tiger", "昆仑守护神兽。"],
  ["乘黄", "黄", "deer", "传说坐骑，速度极快。"],
  ["獬豸", "豸", "qilin", "公正神兽，能辨是非。"],
  ["重明鸟", "明", "bird", "双瞳神鸟，洞察力强。"],
];

const PETS = Array.from({ length: 100 }, (_, index) => {
  const base = PET_ARCHETYPES[index % PET_ARCHETYPES.length];
  const tier = Math.floor(index / PET_ARCHETYPES.length) + 1;
  const titles = ["幼体", "灵纹", "星辉", "玄甲", "天命"];
  return {
    id: `pet-${index + 1}`,
    name: `${titles[tier - 1]}${base[0]}`,
    mark: base[1],
    species: base[2],
    lore: base[3],
    rarity: tier,
  };
});

const chapters = [
  {
    id: "bab1",
    title: "Bab 1: Mengenali Sejarah",
    hint: "Sumber sejarah, kaedah kajian dan kepentingan sejarah.",
    questions: [
      makeQuestion("Pengenalan Ilmu Sejarah", "Apakah maksud sejarah?", ["Cerita rekaan tentang masa depan", "Peristiwa yang benar-benar berlaku pada masa lalu", "Kajian tentang cuaca", "Senarai nama tokoh sahaja"], 1, "Sejarah ialah peristiwa yang benar-benar berlaku pada masa lalu dan dikaji berdasarkan sumber."),
      makeQuestion("Sumber Sejarah", "Sumber primer merujuk kepada sumber yang bagaimana?", ["Sumber asal yang belum ditafsir", "Buku rujukan moden sahaja", "Cerita yang diubah suai", "Pendapat tanpa bukti"], 0, "Sumber primer ialah sumber asal seperti artifak, manuskrip, fosil atau dokumen rasmi."),
      makeQuestion("Sumber Sejarah", "Antara berikut, yang manakah contoh sumber sekunder?", ["Fosil manusia purba", "Manuskrip asal", "Buku teks sejarah", "Batu bersurat asal"], 2, "Sumber sekunder ialah bahan yang telah ditafsir atau ditulis semula berdasarkan sumber asal."),
      makeQuestion("Kaedah Kajian", "Kaedah arkeologi paling sesuai digunakan untuk mengkaji apa?", ["Tinggalan artifak dan tapak purba", "Ramalan masa depan", "Cuaca harian", "Harga barang semasa"], 0, "Arkeologi mengkaji tinggalan seperti artifak, fosil, monumen dan tapak sejarah."),
      makeQuestion("Kepentingan Sejarah", "Mengapakah kita perlu mempelajari sejarah?", ["Untuk menghafal tarikh sahaja", "Untuk mengambil iktibar dan membina jati diri", "Untuk melupakan asal usul", "Untuk mengelakkan semua perubahan"], 1, "Sejarah membantu kita memahami asal usul, mengambil iktibar dan menghargai negara."),
      makeQuestion("Masa Silam", "Apakah maksud kronologi dalam sejarah?", ["Susunan peristiwa mengikut masa", "Senarai tempat pelancongan", "Kaedah meneka jawapan", "Lukisan tanpa tarikh"], 0, "Kronologi bermaksud susunan peristiwa mengikut urutan masa."),
      makeQuestion("Sejarawan", "Apakah tugas utama seorang sejarawan?", ["Mengkaji dan mentafsir peristiwa masa lalu berdasarkan bukti", "Mereka cerita tanpa sumber", "Menentukan cuaca esok", "Menjual artifak sahaja"], 0, "Sejarawan menggunakan sumber dan bukti untuk mengkaji serta mentafsir peristiwa sejarah."),
      makeQuestion("Sumber Sejarah", "Apakah contoh sumber lisan?", ["Temu bual dengan saksi atau orang yang mengetahui sesuatu peristiwa", "Batu bersurat sahaja", "Bangunan lama sahaja", "Peta tanpa penerangan"], 0, "Sumber lisan diperoleh melalui percakapan, temu bual atau cerita daripada orang yang berkaitan."),
      makeQuestion("Kaedah Kajian", "Mengapakah sumber sejarah perlu disahkan?", ["Untuk memastikan maklumat tepat dan boleh dipercayai", "Untuk menjadikan cerita lebih panjang", "Untuk menghapuskan bukti", "Untuk mengelakkan kajian"], 0, "Pengesahan sumber membantu mengelakkan maklumat palsu atau tafsiran yang salah."),
      makeQuestion("KBAT", "Jika dua sumber memberi maklumat berbeza, apakah tindakan terbaik?", ["Membandingkan sumber dan mencari bukti sokongan", "Memilih sumber yang paling pendek", "Mengabaikan semua sumber", "Mengikut jawapan kawan sahaja"], 0, "Perbandingan sumber membantu mendapatkan tafsiran sejarah yang lebih tepat."),
    ],
  },
  {
    id: "bab2",
    title: "Bab 2: Zaman Air Batu",
    hint: "Perubahan muka bumi, glasier dan kehidupan manusia awal.",
    questions: [
      makeQuestion("Zaman Air Batu", "Apakah kesan pencairan air batu terhadap bumi?", ["Paras laut menurun dengan banyak", "Banyak kawasan daratan ditenggelami air", "Semua haiwan pupus serta-merta", "Manusia berhenti bergerak"], 1, "Pencairan air batu menyebabkan paras laut meningkat dan mengubah bentuk muka bumi."),
      makeQuestion("Zaman Air Batu", "Apakah yang dimaksudkan dengan glasier?", ["Air batu besar yang bergerak perlahan", "Gunung berapi aktif", "Pasir di kawasan gurun", "Hutan hujan tropika"], 0, "Glasier ialah bongkah ais besar yang bergerak perlahan di permukaan bumi."),
      makeQuestion("Perubahan Iklim", "Apakah kesan perubahan iklim terhadap manusia awal?", ["Mendorong manusia menyesuaikan cara hidup", "Menjadikan semua kawasan sama", "Menghapuskan keperluan makanan", "Menyebabkan manusia tidak bergerak langsung"], 0, "Manusia awal perlu menyesuaikan cara hidup dengan perubahan suhu, makanan dan tempat tinggal."),
      makeQuestion("Bumi", "Apakah yang berlaku apabila suhu bumi meningkat selepas Zaman Air Batu?", ["Ais mencair dan paras laut naik", "Semua sungai kering", "Bumi menjadi tanpa air", "Tiada perubahan berlaku"], 0, "Suhu meningkat menyebabkan ais mencair lalu paras laut naik."),
      makeQuestion("Fauna", "Haiwan seperti mamot sering dikaitkan dengan zaman apa?", ["Zaman Air Batu", "Zaman Moden", "Zaman Digital", "Zaman Kesultanan Melayu Melaka"], 0, "Mamot ialah antara haiwan besar yang hidup pada Zaman Air Batu."),
      makeQuestion("KBAT", "Mengapakah kajian Zaman Air Batu penting kepada kita?", ["Supaya memahami perubahan alam dan kesannya", "Supaya tidak perlu menjaga alam", "Supaya boleh mengabaikan iklim", "Supaya semua fakta lama dibuang"], 0, "Kajian ini membantu kita memahami perubahan alam sekitar dan kesannya kepada kehidupan."),
      makeQuestion("Zaman Air Batu", "Apakah yang menyebabkan permukaan laut berubah pada akhir Zaman Air Batu?", ["Pencairan ais", "Pembinaan bandar", "Penciptaan tulisan", "Perdagangan rempah"], 0, "Pencairan ais menyebabkan paras laut meningkat dan mengubah kawasan daratan."),
      makeQuestion("Adaptasi", "Bagaimanakah manusia awal menyesuaikan diri dengan cuaca sejuk?", ["Menggunakan pakaian daripada kulit haiwan dan mencari tempat berlindung", "Membina bangunan pencakar langit", "Menggunakan telefon pintar", "Menanam padi moden sahaja"], 0, "Manusia awal menggunakan sumber alam seperti kulit haiwan dan gua untuk terus hidup."),
      makeQuestion("Geografi", "Apakah kesan kenaikan paras laut terhadap Asia Tenggara?", ["Memisahkan beberapa kawasan daratan menjadi pulau", "Menghapuskan semua sungai", "Menjadikan semua kawasan gurun", "Membentuk glasier baharu di semua tempat"], 0, "Kenaikan paras laut boleh memisahkan daratan dan membentuk kepulauan."),
      makeQuestion("KBAT", "Apakah pengajaran daripada perubahan iklim Zaman Air Batu?", ["Manusia perlu bijak menyesuaikan diri dengan alam sekitar", "Alam sekitar tidak mempengaruhi manusia", "Perubahan iklim tidak penting", "Manusia tidak perlu merancang kehidupan"], 0, "Perubahan iklim mengajar kita tentang kepentingan penyesuaian dan penjagaan alam."),
    ],
  },
  {
    id: "bab3",
    title: "Bab 3: Zaman Prasejarah",
    hint: "Paleolitik, Mesolitik, Neolitik dan Logam.",
    questions: [
      makeQuestion("Zaman Prasejarah", "Mengapakah manusia prasejarah tinggal berhampiran sungai?", ["Untuk mendapatkan makanan dan air", "Untuk membina istana besar", "Untuk mengelakkan semua haiwan", "Untuk menjalankan perdagangan moden"], 0, "Sungai membekalkan air, makanan dan memudahkan kehidupan harian manusia prasejarah."),
      makeQuestion("Zaman Neolitik", "Antara berikut, yang manakah ciri Zaman Neolitik?", ["Hanya memburu dan memungut hasil hutan", "Mula bercucuk tanam dan menternak binatang", "Mencipta kapal terbang", "Menggunakan mesin moden"], 1, "Zaman Neolitik menunjukkan perkembangan pertanian, penternakan dan kehidupan menetap."),
      makeQuestion("Paleolitik", "Apakah kegiatan utama manusia Zaman Paleolitik?", ["Memburu dan memungut hasil hutan", "Menjalankan perbankan", "Membina kilang moden", "Menggunakan internet"], 0, "Manusia Paleolitik bergantung kepada alam sekitar melalui aktiviti memburu dan memungut hasil hutan."),
      makeQuestion("Logam", "Apakah kelebihan penggunaan logam dalam kehidupan manusia prasejarah?", ["Alat menjadi lebih kuat dan tahan lama", "Manusia tidak perlu makanan", "Semua rumah menjadi batu", "Tiada perubahan kepada kehidupan"], 0, "Penggunaan logam menghasilkan alat yang lebih kuat untuk pertanian, pertahanan dan kehidupan harian."),
      makeQuestion("Petempatan", "Apakah bukti manusia prasejarah mula hidup menetap?", ["Kewujudan petempatan dan aktiviti pertanian", "Tiada tempat tinggal tetap", "Hanya berpindah setiap hari", "Tidak menggunakan alat"], 0, "Pertanian dan penternakan menggalakkan manusia hidup menetap."),
      makeQuestion("KBAT", "Mengapakah ciptaan alat batu penting kepada manusia prasejarah?", ["Membantu memburu, memotong dan mempertahankan diri", "Menjadi perhiasan moden sahaja", "Menggantikan semua makanan", "Menghapuskan keperluan tempat tinggal"], 0, "Alat batu membantu manusia menjalankan aktiviti harian dan meningkatkan peluang hidup."),
      makeQuestion("Mesolitik", "Apakah perubahan yang berlaku pada Zaman Mesolitik?", ["Manusia mula hidup lebih lama di sesuatu kawasan", "Semua manusia tinggal di bandar moden", "Internet mula digunakan", "Sistem bank diwujudkan"], 0, "Pada Zaman Mesolitik, manusia mula menyesuaikan kehidupan dengan alam sekitar selepas Zaman Air Batu."),
      makeQuestion("Neolitik", "Mengapakah pertanian mengubah kehidupan manusia?", ["Manusia boleh hidup menetap dan menghasilkan makanan sendiri", "Manusia berhenti menggunakan alat", "Manusia tidak perlukan air", "Semua manusia kembali ke gua"], 0, "Pertanian membolehkan manusia hidup menetap dan membentuk petempatan."),
      makeQuestion("Kepercayaan", "Apakah bukti manusia prasejarah mempunyai kepercayaan?", ["Amalan pengebumian dan lukisan gua", "Telefon bimbit", "Bangunan pejabat", "Kad pengenalan"], 0, "Amalan pengebumian dan lukisan gua menunjukkan unsur kepercayaan dan budaya."),
      makeQuestion("Teknologi", "Apakah fungsi tembikar dalam kehidupan prasejarah?", ["Menyimpan makanan dan air", "Membina kapal terbang", "Menghasilkan elektrik", "Menulis surat rasmi moden"], 0, "Tembikar digunakan untuk menyimpan makanan, air dan kegunaan harian."),
    ],
  },
  {
    id: "bab4",
    title: "Bab 4: Tamadun Awal Dunia",
    hint: "Mesopotamia, Mesir Purba, Indus dan Huang He.",
    questions: [
      makeQuestion("Tamadun Awal Dunia", "Apakah ciri utama kemunculan tamadun awal?", ["Kehidupan berpindah-randah sepanjang masa", "Pembentukan bandar, sistem tulisan dan pengkhususan kerja", "Tiada pemimpin dan tiada peraturan", "Semua masyarakat tinggal di gua sahaja"], 1, "Tamadun awal berkembang dengan bandar, tulisan, pemerintahan, agama dan pengkhususan kerja."),
      makeQuestion("Mesopotamia", "Tamadun Mesopotamia berkembang di kawasan antara sungai yang mana?", ["Sungai Nil dan Sungai Jordan", "Sungai Tigris dan Sungai Euphrates", "Sungai Indus dan Sungai Ganges", "Sungai Mekong dan Sungai Chao Phraya"], 1, "Mesopotamia bermaksud tanah di antara dua sungai, iaitu Tigris dan Euphrates."),
      makeQuestion("Mesir Purba", "Apakah sungai yang penting kepada Tamadun Mesir Purba?", ["Sungai Nil", "Sungai Amazon", "Sungai Mekong", "Sungai Thames"], 0, "Sungai Nil membekalkan air, tanah subur dan laluan pengangkutan."),
      makeQuestion("Sistem Tulisan", "Apakah kepentingan sistem tulisan dalam tamadun awal?", ["Merekod pentadbiran, undang-undang dan ilmu", "Menghapuskan perdagangan", "Menyebabkan masyarakat berhenti belajar", "Menjadikan semua pekerjaan sama"], 0, "Tulisan membantu masyarakat merekod maklumat, undang-undang, perdagangan dan ilmu pengetahuan."),
      makeQuestion("Bandar", "Mengapakah pembentukan bandar penting dalam tamadun awal?", ["Menjadi pusat pentadbiran, ekonomi dan agama", "Menjadikan masyarakat tidak berhubung", "Menghapuskan semua pekerjaan", "Menghalang pertanian"], 0, "Bandar menjadi pusat kegiatan utama masyarakat bertamadun."),
      makeQuestion("KBAT", "Apakah persamaan kebanyakan tamadun awal dunia?", ["Berkembang berhampiran sungai", "Berkembang di kawasan tanpa air", "Tidak mempunyai pemimpin", "Tidak menjalankan ekonomi"], 0, "Sungai menyediakan air, tanah subur, makanan dan laluan perhubungan."),
      makeQuestion("Mesir Purba", "Apakah fungsi piramid dalam Tamadun Mesir Purba?", ["Makam firaun", "Pasar moden", "Sekolah rendah", "Pelabuhan laut"], 0, "Piramid dibina sebagai makam untuk firaun dan melambangkan kuasa pemerintah."),
      makeQuestion("Indus", "Apakah ciri bandar terancang dalam Tamadun Indus?", ["Sistem jalan raya dan saliran yang teratur", "Tiada susunan jalan", "Rumah dibina atas ais", "Tiada bekalan air"], 0, "Bandar Indus seperti Mohenjo-Daro mempunyai susun atur dan sistem saliran yang baik."),
      makeQuestion("Huang He", "Mengapakah Sungai Huang He penting kepada Tamadun China awal?", ["Menyediakan tanah subur untuk pertanian", "Menjadi kawasan gurun", "Menghalang petempatan", "Menyebabkan tiada makanan"], 0, "Sungai Huang He membekalkan tanah subur dan menyokong pertanian."),
      makeQuestion("Pemerintahan", "Mengapakah sistem pemerintahan penting dalam tamadun awal?", ["Mengurus masyarakat dan mengekalkan keamanan", "Menghapuskan undang-undang", "Membiarkan semua orang bertindak bebas tanpa peraturan", "Menghentikan ekonomi"], 0, "Pemerintahan membantu menyusun pentadbiran, undang-undang dan kehidupan masyarakat."),
    ],
  },
  {
    id: "bab5",
    title: "Bab 5: Tamadun Awal Asia Tenggara",
    hint: "Kerajaan agraria, maritim dan hubungan perdagangan.",
    questions: [
      makeQuestion("Asia Tenggara", "Apakah faktor penting perkembangan kerajaan maritim di Asia Tenggara?", ["Kedudukan strategik di laluan perdagangan laut", "Kawasan gurun yang luas", "Tiada hubungan dengan pedagang luar", "Semua penduduk bekerja sebagai petani sahaja"], 0, "Kerajaan maritim berkembang kerana kedudukan strategik, pelabuhan dan aktiviti perdagangan laut."),
      makeQuestion("Agraria", "Kerajaan agraria biasanya berkembang di kawasan yang bagaimana?", ["Lembah sungai dan kawasan pertanian subur", "Tengah lautan sahaja", "Kawasan ais", "Gurun tanpa air"], 0, "Kerajaan agraria bergantung kepada pertanian dan sumber air."),
      makeQuestion("Maritim", "Apakah kegiatan utama kerajaan maritim?", ["Perdagangan laut dan pelabuhan", "Pertanian sawah sahaja", "Perlombongan ais", "Pembuatan kapal terbang"], 0, "Kerajaan maritim berkembang melalui pelabuhan, kapal dan perdagangan laut."),
      makeQuestion("Hubungan Luar", "Mengapakah pelabuhan entrepot penting?", ["Menjadi pusat pengumpulan dan pertukaran barang dagangan", "Menutup semua laluan perdagangan", "Menghalang pedagang asing", "Menjadi tempat tinggal haiwan sahaja"], 0, "Pelabuhan entrepot mengumpul, menyimpan dan mengedarkan barang dagangan."),
      makeQuestion("Pengaruh", "Apakah kesan perdagangan terhadap masyarakat Asia Tenggara?", ["Berlaku pertukaran budaya, agama dan teknologi", "Semua hubungan luar terputus", "Masyarakat tidak berubah", "Pertanian dihapuskan"], 0, "Perdagangan membawa pertukaran idea, budaya, agama dan teknologi."),
      makeQuestion("KBAT", "Mengapakah kedudukan geografi Asia Tenggara dianggap strategik?", ["Terletak di laluan perdagangan antara Timur dan Barat", "Terletak jauh daripada laut", "Tidak mempunyai pelabuhan", "Tidak dilalui pedagang"], 0, "Kedudukan ini memudahkan Asia Tenggara menjadi pusat perdagangan antarabangsa."),
      makeQuestion("Kerajaan Funan", "Apakah kegiatan penting Kerajaan Funan?", ["Perdagangan dan pertanian", "Pembuatan kereta moden", "Perlombongan ais", "Penerbangan antarabangsa"], 0, "Funan berkembang melalui kegiatan perdagangan dan pertanian."),
      makeQuestion("Srivijaya", "Mengapakah Srivijaya menjadi kerajaan maritim yang kuat?", ["Menguasai laluan perdagangan dan pelabuhan strategik", "Terletak di kawasan gurun", "Tidak mempunyai kapal", "Menutup pelabuhan kepada pedagang"], 0, "Srivijaya menjadi kuat kerana kedudukan dan penguasaan perdagangan laut."),
      makeQuestion("Angkor", "Apakah kepentingan sistem pengairan kepada kerajaan agraria?", ["Meningkatkan hasil pertanian", "Menghalang tanaman tumbuh", "Menghapuskan air", "Membina kapal laut"], 0, "Sistem pengairan membantu pertanian dan menyokong perkembangan kerajaan agraria."),
      makeQuestion("Budaya", "Apakah pengaruh India yang tersebar ke Asia Tenggara?", ["Agama, bahasa Sanskrit dan sistem pemerintahan beraja", "Internet dan komputer", "Sistem demokrasi moden sepenuhnya", "Penerbangan komersial"], 0, "Hubungan perdagangan membawa pengaruh agama, bahasa dan budaya India."),
    ],
  },
  {
    id: "bab6",
    title: "Bab 6: Peningkatan Tamadun Yunani dan Rom",
    hint: "Pemerintahan, undang-undang, seni bina dan sumbangan Yunani-Rom.",
    questions: [
      makeQuestion("Tamadun Yunani", "Apakah sistem pemerintahan yang terkenal dalam Tamadun Yunani di Athens?", ["Demokrasi", "Feudalisme", "Pemerintahan tentera moden", "Sistem perhambaan sahaja"], 0, "Athens terkenal dengan perkembangan sistem demokrasi yang melibatkan penyertaan warga dalam pentadbiran."),
      makeQuestion("Tamadun Yunani", "Apakah maksud polis dalam Tamadun Yunani?", ["Negara kota", "Pasukan polis moden", "Sungai utama", "Tempat ibadat sahaja"], 0, "Polis ialah negara kota yang menjadi unit politik penting dalam Tamadun Yunani."),
      makeQuestion("Tamadun Rom", "Apakah sumbangan utama Tamadun Rom dalam bidang seni bina?", ["Pembinaan akuaduk, jalan raya dan amfiteater", "Penciptaan kertas", "Pembinaan piramid Mesir", "Penciptaan kompas"], 0, "Rom terkenal dengan kejuruteraan seperti akuaduk, jalan raya, amfiteater dan bangunan awam."),
      makeQuestion("Undang-undang Rom", "Mengapakah undang-undang Rom penting kepada dunia?", ["Menjadi asas kepada banyak sistem perundangan moden", "Menghapuskan semua peraturan", "Digunakan untuk perdagangan laut sahaja", "Hanya berkaitan sukan"], 0, "Prinsip undang-undang Rom mempengaruhi perkembangan sistem perundangan di banyak negara."),
      makeQuestion("Sukan Olimpik", "Sukan Olimpik berasal daripada tamadun yang mana?", ["Yunani", "Rom", "Indus", "Mesopotamia"], 0, "Sukan Olimpik dikaitkan dengan Tamadun Yunani purba."),
      makeQuestion("KBAT", "Apakah iktibar daripada peningkatan Tamadun Yunani dan Rom?", ["Ilmu, undang-undang dan pentadbiran penting untuk kemajuan masyarakat", "Kemajuan tidak memerlukan peraturan", "Seni bina tidak memberi manfaat", "Masyarakat tidak perlu bekerjasama"], 0, "Kemajuan tamadun berlaku apabila masyarakat mengembangkan ilmu, pentadbiran, undang-undang dan teknologi."),
      makeQuestion("Sparta", "Apakah ciri utama masyarakat Sparta?", ["Menekankan latihan ketenteraan", "Menolak semua bentuk pertahanan", "Hanya menjalankan perdagangan rempah", "Tidak mempunyai pemerintah"], 0, "Sparta terkenal dengan disiplin dan latihan ketenteraan yang kuat."),
      makeQuestion("Falsafah Yunani", "Siapakah tokoh falsafah Yunani yang terkenal?", ["Socrates", "Ibn Sina", "Qin Shi Huang", "Raja Bersiong"], 0, "Socrates ialah antara tokoh falsafah terkenal dalam Tamadun Yunani."),
      makeQuestion("Rom", "Apakah fungsi akuaduk Rom?", ["Menyalurkan air ke bandar", "Menyimpan emas sahaja", "Menjadi tempat sukan", "Membina tembok pertahanan"], 0, "Akuaduk digunakan untuk membawa air ke kawasan bandar."),
      makeQuestion("Republik Rom", "Apakah maksud republik dalam konteks Rom?", ["Pemerintahan oleh wakil yang dipilih", "Pemerintahan mutlak seorang raja sahaja", "Tiada undang-undang", "Pemerintahan oleh pedagang asing"], 0, "Republik melibatkan wakil rakyat dalam pentadbiran."),
    ],
  },
  {
    id: "bab7",
    title: "Bab 7: Peningkatan Tamadun India dan China",
    hint: "Pemerintahan, ekonomi, pendidikan, teknologi dan sumbangan India-China.",
    questions: [
      makeQuestion("Tamadun India", "Apakah antara sumbangan Tamadun India dalam bidang matematik?", ["Konsep sifar", "Kompas magnet", "Akuaduk", "Hieroglif"], 0, "Tamadun India memberi sumbangan penting termasuk konsep sifar dan perkembangan matematik."),
      makeQuestion("Tamadun India", "Apakah kepentingan Sungai Indus kepada Tamadun India awal?", ["Menyediakan air, tanah subur dan laluan perhubungan", "Menghalang semua pertanian", "Menjadi kawasan ais", "Menyebabkan perdagangan berhenti"], 0, "Sungai membekalkan sumber air, menyuburkan tanah dan membantu perhubungan."),
      makeQuestion("Tamadun China", "Apakah antara ciptaan penting Tamadun China?", ["Kertas dan kompas", "Akuaduk Rom", "Piramid", "Sukan Olimpik"], 0, "Tamadun China terkenal dengan ciptaan seperti kertas, kompas, percetakan dan serbuk letupan."),
      makeQuestion("Pendidikan China", "Apakah tujuan peperiksaan awam dalam Tamadun China?", ["Memilih pegawai kerajaan yang layak", "Memilih ahli sukan sahaja", "Menentukan harga barang", "Menghapuskan pendidikan"], 0, "Peperiksaan awam digunakan untuk memilih pegawai berdasarkan kelayakan dan ilmu."),
      makeQuestion("Pemerintahan", "Apakah maksud dinasti dalam Tamadun China?", ["Keturunan pemerintah yang memerintah sesebuah kerajaan", "Sistem perdagangan laut", "Bangunan pertahanan", "Alat pertanian"], 0, "Dinasti merujuk kepada keluarga atau keturunan pemerintah yang memerintah dalam tempoh tertentu."),
      makeQuestion("KBAT", "Bagaimanakah sumbangan Tamadun India dan China masih berguna hari ini?", ["Ilmu matematik, teknologi dan pendidikan terus mempengaruhi kehidupan moden", "Sumbangan lama tidak ada kaitan dengan hari ini", "Semua ciptaan lama telah dilupakan", "Hanya bangunan lama sahaja penting"], 0, "Banyak sumbangan seperti matematik, kertas, kompas dan sistem pendidikan masih mempengaruhi dunia moden."),
      makeQuestion("Dinasti Qin", "Apakah sumbangan penting Dinasti Qin?", ["Penyatuan China dan pembinaan sistem pentadbiran", "Pembinaan piramid", "Penciptaan Olimpik", "Pembukaan Terusan Suez"], 0, "Dinasti Qin terkenal dengan penyatuan China dan pengukuhan pentadbiran."),
      makeQuestion("Tembok Besar China", "Apakah tujuan pembinaan Tembok Besar China?", ["Pertahanan daripada serangan musuh", "Tempat menyimpan gandum sahaja", "Tempat pertandingan sukan", "Sistem saliran bandar"], 0, "Tembok Besar China dibina sebagai benteng pertahanan."),
      makeQuestion("Tamadun India", "Apakah agama yang berkembang dalam Tamadun India?", ["Hindu dan Buddha", "Kristian sahaja", "Shinto sahaja", "Tiada agama"], 0, "Hindu dan Buddha berkembang di India dan mempengaruhi kawasan lain."),
      makeQuestion("Perdagangan", "Apakah kesan Jalan Sutera kepada Tamadun China?", ["Menggalakkan perdagangan dan pertukaran budaya", "Menghapuskan hubungan luar", "Menutup semua bandar", "Menghalang penyebaran ilmu"], 0, "Jalan Sutera menghubungkan China dengan kawasan lain melalui perdagangan dan budaya."),
    ],
  },
  {
    id: "bab8",
    title: "Bab 8: Tamadun Islam dan Sumbangannya",
    hint: "Perkembangan Tamadun Islam, ilmu, seni bina, ekonomi dan tokoh.",
    questions: [
      makeQuestion("Tamadun Islam", "Apakah antara sumbangan penting Tamadun Islam kepada dunia?", ["Perkembangan ilmu perubatan, matematik dan astronomi", "Menghalang kegiatan ilmu pengetahuan", "Menghapuskan semua sistem pendidikan", "Menghentikan perdagangan antarabangsa"], 0, "Tamadun Islam memberi sumbangan besar dalam ilmu, perdagangan, seni bina dan pentadbiran."),
      makeQuestion("Ilmu Pengetahuan", "Mengapakah Baitul Hikmah penting dalam sejarah Tamadun Islam?", ["Menjadi pusat penterjemahan dan perkembangan ilmu", "Menjadi pasar ikan", "Menjadi kubu perang sahaja", "Menjadi tempat menyimpan senjata sahaja"], 0, "Baitul Hikmah di Baghdad terkenal sebagai pusat ilmu, penterjemahan dan penyelidikan."),
      makeQuestion("Tokoh Islam", "Tokoh manakah yang terkenal dalam bidang perubatan Islam?", ["Ibn Sina", "Julius Caesar", "Socrates", "Qin Shi Huang"], 0, "Ibn Sina terkenal sebagai tokoh perubatan dan penulis karya al-Qanun fi al-Tibb."),
      makeQuestion("Ekonomi Islam", "Apakah nilai penting dalam kegiatan ekonomi Islam?", ["Keadilan dan larangan penindasan", "Penipuan dalam jual beli", "Monopoli tanpa kawalan", "Mengabaikan tanggungjawab sosial"], 0, "Ekonomi Islam menekankan keadilan, amanah dan kebajikan masyarakat."),
      makeQuestion("Seni Bina Islam", "Apakah ciri yang sering dikaitkan dengan seni bina Islam?", ["Kubah, menara dan hiasan geometri", "Amfiteater Rom sahaja", "Piramid bertingkat", "Rumah ais"], 0, "Seni bina Islam sering menggunakan kubah, menara, kaligrafi dan corak geometri."),
      makeQuestion("KBAT", "Apakah iktibar daripada kegemilangan Tamadun Islam?", ["Budaya ilmu dan akhlak mampu membina masyarakat maju", "Ilmu tidak penting", "Perdagangan perlu dihentikan", "Masyarakat maju tanpa nilai"], 0, "Kegemilangan Tamadun Islam menunjukkan kepentingan ilmu, akhlak, pentadbiran dan hubungan ekonomi."),
      makeQuestion("Khalifah", "Apakah peranan khalifah dalam Tamadun Islam?", ["Memimpin pentadbiran dan menjaga kesejahteraan umat", "Menjadi pedagang sahaja", "Membina piramid", "Menolak undang-undang"], 0, "Khalifah berperanan sebagai pemimpin politik dan menjaga kebajikan masyarakat."),
      makeQuestion("Astronomi", "Mengapakah ilmu astronomi penting dalam Tamadun Islam?", ["Membantu penentuan arah kiblat dan waktu ibadah", "Menghapuskan ilmu matematik", "Menggantikan semua pertanian", "Menentukan harga emas sahaja"], 0, "Astronomi membantu dalam ibadah, pelayaran dan perkembangan ilmu."),
      makeQuestion("Perdagangan Islam", "Apakah nilai yang penting dalam perdagangan Islam?", ["Amanah dan kejujuran", "Penipuan", "Riba tanpa kawalan", "Menyorok barang untuk menindas"], 0, "Perdagangan Islam menekankan amanah, keadilan dan kejujuran."),
      makeQuestion("Pendidikan", "Apakah kesan perkembangan pusat ilmu Islam?", ["Ilmu berkembang dan melahirkan ramai ilmuwan", "Masyarakat berhenti belajar", "Semua buku dimusnahkan", "Perdagangan dihentikan"], 0, "Pusat ilmu membantu penterjemahan, penyelidikan dan penyebaran ilmu."),
    ],
  },
];

const state = {
  player: null,
  chapter: null,
  gameMode: "classic",
  petProfile: null,
  gameQuestions: [],
  currentIndex: 0,
  score: 0,
  xp: 0,
  coins: 0,
  bossHp: 100,
  treasure: 0,
  streak: 0,
  bestStreak: 0,
  answers: [],
  timer: null,
  secondsLeft: QUESTION_SECONDS,
  questionStartedAt: null,
  locked: false,
};

const screens = {
  welcome: document.querySelector("#welcomeScreen"),
  game: document.querySelector("#gameScreen"),
  result: document.querySelector("#resultScreen"),
  pet: document.querySelector("#petScreen"),
  teacher: document.querySelector("#teacherScreen"),
};

const els = {
  joinForm: document.querySelector("#joinForm"),
  studentName: document.querySelector("#studentName"),
  formName: document.querySelector("#formName"),
  phoneNumber: document.querySelector("#phoneNumber"),
  chapterSelect: document.querySelector("#chapterSelect"),
  modeGrid: document.querySelector("#modeGrid"),
  modeHint: document.querySelector("#modeHint"),
  questionCounter: document.querySelector("#questionCounter"),
  topicLabel: document.querySelector("#topicLabel"),
  timerLabel: document.querySelector("#timerLabel"),
  missionLabel: document.querySelector("#missionLabel"),
  progressBar: document.querySelector("#progressBar"),
  modeLabel: document.querySelector("#modeLabel"),
  arenaTitle: document.querySelector("#arenaTitle"),
  arenaBar: document.querySelector("#arenaBar"),
  arenaText: document.querySelector("#arenaText"),
  questionText: document.querySelector("#questionText"),
  answerGrid: document.querySelector("#answerGrid"),
  feedbackBox: document.querySelector("#feedbackBox"),
  effectLayer: document.querySelector("#effectLayer"),
  nextQuestionBtn: document.querySelector("#nextQuestionBtn"),
  playerName: document.querySelector("#playerName"),
  playerClass: document.querySelector("#playerClass"),
  playerPhone: document.querySelector("#playerPhone"),
  currentXp: document.querySelector("#currentXp"),
  currentStreak: document.querySelector("#currentStreak"),
  badgeList: document.querySelector("#badgeList"),
  comboText: document.querySelector("#comboText"),
  powerBar: document.querySelector("#powerBar"),
  powerText: document.querySelector("#powerText"),
  resultTitle: document.querySelector("#resultTitle"),
  resultSummary: document.querySelector("#resultSummary"),
  finalScore: document.querySelector("#finalScore"),
  finalXp: document.querySelector("#finalXp"),
  finalCoins: document.querySelector("#finalCoins"),
  finalTotalXp: document.querySelector("#finalTotalXp"),
  reviewList: document.querySelector("#reviewList"),
  petCoins: document.querySelector("#petCoins"),
  activePetAvatar: document.querySelector("#activePetAvatar"),
  activePetName: document.querySelector("#activePetName"),
  activePetLore: document.querySelector("#activePetLore"),
  activePetProgress: document.querySelector("#activePetProgress"),
  activePetLevel: document.querySelector("#activePetLevel"),
  petMessage: document.querySelector("#petMessage"),
  petGrid: document.querySelector("#petGrid"),
  battleLog: document.querySelector("#battleLog"),
  battleGrid: document.querySelector("#battleGrid"),
  lobbyPetName: document.querySelector("#lobbyPetName"),
  lobbyPetLore: document.querySelector("#lobbyPetLore"),
  lobbyPetLevel: document.querySelector("#lobbyPetLevel"),
  lobbyPetAttack: document.querySelector("#lobbyPetAttack"),
  lobbyPetCoins: document.querySelector("#lobbyPetCoins"),
  lobbyPetStage: document.querySelector("#lobbyPetStage"),
  lobbyPetRail: document.querySelector("#lobbyPetRail"),
  lobbyCollectionCount: document.querySelector("#lobbyCollectionCount"),
  topStudentName: document.querySelector("#topStudentName"),
  topStudentForm: document.querySelector("#topStudentForm"),
  topPlayerLevel: document.querySelector("#topPlayerLevel"),
  topPlayerXp: document.querySelector("#topPlayerXp"),
  topPlayerXpText: document.querySelector("#topPlayerXpText"),
  topCoins: document.querySelector("#topCoins"),
  bottomStreak: document.querySelector("#bottomStreak"),
  bottomAchievement: document.querySelector("#bottomAchievement"),
  previewTotalXp: document.querySelector("#previewTotalXp"),
  previewGames: document.querySelector("#previewGames"),
  welcomeLeaderboard: document.querySelector("#welcomeLeaderboard"),
  missionHint: document.querySelector("#missionHint"),
  metricStudents: document.querySelector("#metricStudents"),
  metricSessions: document.querySelector("#metricSessions"),
  metricAverage: document.querySelector("#metricAverage"),
  metricXp: document.querySelector("#metricXp"),
  cloudStatus: document.querySelector("#cloudStatus"),
  studentTable: document.querySelector("#studentTable"),
  sessionTable: document.querySelector("#sessionTable"),
};

function makeQuestion(topic, question, options, correct, explanation) {
  return { topic, question, options, correct, explanation };
}

function getEvolutionStage(level = 1) {
  if (level >= PET_MAX_LEVEL) return "final";
  if (level >= 2) return "evolved";
  return "baby";
}

function getEvolutionName(stage) {
  if (stage === "final") return "最终形态";
  if (stage === "evolved") return "进化体";
  return "幼体";
}

function renderPetModel(pet, size = "mini", level = 1) {
  const index = Math.max(0, PETS.findIndex((item) => item.id === pet.id));
  const hue = (index * 37 + pet.rarity * 29) % 360;
  const stage = getEvolutionStage(level);
  return `
    <div class="pet3d ${size} species-${pet.species} stage-${stage}" style="--pet-hue:${hue}">
      <span class="pet3d-base"></span>
      <span class="pet3d-wing"></span>
      <span class="pet3d-tail"></span>
      <span class="pet3d-horn"></span>
      <span class="pet3d-body"></span>
      <span class="pet3d-face"></span>
      <span class="pet3d-crest"></span>
    </div>
  `;
}

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { students: {}, sessions: [] };
  } catch {
    return { students: {}, sessions: [] };
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function isCloudEnabled() {
  return SUPABASE_URL.startsWith("https://") && SUPABASE_ANON_KEY.length > 20;
}

async function supabaseRequest(path, options = {}) {
  if (!isCloudEnabled()) return null;
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(options.headers || {}),
    },
  });
  if (!response.ok) {
    throw new Error(`Supabase error ${response.status}: ${await response.text()}`);
  }
  if (response.status === 204) return null;
  return response.json();
}

function buildStudentCloudRecord(student) {
  return {
    student_id: student.id,
    name: student.name,
    form_name: student.formName || student.className || "-",
    phone: student.phone || "-",
    total_xp: student.totalXp || 0,
    games: student.games || 0,
    best_score: student.bestScore || 0,
    pet_profile: normalizePetProfile(student.petProfile),
    updated_at: new Date().toISOString(),
  };
}

function buildSessionCloudRecord(session) {
  return {
    session_id: session.id,
    student_id: session.studentId,
    name: session.name,
    form_name: session.formName || "-",
    phone: session.phone || "-",
    chapter_id: session.chapterId,
    chapter_title: session.chapterTitle,
    game_mode: session.gameMode,
    score: session.score,
    total: session.total,
    accuracy: session.accuracy,
    xp: session.xp,
    coins: session.coins || 0,
    best_streak: session.bestStreak || 0,
    answers: session.answers || [],
    completed_at: session.completedAt,
  };
}

async function syncSessionToCloud(student, session) {
  if (!isCloudEnabled()) return;
  try {
    await supabaseRequest("students?on_conflict=student_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify(buildStudentCloudRecord(student)),
    });
    await supabaseRequest("sessions?on_conflict=session_id", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates" },
      body: JSON.stringify(buildSessionCloudRecord(session)),
    });
  } catch (error) {
    console.warn("Cloud sync failed; local data was still saved.", error);
  }
}

async function loadCloudData() {
  if (!isCloudEnabled()) return null;
  const [studentsRows, sessionsRows] = await Promise.all([
    supabaseRequest("students?select=*&order=total_xp.desc"),
    supabaseRequest("sessions?select=*&order=completed_at.desc&limit=500"),
  ]);
  const students = {};
  (studentsRows || []).forEach((row) => {
    students[row.student_id] = {
      id: row.student_id,
      name: row.name,
      formName: row.form_name,
      phone: row.phone,
      totalXp: row.total_xp || 0,
      games: row.games || 0,
      bestScore: row.best_score || 0,
      petProfile: normalizePetProfile(row.pet_profile),
    };
  });
  const sessions = (sessionsRows || []).map((row) => ({
    id: row.session_id,
    studentId: row.student_id,
    name: row.name,
    formName: row.form_name,
    phone: row.phone,
    chapterId: row.chapter_id,
    chapterTitle: row.chapter_title,
    gameMode: row.game_mode,
    score: row.score,
    total: row.total,
    accuracy: row.accuracy,
    xp: row.xp,
    coins: row.coins || 0,
    bestStreak: row.best_streak || 0,
    answers: row.answers || [],
    completedAt: row.completed_at,
  }));
  return { students, sessions };
}

function createPetProfile() {
  const starterPet = PETS[Math.floor(Math.random() * PETS.length)];
  return {
    coins: 0,
    activePetId: starterPet.id,
    unlockedPetIds: [starterPet.id],
    pets: {
      [starterPet.id]: { level: 1, exp: 0 },
    },
  };
}

function normalizePetProfile(profile) {
  const next = profile || createPetProfile();
  next.coins = Number(next.coins || 0);
  next.unlockedPetIds = Array.isArray(next.unlockedPetIds) && next.unlockedPetIds.length
    ? next.unlockedPetIds
    : [PETS[0].id];
  next.activePetId = next.activePetId || next.unlockedPetIds[0] || PETS[0].id;
  next.pets = next.pets || {};
  next.unlockedPetIds.forEach((petId) => {
    if (!next.pets[petId]) next.pets[petId] = { level: 1, exp: 0 };
  });
  return next;
}

function getPetProfile(studentId) {
  const data = loadData();
  const student = data.students[studentId];
  return normalizePetProfile(student?.petProfile);
}

function savePetProfile(studentId, profile) {
  const data = loadData();
  const student = data.students[studentId] || {
    id: studentId,
    name: state.player?.name || "Student",
    formName: state.player?.formName || "-",
    phone: state.player?.phone || "-",
    totalXp: 0,
    games: 0,
    bestScore: 0,
  };
  data.students[studentId] = {
    ...student,
    petProfile: normalizePetProfile(profile),
  };
  saveData(data);
}

function getActivePetPower() {
  const profile = normalizePetProfile(state.petProfile);
  const stats = profile.pets[profile.activePetId] || { level: 1, exp: 0 };
  return Math.max(1, stats.level || 1);
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
  if (name === "teacher") renderTeacherData();
  if (name === "welcome") renderWelcomeStats();
  if (name === "pet") renderPetGarden();
}

function openTeacherData() {
  const pin = prompt("Teacher PIN / 老师密码:");
  if (pin === TEACHER_PIN) {
    showScreen("teacher");
    return;
  }
  if (pin !== null) {
    alert("PIN salah. Students hanya boleh lihat leaderboard sahaja.");
  }
  showScreen("welcome");
}

function getStudentId(name, formName, phone) {
  return `${name.trim().toLowerCase()}::${formName.trim().toLowerCase()}::${phone.trim()}`;
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function populateChapters() {
  els.chapterSelect.innerHTML = chapters
    .map((chapter) => `<option value="${chapter.id}">${chapter.title}</option>`)
    .join("");
  updateMissionHint();
}

function updateMissionHint() {
  const chapter = getSelectedChapter();
  els.missionHint.textContent = chapter ? chapter.hint : "Pilih Bab, jawab soalan, kumpul XP.";
}

function getSelectedMode() {
  return document.querySelector('input[name="gameMode"]:checked')?.value || "classic";
}

function updateModeHint() {
  const modeId = getSelectedMode();
  els.modeHint.textContent = GAME_MODES[modeId].hint;
  document.querySelectorAll(".mode-card").forEach((card) => {
    const input = card.querySelector("input");
    card.classList.toggle("selected", input.value === modeId);
  });
}

function getSelectedChapter() {
  return chapters.find((chapter) => chapter.id === els.chapterSelect.value) || chapters[0];
}

function startGame(name, formName, phone, chapterId, modeId = "classic") {
  const chapter = chapters.find((item) => item.id === chapterId) || chapters[0];
  const mode = GAME_MODES[modeId] ? modeId : "classic";
  state.player = {
    id: getStudentId(name, formName, phone),
    name: name.trim(),
    formName: formName.trim(),
    phone: phone.trim(),
  };
  state.chapter = chapter;
  state.gameMode = mode;
  state.petProfile = getPetProfile(state.player.id);
  state.gameQuestions = buildGameQuestions(chapter);
  state.currentIndex = 0;
  state.score = 0;
  state.xp = 0;
  state.coins = 0;
  state.bossHp = 100;
  state.treasure = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.answers = [];
  state.locked = false;
  els.playerName.textContent = state.player.name;
  els.playerClass.textContent = state.player.formName;
  els.playerPhone.textContent = state.player.phone;
  updateHud();
  showScreen("game");
  renderQuestion();
}

function buildGameQuestions(chapter) {
  const pool = chapter.id === "all"
    ? chapters.flatMap((item) => item.questions)
    : chapter.questions;
  const allQuestions = chapters.flatMap((item) => item.questions);
  if (chapter.id !== "all" && pool.length >= GAME_LENGTH) {
    const chapterQuestions = shuffle(pool).slice(0, 6);
    const bonusQuestions = shuffle(allQuestions.filter((question) => !chapterQuestions.includes(question))).slice(0, 2);
    return shuffle([...chapterQuestions, ...bonusQuestions])
      .slice(0, GAME_LENGTH)
      .map(prepareQuestionForPlay);
  }
  if (pool.length >= GAME_LENGTH) {
    return shuffle(pool).slice(0, GAME_LENGTH).map(prepareQuestionForPlay);
  }
  const repeated = [];
  while (repeated.length < GAME_LENGTH) {
    repeated.push(...shuffle(pool));
  }
  return repeated.slice(0, GAME_LENGTH).map(prepareQuestionForPlay);
}

function prepareQuestionForPlay(question) {
  const correctText = question.options[question.correct];
  const balancedOptions = balanceOptionLengths(question.options, question.correct);
  const shuffledOptions = shuffle(balancedOptions.map((text, index) => ({
    text,
    isCorrect: index === question.correct,
  })));

  return {
    ...question,
    options: shuffledOptions.map((option) => option.text),
    correct: shuffledOptions.findIndex((option) => option.isCorrect),
    correctText,
  };
}

function balanceOptionLengths(options, correctIndex) {
  const correctLength = options[correctIndex].length;
  const isCorrectVeryLong = options.every((option, index) => index === correctIndex || correctLength - option.length >= 10);
  if (!isCorrectVeryLong) return [...options];

  const suffixes = [
    " dalam konteks Sejarah Form 1",
    " sebagai jawapan KSSM yang tepat",
    " berdasarkan fakta bab ini",
    " mengikut konsep utama topik ini",
  ];

  return options.map((option, index) => {
    if (index === correctIndex) return option;
    const suffix = suffixes[index % suffixes.length];
    return option.length + suffix.length < correctLength - 3 ? `${option}${suffix}` : option;
  });
}

function renderQuestion() {
  clearInterval(state.timer);
  state.locked = false;
  state.secondsLeft = GAME_MODES[state.gameMode].seconds;
  state.questionStartedAt = Date.now();

  const question = state.gameQuestions[state.currentIndex];
  const progress = Math.round((state.currentIndex / state.gameQuestions.length) * 100);
  els.questionCounter.textContent = `Soalan ${state.currentIndex + 1}/${state.gameQuestions.length}`;
  els.topicLabel.textContent = question.topic;
  els.timerLabel.textContent = `${state.secondsLeft}s`;
  els.missionLabel.textContent = state.chapter.title;
  els.modeLabel.textContent = GAME_MODES[state.gameMode].name;
  els.arenaTitle.textContent = GAME_MODES[state.gameMode].arenaTitle;
  els.arenaText.textContent = getArenaText();
  updateArena();
  els.progressBar.style.width = `${progress}%`;
  els.questionText.textContent = question.question;
  els.feedbackBox.hidden = true;
  els.feedbackBox.className = "feedback";
  els.effectLayer.innerHTML = "";
  els.nextQuestionBtn.hidden = true;
  els.answerGrid.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.dataset.index = String(index);
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
    button.addEventListener("click", () => selectAnswer(index));
    els.answerGrid.appendChild(button);
  });

  state.timer = setInterval(() => {
    state.secondsLeft -= 1;
    els.timerLabel.textContent = `${state.secondsLeft}s`;
    if (state.secondsLeft <= 5) els.timerLabel.style.color = "var(--red)";
    updateArena();
    if (state.secondsLeft <= 0) selectAnswer(null);
  }, 1000);
  els.timerLabel.style.color = "var(--gold-dark)";
}
function selectAnswer(selectedIndex) {
  if (state.locked) return;
  state.locked = true;
  clearInterval(state.timer);

  const question = state.gameQuestions[state.currentIndex];
  const isCorrect = selectedIndex === question.correct;
  const timeTaken = Math.round((Date.now() - state.questionStartedAt) / 1000);
  const modeSeconds = GAME_MODES[state.gameMode].seconds;
  const speedBonus = Math.max(0, modeSeconds - timeTaken);
  state.treasure = isCorrect && state.gameMode === "treasure"
    ? [0, 10, 20, 35, 50][Math.floor(Math.random() * 5)]
    : 0;
  const modeBonus = getModeBonus(isCorrect, speedBonus);
  const earnedXp = isCorrect ? Math.max(30, 55 + speedBonus + state.streak * 8 + modeBonus) : 8;
  const earnedCoins = isCorrect
    ? Math.max(8, 12 + Math.floor(speedBonus / 2) + state.streak * 3 + Math.floor(modeBonus / 10))
    : 3;

  if (isCorrect) {
    state.score += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    applyModeSuccess(speedBonus);
    playTone("correct");
    flashStage("screen-flash");
    popFloat(`+${earnedCoins} coins`);
  } else {
    state.streak = 0;
    if (state.gameMode === "boss") state.bossHp = Math.min(100, state.bossHp + 5);
    playTone("wrong");
    flashStage("screen-danger");
  }
  state.xp += earnedXp;
  state.coins += earnedCoins;

  state.answers.push({
    question: question.question,
    topic: question.topic,
    selected: selectedIndex === null ? "Timeout" : question.options[selectedIndex],
    correct: question.correctText || question.options[question.correct],
    isCorrect,
    timeTaken,
    xp: earnedXp,
    coins: earnedCoins,
    gameMode: state.gameMode,
  });

  [...els.answerGrid.children].forEach((button, index) => {
    button.disabled = true;
    if (index === question.correct) button.classList.add("correct", "pop");
    if (index === selectedIndex && !isCorrect) button.classList.add("wrong", "shake");
  });

  els.feedbackBox.hidden = false;
  els.feedbackBox.classList.toggle("bad", !isCorrect);
  els.feedbackBox.classList.toggle("bonus", isCorrect && state.streak >= 3);
  els.feedbackBox.textContent = getFeedbackText(isCorrect, earnedXp, question);
  els.nextQuestionBtn.hidden = false;
  els.progressBar.style.width = `${Math.round(((state.currentIndex + 1) / state.gameQuestions.length) * 100)}%`;
  updateArena();
  updateHud();
}

function getModeBonus(isCorrect, speedBonus) {
  if (!isCorrect) return 0;
  if (state.gameMode === "rush") return speedBonus * 2;
  if (state.gameMode === "boss") return 15;
  if (state.gameMode === "treasure") return state.treasure;
  return 0;
}

function applyModeSuccess(speedBonus) {
  if (state.gameMode === "boss") {
    state.bossHp = Math.max(0, state.bossHp - (14 + getActivePetPower() + Math.min(10, speedBonus)));
  }
  if (state.gameMode === "treasure") {
    if (state.treasure > 0) {
      els.feedbackBox?.classList.add("treasure-reveal");
      popFloat(`Treasure +${state.treasure}`);
    }
  }
}

function getFeedbackText(isCorrect, earnedXp, question) {
  if (isCorrect && state.streak >= 3) {
    return `Combo aktif! Jawapan betul, +${earnedXp} XP. ${question.explanation}`;
  }
  if (isCorrect) {
    return `Jawapan betul! +${earnedXp} XP. ${question.explanation}`;
  }
  return `Belum tepat. Jawapan betul: ${question.correctText || question.options[question.correct]}. ${question.explanation}`;
}

function getArenaText() {
  if (state.gameMode === "boss") {
    const profile = normalizePetProfile(state.petProfile);
    const pet = PETS.find((item) => item.id === profile.activePetId) || PETS[0];
    return `${pet.name} Lv.${getActivePetPower()} menyerang Boss. Boss HP tinggal ${state.bossHp}%.`;
  }
  if (state.gameMode === "rush") return `${state.secondsLeft}s lagi. Jawab cepat untuk speed bonus.`;
  if (state.gameMode === "treasure") return state.treasure > 0 ? `Peti bonus terbuka: +${state.treasure} XP.` : "Jawab betul untuk peluang buka peti bonus.";
  return GAME_MODES[state.gameMode].arenaText;
}

function updateArena() {
  if (state.gameMode === "boss") {
    els.arenaBar.style.width = `${state.bossHp}%`;
    els.arenaText.textContent = getArenaText();
    return;
  }
  if (state.gameMode === "rush") {
    const percent = Math.round((state.secondsLeft / GAME_MODES[state.gameMode].seconds) * 100);
    els.arenaBar.style.width = `${Math.max(0, percent)}%`;
    els.arenaText.textContent = getArenaText();
    return;
  }
  if (state.gameMode === "treasure") {
    const percent = Math.min(100, state.score * 12 + state.treasure);
    els.arenaBar.style.width = `${percent}%`;
    els.arenaText.textContent = getArenaText();
    return;
  }
  els.arenaBar.style.width = `${Math.round((state.score / GAME_LENGTH) * 100)}%`;
  els.arenaText.textContent = getArenaText();
}

function flashStage(className) {
  const stage = document.querySelector(".quiz-stage");
  stage.classList.remove("screen-flash", "screen-danger");
  requestAnimationFrame(() => {
    stage.classList.add(className);
    setTimeout(() => stage.classList.remove(className), 380);
  });
}

function popFloat(text) {
  const item = document.createElement("div");
  item.className = "float-pop";
  item.textContent = text;
  els.effectLayer.appendChild(item);
  setTimeout(() => item.remove(), 950);
}

function updateHud() {
  els.currentXp.textContent = state.xp;
  els.currentStreak.textContent = state.streak;
  const badges = [];
  if (state.score >= 3) badges.push(["S", "Sejarawan"]);
  if (state.bestStreak >= 3) badges.push(["C", "Combo"]);
  if (state.xp >= 350) badges.push(["H", "Hero"]);
  if (badges.length === 0) badges.push(["M", "Misi"]);
  els.badgeList.innerHTML = badges.map(([icon, label]) => `<div class="badge"><span>${icon}</span>${label}</div>`).join("");
  els.comboText.textContent = state.streak >= 3
    ? `Combo ${state.streak}! XP bonus sedang aktif.`
    : "Jawab dengan teliti untuk aktifkan combo.";
  const power = Math.min(100, state.streak * 34);
  els.powerBar.style.width = `${power}%`;
  els.powerText.textContent = power >= 100
    ? "Power aktif! Jawapan betul seterusnya dapat bonus combo."
    : "Power akan aktif selepas 3 jawapan betul.";
}

function nextQuestion() {
  if (state.currentIndex < state.gameQuestions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    finishGame();
  }
}

function finishGame() {
  clearInterval(state.timer);
  const data = loadData();
  const petProfile = normalizePetProfile(state.petProfile);
  petProfile.coins += state.coins;
  const previous = data.students[state.player.id] || {
    id: state.player.id,
    name: state.player.name,
    formName: state.player.formName,
    phone: state.player.phone,
    totalXp: 0,
    games: 0,
    bestScore: 0,
    petProfile: createPetProfile(),
  };

  const session = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    studentId: state.player.id,
    name: state.player.name,
    formName: state.player.formName,
    phone: state.player.phone,
    chapterId: state.chapter.id,
    chapterTitle: state.chapter.title,
    gameMode: GAME_MODES[state.gameMode].name,
    score: state.score,
    total: state.gameQuestions.length,
    accuracy: Math.round((state.score / state.gameQuestions.length) * 100),
    xp: state.xp,
    coins: state.coins,
    bestStreak: state.bestStreak,
    answers: state.answers,
    completedAt: new Date().toISOString(),
  };

  data.students[state.player.id] = {
    ...previous,
    name: state.player.name,
    formName: state.player.formName,
    phone: state.player.phone,
    totalXp: previous.totalXp + state.xp,
    games: previous.games + 1,
    bestScore: Math.max(previous.bestScore, state.score),
    petProfile,
  };
  data.sessions.unshift(session);
  saveData(data);
  state.petProfile = petProfile;
  syncSessionToCloud(data.students[state.player.id], session);

  const totalXp = data.students[state.player.id].totalXp;
  els.resultTitle.textContent = state.score >= 8 ? "Hebat, Sejarah Hero!" : state.score >= 5 ? "Bagus, teruskan misi!" : "Cuba lagi, explorer!";
  els.resultSummary.textContent = `${state.player.name}, kamu menyelesaikan ${state.chapter.title} dalam ${GAME_MODES[state.gameMode].name} dengan ${state.score}/${state.gameQuestions.length} jawapan betul. Kamu dapat ${state.coins} coins untuk beli makanan pet.`;
  els.finalScore.textContent = `${state.score}/${state.gameQuestions.length}`;
  els.finalXp.textContent = state.xp;
  els.finalCoins.textContent = state.coins;
  els.finalTotalXp.textContent = totalXp;
  renderReview();
  showScreen("result");
}

function renderReview() {
  const wrongAnswers = state.answers.filter((answer) => !answer.isCorrect);
  if (wrongAnswers.length === 0) {
    els.reviewList.innerHTML = `<div class="review-item"><strong>Perfect!</strong> Semua jawapan betul. Kamu boleh cuba Bab lain untuk kumpul XP lebih tinggi.</div>`;
    return;
  }
  els.reviewList.innerHTML = wrongAnswers
    .slice(0, 4)
    .map(
      (answer) => `
        <div class="review-item">
          <strong>${answer.topic}</strong><br />
          ${answer.question}<br />
          Jawapan betul: <strong>${answer.correct}</strong>
        </div>
      `,
    )
    .join("");
}

function renderPetGarden() {
  if (!state.player) {
    els.petCoins.textContent = "0";
    els.activePetAvatar.innerHTML = "";
    els.activePetName.textContent = "请先输入学生资料";
    els.activePetLore.textContent = "回到 Student Game，填写名字、Form 和电话后开始玩。";
    els.activePetProgress.style.width = "0%";
    els.activePetLevel.textContent = "Level 0 / 10";
    els.petGrid.innerHTML = `<div class="pet-card"><h4>Belum login</h4><p>学生开始游戏后才会建立宠物资料。</p><button disabled>Locked</button></div>`;
    els.battleGrid.innerHTML = "";
    els.battleLog.textContent = "先输入学生资料，之后才能进行同学宠物对战。";
    return;
  }
  state.petProfile = getPetProfile(state.player.id);
  const profile = state.petProfile;
  const activePet = PETS.find((pet) => pet.id === profile.activePetId) || PETS[0];
  const activeStats = profile.pets[activePet.id] || { level: 1, exp: 0 };
  const expPercent = activeStats.level >= PET_MAX_LEVEL
    ? 100
    : Math.round((activeStats.exp / PET_EXP_PER_LEVEL) * 100);

  els.petCoins.textContent = profile.coins;
  els.activePetAvatar.innerHTML = renderPetModel(activePet, "large", activeStats.level);
  els.activePetName.textContent = `${getEvolutionName(getEvolutionStage(activeStats.level))}${activePet.name}`;
  els.activePetLore.textContent = activePet.lore;
  els.activePetProgress.style.width = `${expPercent}%`;
  els.activePetLevel.textContent = `Level ${activeStats.level} / ${PET_MAX_LEVEL} · ${getEvolutionName(getEvolutionStage(activeStats.level))} · EXP ${activeStats.exp}/${PET_EXP_PER_LEVEL}`;
  els.petMessage.textContent = canUnlockNewPet(profile)
    ? "当前宠物已经满级，可以从 100 只神兽里选择新的宠物。"
    : "用答题金币买食物，喂养神兽升级。";

  els.petGrid.innerHTML = PETS.map((pet, index) => {
    const unlocked = profile.unlockedPetIds.includes(pet.id);
    const petStats = profile.pets[pet.id] || { level: 0, exp: 0 };
    const active = profile.activePetId === pet.id;
    const canUnlock = !unlocked && canUnlockNewPet(profile);
    const actionText = active ? "Active" : unlocked ? "Choose" : canUnlock ? "Unlock" : "Locked";
    return `
      <article class="pet-card ${unlocked ? "" : "locked"} ${active ? "active" : ""}">
        <div class="pet-avatar">${renderPetModel(pet, "mini", petStats.level || 1)}</div>
        <h4>${index + 1}. ${pet.name}</h4>
        <p>${pet.lore}</p>
        <small>Rarity ${pet.rarity} · Lv ${petStats.level || 0} · ${petStats.level ? getEvolutionName(getEvolutionStage(petStats.level)) : "未拥有"}</small>
        <button type="button" data-pet-id="${pet.id}" ${active || (!unlocked && !canUnlock) ? "disabled" : ""}>${actionText}</button>
      </article>
    `;
  }).join("");
  renderClassBattles();
}

function renderClassBattles() {
  const data = loadData();
  const rivals = Object.values(data.students)
    .filter((student) => student.id !== state.player.id && student.petProfile)
    .sort((a, b) => (b.totalXp || 0) - (a.totalXp || 0))
    .slice(0, 12);

  if (!rivals.length) {
    els.battleGrid.innerHTML = `<div class="battle-card"><div class="pet-avatar">VS</div><div><h4>还没有同学资料</h4><p>同一台设备上有其他学生玩过后，这里就会出现挑战对象。</p></div></div>`;
    return;
  }

  els.battleGrid.innerHTML = rivals.map((student) => {
    const profile = normalizePetProfile(student.petProfile);
    const pet = PETS.find((item) => item.id === profile.activePetId) || PETS[0];
    const stats = profile.pets[pet.id] || { level: 1, exp: 0 };
    return `
      <article class="battle-card">
        <div class="pet-avatar">${renderPetModel(pet, "battle", stats.level)}</div>
        <div>
          <h4>${escapeHtml(student.name)} · ${pet.name}</h4>
          <p>Lv ${stats.level} · ${escapeHtml(student.formName || "-")} · ${student.totalXp || 0} XP</p>
        </div>
        <button type="button" data-rival-id="${student.id}">Challenge</button>
      </article>
    `;
  }).join("");
}

function canUnlockNewPet(profile) {
  const activeStats = profile.pets[profile.activePetId];
  return activeStats && activeStats.level >= PET_MAX_LEVEL && profile.unlockedPetIds.length < PETS.length;
}

function selectOrUnlockPet(petId) {
  if (!state.player) return;
  const profile = normalizePetProfile(state.petProfile);
  const petIndex = PETS.findIndex((pet) => pet.id === petId);
  if (petIndex < 0) return;

  if (profile.unlockedPetIds.includes(petId)) {
    profile.activePetId = petId;
    els.petMessage.textContent = "已切换当前神兽。";
  } else if (canUnlockNewPet(profile)) {
    profile.unlockedPetIds.push(petId);
    profile.pets[petId] = { level: 1, exp: 0 };
    profile.activePetId = petId;
    els.petMessage.textContent = "新神兽已解锁！";
    playTone("correct");
  }
  state.petProfile = profile;
  savePetProfile(state.player.id, profile);
  renderPetGarden();
}

function feedActivePet(foodId) {
  if (!state.player) {
    alert("请先在 Student Game 输入学生资料。");
    return;
  }
  const food = FOOD_ITEMS[foodId];
  const profile = normalizePetProfile(state.petProfile);
  const activeStats = profile.pets[profile.activePetId];
  if (!food || !activeStats) return;
  if (profile.coins < food.cost) {
    els.petMessage.textContent = "金币不够，先去答题赚 coins。";
    playTone("wrong");
    return;
  }
  if (activeStats.level >= PET_MAX_LEVEL) {
    els.petMessage.textContent = "这只神兽已经满级，可以解锁下一只。";
    return;
  }
  profile.coins -= food.cost;
  activeStats.exp += food.exp;
  while (activeStats.exp >= PET_EXP_PER_LEVEL && activeStats.level < PET_MAX_LEVEL) {
    activeStats.exp -= PET_EXP_PER_LEVEL;
    activeStats.level += 1;
    playTone("correct");
  }
  if (activeStats.level >= PET_MAX_LEVEL) activeStats.exp = 0;
  state.petProfile = profile;
  savePetProfile(state.player.id, profile);
  els.petMessage.textContent = `${FOOD_ITEMS[foodId].name} 已喂食，神兽获得 ${food.exp} EXP。`;
  renderPetGarden();
}

function challengeRival(rivalId) {
  if (!state.player) return;
  const data = loadData();
  const self = data.students[state.player.id];
  const rival = data.students[rivalId];
  if (!self || !rival) return;

  const selfProfile = normalizePetProfile(self.petProfile);
  const rivalProfile = normalizePetProfile(rival.petProfile);
  const selfPet = PETS.find((pet) => pet.id === selfProfile.activePetId) || PETS[0];
  const rivalPet = PETS.find((pet) => pet.id === rivalProfile.activePetId) || PETS[0];
  const selfLevel = selfProfile.pets[selfPet.id]?.level || 1;
  const rivalLevel = rivalProfile.pets[rivalPet.id]?.level || 1;
  const selfPower = selfLevel * 12 + Math.floor((self.totalXp || 0) / 80) + Math.floor(Math.random() * 20);
  const rivalPower = rivalLevel * 12 + Math.floor((rival.totalXp || 0) / 80) + Math.floor(Math.random() * 20);
  const won = selfPower >= rivalPower;
  const reward = won ? 35 : 8;

  selfProfile.coins += reward;
  self.petProfile = selfProfile;
  self.petBattles = self.petBattles || [];
  self.petBattles.unshift({
    rivalId,
    rivalName: rival.name,
    selfPet: selfPet.name,
    rivalPet: rivalPet.name,
    selfPower,
    rivalPower,
    won,
    reward,
    battledAt: new Date().toISOString(),
  });
  data.students[state.player.id] = self;
  saveData(data);
  state.petProfile = selfProfile;
  els.battleLog.textContent = won
    ? `${selfPet.name} 打败了 ${rival.name} 的 ${rivalPet.name}！获得 ${reward} coins。`
    : `${selfPet.name} 输给了 ${rival.name} 的 ${rivalPet.name}，但仍获得 ${reward} coins 练习奖励。`;
  playTone(won ? "correct" : "wrong");
  renderPetGarden();
}

function renderWelcomeStats() {
  const data = loadData();
  const students = Object.values(data.students).sort((a, b) => b.totalXp - a.totalXp);
  const totalXp = students.reduce((sum, student) => sum + student.totalXp, 0);
  els.previewTotalXp.textContent = totalXp;
  els.previewGames.textContent = data.sessions.length;
  els.welcomeLeaderboard.innerHTML = students.length
    ? students.slice(0, 5).map((student) => `<li>${escapeHtml(student.name)} <strong>${student.totalXp} XP</strong></li>`).join("")
    : `<li class="empty-row">Belum ada pemain.</li>`;
  renderLobbyPet();
}

function renderLobbyPet() {
  const profile = state.player ? getPetProfile(state.player.id) : createPetProfile();
  const pet = PETS.find((item) => item.id === profile.activePetId) || PETS[0];
  const stats = profile.pets[pet.id] || { level: 1, exp: 0 };
  const totalXp = state.player ? (loadData().students[state.player.id]?.totalXp || 0) : 0;
  const playerLevel = Math.max(1, Math.floor(totalXp / 180) + 1);
  els.lobbyPetName.textContent = `${getEvolutionName(getEvolutionStage(stats.level))}${pet.name}`;
  els.lobbyPetLore.textContent = state.player
    ? `${state.player.name} 的当前神兽。答题赚 coins 后可以喂食升级。`
    : "先填写资料开始游戏，系统会随机送你第一只神兽。";
  els.lobbyPetLevel.textContent = `Lv ${stats.level}`;
  els.lobbyPetAttack.textContent = 20 + stats.level * 12;
  els.lobbyPetCoins.textContent = profile.coins || 0;
  els.lobbyPetStage.innerHTML = renderPetModel(pet, "large", stats.level);
  els.topStudentName.textContent = state.player?.name || "Aiman Hakimi";
  els.topStudentForm.textContent = state.player?.formName || "Form 1 Bestari";
  els.topPlayerLevel.textContent = `Level ${playerLevel}`;
  els.topPlayerXp.style.width = `${Math.min(100, Math.round((totalXp % 900) / 9))}%`;
  els.topPlayerXpText.textContent = `${totalXp % 900} / 900 XP`;
  els.topCoins.textContent = profile.coins || 0;
  els.bottomStreak.textContent = `${state.bestStreak || 0} hari`;
  els.bottomAchievement.textContent = `${profile.unlockedPetIds.length} / 30`;
  els.lobbyCollectionCount.textContent = `${profile.unlockedPetIds.length} / 100`;
  const railPets = [
    ...profile.unlockedPetIds.map((id) => PETS.find((item) => item.id === id)).filter(Boolean),
    ...PETS.filter((item) => !profile.unlockedPetIds.includes(item.id)).slice(0, 8),
  ].slice(0, 8);
  els.lobbyPetRail.innerHTML = railPets.map((railPet) => {
    const railStats = profile.pets[railPet.id] || { level: 0, exp: 0 };
    const active = railPet.id === profile.activePetId;
    return `
      <article class="lobby-rail-card ${active ? "active" : ""}">
        <div class="pet-avatar">${renderPetModel(railPet, "battle", railStats.level || 1)}</div>
        <h4>${railPet.name}</h4>
        <small>Level ${railStats.level || 0} ${railStats.level >= PET_MAX_LEVEL ? "(Final)" : ""}</small>
      </article>
    `;
  }).join("");
}

async function renderTeacherData() {
  let data = loadData();
  els.cloudStatus.textContent = isCloudEnabled()
    ? "Data mode: Cloud sync enabled"
    : "Data mode: Local only";
  if (isCloudEnabled()) {
    try {
      const cloudData = await loadCloudData();
      if (cloudData) data = cloudData;
    } catch (error) {
      console.warn("Cloud teacher data failed; showing local data.", error);
      els.cloudStatus.textContent = "Data mode: Cloud failed, showing local backup";
    }
  }
  const students = Object.values(data.students).sort((a, b) => b.totalXp - a.totalXp);
  const sessions = data.sessions;
  const totalXp = students.reduce((sum, student) => sum + student.totalXp, 0);
  const average = sessions.length
    ? Math.round(sessions.reduce((sum, session) => sum + session.accuracy, 0) / sessions.length)
    : 0;

  els.metricStudents.textContent = students.length;
  els.metricSessions.textContent = sessions.length;
  els.metricAverage.textContent = `${average}%`;
  els.metricXp.textContent = totalXp;

  els.studentTable.innerHTML = students.length
    ? students
        .map(
          (student) => `
            <tr>
              <td>${escapeHtml(student.name)}</td>
              <td>${escapeHtml(student.formName || student.className || "-")}</td>
              <td>${escapeHtml(student.phone || "-")}</td>
              <td>${student.games}</td>
              <td>${student.totalXp} · ${normalizePetProfile(student.petProfile).coins} coins</td>
              <td>${student.bestScore}/${GAME_LENGTH}</td>
            </tr>
          `,
        )
        .join("")
    : `<tr><td class="empty-row" colspan="6">Belum ada data murid.</td></tr>`;

  els.sessionTable.innerHTML = sessions.length
    ? sessions
        .slice(0, 12)
        .map(
          (session) => `
            <tr>
              <td>${new Date(session.completedAt).toLocaleString()}</td>
              <td>${escapeHtml(session.name)}</td>
              <td>${escapeHtml(session.chapterTitle || "-")}</td>
              <td>${escapeHtml(session.gameMode || "-")}</td>
              <td>${session.score}/${session.total}</td>
              <td>${session.accuracy}%</td>
              <td>${session.xp} · ${session.coins || 0} coins</td>
            </tr>
          `,
        )
        .join("")
    : `<tr><td class="empty-row" colspan="7">Belum ada sesi permainan.</td></tr>`;
}

function exportCsv() {
  const data = loadData();
  const rows = [
    ["completed_at", "student_name", "form", "phone", "chapter", "mode", "score", "total", "accuracy", "xp", "coins", "best_streak"],
    ...data.sessions.map((session) => [
      session.completedAt,
      session.name,
      session.formName,
      session.phone,
      session.chapterTitle,
      session.gameMode,
      session.score,
      session.total,
      `${session.accuracy}%`,
      session.xp,
      session.coins || 0,
      session.bestStreak,
    ]),
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `misi-sejarah-f1-data-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function playTone(type) {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const frequencies = {
      correct: [523, 659, 784],
      wrong: [220, 180],
    }[type];
    oscillator.type = type === "wrong" ? "sawtooth" : "sine";
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    gain.gain.setValueAtTime(0.001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.09, audioContext.currentTime + 0.02);
    frequencies.forEach((frequency, index) => {
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime + index * 0.08);
    });
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.28);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch {
    // Sound is optional; gameplay continues if the browser blocks audio.
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return entities[char];
  });
}

els.joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  startGame(els.studentName.value, els.formName.value, els.phoneNumber.value, els.chapterSelect.value, getSelectedMode());
});

els.chapterSelect.addEventListener("change", updateMissionHint);
els.modeGrid.addEventListener("change", updateModeHint);
els.nextQuestionBtn.addEventListener("click", nextQuestion);
document.querySelector("#playAgainBtn").addEventListener("click", () => startGame(state.player.name, state.player.formName, state.player.phone, state.chapter.id, state.gameMode));
document.querySelector("#openPetsBtn").addEventListener("click", () => showScreen("pet"));
document.querySelector("#backHomeBtn").addEventListener("click", () => showScreen("welcome"));
document.querySelector("#studentModeBtn").addEventListener("click", () => showScreen("welcome"));
document.querySelector("#petModeBtn").addEventListener("click", () => showScreen("pet"));
document.querySelector("#lobbyFeedBtn").addEventListener("click", () => showScreen("pet"));
document.querySelector("#lobbyBattleBtn").addEventListener("click", () => showScreen("pet"));
document.querySelector("#classBattleBtn").addEventListener("click", () => showScreen("pet"));
document.querySelector("#teacherModeBtn").addEventListener("click", openTeacherData);
document.querySelector("#exportCsvBtn").addEventListener("click", exportCsv);
document.querySelector("#clearDataBtn").addEventListener("click", () => {
  if (confirm("Clear all local game data on this browser?")) {
    localStorage.removeItem(STORAGE_KEY);
    renderTeacherData();
    renderWelcomeStats();
  }
});
els.petGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-pet-id]");
  if (button) selectOrUnlockPet(button.dataset.petId);
});
els.battleGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-rival-id]");
  if (button) challengeRival(button.dataset.rivalId);
});
document.querySelectorAll(".food-button").forEach((button) => {
  button.addEventListener("click", () => feedActivePet(button.dataset.food));
});
document.querySelector("#copyLinkBtn").addEventListener("click", async () => {
  const link = location.href.split("#")[0];
  try {
    await navigator.clipboard.writeText(link);
    alert("Link copied. 你可以 send 给学生。");
  } catch {
    prompt("Copy this link:", link);
  }
});

populateChapters();
updateModeHint();
renderWelcomeStats();
