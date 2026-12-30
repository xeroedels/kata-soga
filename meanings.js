const MEANINGS = {
  abadi: { en: "eternal; everlasting", id: "kekal; tidak berkesudahan" },
  abang: {
    en: "older brother; also a polite way to address a young man",
    id: "kakak laki-laki; sapaan untuk lelaki yang lebih muda"
  },
  absen: { en: "absent; attendance record", id: "tidak hadir; daftar hadir" },
  acara: { en: "event; programme", id: "kegiatan yang dijadwalkan; program" },
  agama: {
    en: "religion",
    id: "kepercayaan kepada Tuhan beserta ajaran dan aturannya"
  },
  agung: { en: "grand; majestic; supreme", id: "besar dan mulia" },
  ajaib: {
    en: "miraculous; magical; amazing",
    id: "luar biasa dan tidak masuk akal"
  },
  ajang: {
    en: "arena; venue; platform for an event",
    id: "tempat atau kesempatan untuk bertanding atau tampil"
  },
  akbar: { en: "great; grand (often 'big event')", id: "besar; hebat" },
  akhir: { en: "end; final; last", id: "bagian penghabisan; terakhir" },
  akrab: {
    en: "close; familiar; intimate (of friends)",
    id: "dekat dan erat hubungannya"
  },
  akses: {
    en: "access",
    id: "jalan masuk atau kesempatan untuk menggunakan sesuatu"
  },
  aktif: { en: "active", id: "giat; sering bergerak atau berkegiatan" },
  aktor: {
    en: "actor; also 'the person behind something'",
    id: "pemain film atau sandiwara; pelaku"
  },
  alami: {
    en: "natural; to experience (verb root: mengalami)",
    id: "berasal dari alam; mengalami"
  },
  alarm: {
    en: "alarm",
    id: "tanda bunyi untuk memperingatkan atau membangunkan"
  },
  album: { en: "album", id: "kumpulan foto atau lagu dalam satu wadah" },
  alias: {
    en: "alias; also known as",
    id: "nama lain; atau yang juga disebut"
  },
  ambil: {
    en: "take; fetch; pick up",
    id: "memegang lalu membawa; mendapatkan"
  },
  ampuh: {
    en: "powerful; effective; potent",
    id: "sangat manjur atau berkhasiat"
  },
  ampun: {
    en: "mercy; forgiveness; 'please forgive me'",
    id: "maaf; keringanan hukuman"
  },
  andai: { en: "if; suppose (as in 'andai saja')", id: "seandainya; kalau" },
  aneka: { en: "various; assorted", id: "bermacam-macam" },
  angel: {
    en: "difficult; hard (Javanese-influenced, informal)",
    id: "sulit; susah"
  },
  angin: { en: "wind", id: "udara yang bergerak" },
  angka: { en: "number; digit; figure", id: "tanda untuk menyatakan bilangan" },
  angsa: { en: "swan; goose", id: "unggas air berleher panjang" },
  antar: {
    en: "to deliver; to escort; to take someone somewhere",
    id: "membawa seseorang atau barang ke suatu tempat"
  },
  april: { en: "April", id: "bulan keempat dalam setahun" },
  arena: { en: "arena", id: "tempat bertanding atau berlaga" },
  aroma: { en: "aroma; scent", id: "bau yang sedap" },
  arsip: { en: "archive; records", id: "kumpulan dokumen yang disimpan" },
  artis: {
    en: "celebrity; performer; artist",
    id: "orang yang terkenal di dunia hiburan"
  },
  arwah: { en: "spirit of the dead", id: "roh orang yang sudah meninggal" },
  asasi: {
    en: "fundamental; basic (as in 'hak asasi' = human rights)",
    id: "bersifat dasar"
  },
  asing: {
    en: "foreign; strange; unfamiliar",
    id: "dari luar negeri; tidak dikenal"
  },
  aspek: { en: "aspect; side", id: "sudut pandang; segi" },
  asyik: {
    en: "fun; absorbing; cool",
    id: "menyenangkan; tenggelam dalam suatu kegiatan"
  },
  atasi: {
    en: "to overcome; to handle (root of mengatasi)",
    id: "menyelesaikan masalah atau kesulitan"
  },
  atlet: { en: "athlete", id: "olahragawan" },
  audio: { en: "audio; sound", id: "bunyi yang dapat didengar" },
  babak: {
    en: "round; stage; act (of a play or match)",
    id: "bagian dalam pertandingan atau pertunjukan"
  },
  badai: { en: "storm", id: "angin kencang disertai hujan lebat" },
  badan: { en: "body; also an agency or organisation", id: "tubuh; lembaga" },
  badut: { en: "clown", id: "pelawak berpakaian dan berdandan lucu" },
  bagai: { en: "like; as; as if", id: "seperti; laksana" },
  bagus: { en: "good; nice; beautiful", id: "baik; indah" },
  bahan: { en: "material; ingredient", id: "benda untuk membuat sesuatu" },
  bahas: {
    en: "to discuss; to examine (root of membahas)",
    id: "membicarakan dan menelaah suatu hal"
  },
  bahwa: {
    en: "that (conjunction, as in 'he said that...')",
    id: "kata penghubung untuk menyatakan isi"
  },
  bajak: {
    en: "plough; also to hijack or pirate",
    id: "alat pembalik tanah; merampas atau menjiplak"
  },
  bakal: { en: "will; going to; prospective", id: "akan; calon" },
  bakar: {
    en: "burn; grill; roast",
    id: "membuat terbakar; memasak dengan api"
  },
  bakat: { en: "talent; aptitude", id: "kemampuan alami sejak lahir" },
  bakso: {
    en: "meatball (also the popular noodle-and-meatball dish)",
    id: "makanan bulat dari daging giling"
  },
  bakti: {
    en: "devotion; service; loyal duty",
    id: "tunduk dan hormat; pengabdian"
  },
  balai: {
    en: "hall; public building; centre",
    id: "gedung tempat pertemuan atau kegiatan umum"
  },
  balap: { en: "race; racing", id: "adu cepat" },
  balas: {
    en: "to reply; to respond; to take revenge",
    id: "menjawab; membalikkan perbuatan"
  },
  balik: { en: "to return; to turn over; back", id: "kembali; terbalik" },
  balok: {
    en: "beam; block; log",
    id: "kayu atau benda padat berbentuk persegi panjang"
  },
  balon: { en: "balloon", id: "kantong karet yang diisi udara" },
  bambu: { en: "bamboo", id: "tumbuhan berbatang berongga dan beruas" },
  banda: {
    en: "property; goods; wealth (archaic; also in 'Banda Aceh')",
    id: "harta benda"
  },
  bantu: { en: "to help; to assist", id: "menolong; memberi pertolongan" },
  bapak: {
    en: "father; also 'Mr.' as a polite title",
    id: "ayah; sebutan hormat untuk laki-laki dewasa"
  },
  barat: { en: "west", id: "arah tempat matahari terbenam" },
  baris: { en: "row; line; queue", id: "deretan memanjang" },
  basah: { en: "wet", id: "mengandung air; tidak kering" },
  basis: { en: "base; basis", id: "dasar atau pangkalan" },
  batal: { en: "cancelled; void", id: "tidak jadi dilaksanakan" },
  batas: {
    en: "limit; border; boundary",
    id: "garis pemisah; ukuran yang tidak boleh dilewati"
  },
  batik: {
    en: "batik (Indonesian wax-resist dyed cloth)",
    id: "kain bergambar yang dibuat dengan menutupkan lilin lalu mewarnai"
  },
  batin: {
    en: "inner self; the spiritual or emotional side",
    id: "sesuatu yang terdapat dalam hati"
  },
  batuk: {
    en: "cough",
    id: "mengeluarkan udara dari paru-paru secara tiba-tiba dan keras"
  },
  bawah: { en: "below; under; bottom", id: "letak yang lebih rendah" },
  bayar: { en: "to pay", id: "memberikan uang sebagai imbalan" },
  beban: { en: "burden; load", id: "sesuatu yang diangkut atau ditanggung" },
  bebas: { en: "free; unrestricted", id: "lepas dari ikatan atau larangan" },
  bebek: { en: "duck", id: "unggas air berparuh pipih" },
  bedah: {
    en: "surgery; to operate; to dissect",
    id: "pembedahan tubuh untuk pengobatan"
  },
  bedak: {
    en: "powder (face powder)",
    id: "serbuk halus untuk dioleskan ke kulit"
  },
  bekal: {
    en: "provisions; supplies for a trip",
    id: "makanan atau perlengkapan yang dibawa dalam perjalanan"
  },
  bekas: {
    en: "used; second-hand; trace or mark left behind",
    id: "sudah pernah dipakai; jejak"
  },
  belah: { en: "to split; side; half", id: "membagi menjadi dua; sisi" },
  belas: {
    en: "-teen (as in sebelas = eleven, dua belas = twelve)",
    id: "angka sepuluh lebih sampai sembilan belas"
  },
  belum: { en: "not yet", id: "tidak atau tidak sampai saat ini" },
  benar: {
    en: "correct; true; right",
    id: "sesuai dengan kenyataan; tidak salah"
  },
  benci: { en: "to hate", id: "sangat tidak suka" },
  benda: { en: "object; thing", id: "barang; sesuatu yang berwujud" },
  benih: { en: "seed; seedling", id: "biji untuk ditanam" },
  benua: { en: "continent", id: "daratan yang sangat luas" },
  beras: {
    en: "uncooked rice",
    id: "bulir padi yang sudah dikupas, belum dimasak"
  },
  berat: { en: "heavy; hard; weight", id: "besar bobotnya; sukar" },
  beres: { en: "sorted out; done; tidy", id: "selesai dengan baik; rapi" },
  besar: { en: "big; large; great", id: "ukurannya luas atau banyak" },
  besok: { en: "tomorrow", id: "hari setelah hari ini" },
  betah: {
    en: "to feel at home; to be happy staying somewhere",
    id: "merasa nyaman dan tahan berada di suatu tempat"
  },
  beton: {
    en: "concrete (building material)",
    id: "campuran semen, pasir, dan kerikil yang mengeras"
  },
  betul: { en: "correct; right; truly", id: "benar; tidak salah" },
  biasa: { en: "usual; ordinary; used to", id: "lazim; sering dilakukan" },
  biaya: {
    en: "cost; expense",
    id: "uang yang dikeluarkan untuk suatu keperluan"
  },
  bibir: { en: "lip; edge", id: "bagian tepi mulut" },
  bibit: {
    en: "seedling; sapling; (breeding) stock",
    id: "tanaman muda untuk ditanam"
  },
  bidan: { en: "midwife", id: "perempuan yang membantu persalinan" },
  bijak: {
    en: "wise; sensible",
    id: "pandai dan berhati-hati dalam bertindak"
  },
  bikin: { en: "to make; to create (informal)", id: "membuat" },
  bilik: { en: "room; small chamber; cubicle", id: "ruang kecil atau kamar" },
  bocah: { en: "kid; child (informal)", id: "anak kecil" },
  bocor: { en: "to leak; leaked", id: "tembus sehingga isinya keluar" },
  bodoh: {
    en: "stupid; foolish (can be rude)",
    id: "tidak pandai; kurang akal"
  },
  bolak: {
    en: "back and forth (as in 'bolak-balik')",
    id: "bolak-balik: pulang pergi atau berulang-ulang"
  },
  boleh: { en: "may; allowed; can", id: "diizinkan; mungkin" },
  bonus: { en: "bonus", id: "tambahan di luar yang seharusnya diterima" },
  bosan: { en: "bored; fed up", id: "jemu; tidak tertarik lagi" },
  botak: { en: "bald", id: "tidak berambut di kepala" },
  botol: { en: "bottle", id: "wadah berleher sempit untuk cairan" },
  buang: {
    en: "to throw away; to discard",
    id: "melemparkan atau menyingkirkan"
  },
  buaya: {
    en: "crocodile; (slang) a womanizer",
    id: "reptil besar pemakan daging; lelaki hidung belang"
  },
  bubar: {
    en: "to disperse; to break up; to disband",
    id: "berpencar atau selesai berkumpul"
  },
  bubuk: {
    en: "powder; ground (as in coffee grounds); also a weevil",
    id: "serbuk halus; kutu yang memakan kayu atau beras"
  },
  bubur: {
    en: "porridge (rice porridge)",
    id: "makanan lembek dari beras yang dimasak lama"
  },
  budak: { en: "slave; (Malay) child", id: "hamba sahaya; anak kecil" },
  bukan: {
    en: "not (used to negate nouns); is not",
    id: "kata untuk menyangkal benda atau keterangan"
  },
  bukit: { en: "hill", id: "tanah tinggi yang lebih kecil dari gunung" },
  bukti: { en: "proof; evidence", id: "sesuatu yang menyatakan kebenaran" },
  bulan: { en: "moon; month", id: "satelit bumi; sepertiga belas tahun" },
  bulat: { en: "round; whole; unanimous", id: "berbentuk lingkaran; utuh" },
  bumbu: {
    en: "spice; seasoning",
    id: "rempah untuk memberi rasa pada masakan"
  },
  bunda: { en: "mother (warm, formal)", id: "sebutan untuk ibu" },
  bunga: {
    en: "flower; also interest (on money)",
    id: "bagian tumbuhan yang mekar; uang tambahan atas pinjaman"
  },
  buntu: {
    en: "blocked; dead end; stuck",
    id: "tersumbat; tidak ada jalan keluar"
  },
  bunuh: { en: "to kill", id: "menghilangkan nyawa" },
  bunyi: { en: "sound; to sound", id: "suara; sesuatu yang terdengar" },
  bursa: {
    en: "exchange; market (as in stock exchange)",
    id: "pasar tempat jual beli efek atau barang"
  },
  buruh: { en: "labourer; worker", id: "orang yang bekerja untuk upah" },
  buruk: { en: "bad; poor; ugly", id: "tidak baik; jelek" },
  busuk: { en: "rotten; foul-smelling", id: "membusuk; berbau tidak sedap" },
  busur: {
    en: "bow (for archery); arc",
    id: "alat pelontar anak panah; garis melengkung"
  },
  butir: {
    en: "grain; piece (counting small round things)",
    id: "satuan untuk benda kecil dan bulat"
  },
  butuh: { en: "to need", id: "memerlukan" },
  cabai: { en: "chilli", id: "buah pedas untuk bumbu" },
  cacat: {
    en: "defect; flaw; (impolite as a word for disability)",
    id: "kekurangan atau kerusakan pada sesuatu"
  },
  cakap: {
    en: "capable; skilful; (Malay) to talk",
    id: "mampu; pandai; berbicara"
  },
  calon: {
    en: "candidate; prospective",
    id: "orang yang akan menjadi sesuatu"
  },
  camat: {
    en: "head of a subdistrict (kecamatan)",
    id: "pejabat pemerintah yang memimpin kecamatan"
  },
  candi: {
    en: "temple (ancient Hindu or Buddhist)",
    id: "bangunan peninggalan kuno untuk ibadah"
  },
  capai: {
    en: "to reach; to achieve (root of mencapai)",
    id: "sampai kepada; berhasil memperoleh"
  },
  capek: { en: "tired (informal)", id: "lelah" },
  catur: { en: "chess", id: "permainan papan dengan 32 buah di atas 64 kotak" },
  celah: { en: "gap; crack; opening", id: "ruang sempit di antara dua benda" },
  cemas: { en: "anxious; worried", id: "gelisah dan takut" },
  cepat: { en: "fast; quick", id: "tidak lambat; segera" },
  cerah: {
    en: "bright; clear (of weather or colours)",
    id: "terang; tidak berawan"
  },
  ceria: { en: "cheerful; bright and happy", id: "gembira dan bersemangat" },
  cetak: {
    en: "to print; mould",
    id: "menghasilkan tulisan atau gambar di atas kertas"
  },
  cewek: {
    en: "girl; young woman (informal)",
    id: "perempuan muda (bahasa percakapan)"
  },
  cinta: { en: "love", id: "rasa sangat sayang atau suka" },
  cipta: {
    en: "creation; to create (as in ciptaan, mencipta)",
    id: "membuat sesuatu yang baru"
  },
  citra: {
    en: "image; reputation; picture",
    id: "kesan atau gambaran tentang seseorang atau sesuatu"
  },
  cocok: { en: "suitable; matching; a good fit", id: "sesuai; pas" },
  cowok: {
    en: "guy; young man (informal)",
    id: "laki-laki muda (bahasa percakapan)"
  },
  cuaca: { en: "weather", id: "keadaan udara pada waktu dan tempat tertentu" },
  cukup: { en: "enough; sufficient; fairly", id: "sudah memadai; lumayan" },
  dalam: { en: "in; inside; deep", id: "di sebelah dalam; jauh ke bawah" },
  damai: {
    en: "peace; peaceful",
    id: "tidak ada perang atau kerusuhan; tenteram"
  },
  danau: { en: "lake", id: "genangan air luas yang dikelilingi daratan" },
  dapat: { en: "can; able to; to get", id: "mampu; memperoleh" },
  dapur: { en: "kitchen", id: "ruang untuk memasak" },
  darah: { en: "blood", id: "cairan merah dalam tubuh" },
  darat: { en: "land (as opposed to sea)", id: "bagian bumi yang bukan laut" },
  dasar: {
    en: "base; foundation; basic; (as an insult) 'you...!'",
    id: "bagian paling bawah; fondasi"
  },
  datar: { en: "flat; level", id: "rata; tidak bergelombang" },
  debat: { en: "debate", id: "pertukaran pendapat tentang suatu masalah" },
  debut: { en: "debut", id: "penampilan atau kemunculan pertama" },
  dekat: { en: "near; close", id: "tidak jauh; akrab" },
  delta: {
    en: "delta (river mouth); Greek letter delta",
    id: "dataran di muara sungai; huruf Yunani"
  },
  demam: { en: "fever", id: "suhu badan lebih tinggi dari biasanya" },
  denda: { en: "fine; penalty", id: "hukuman berupa kewajiban membayar uang" },
  depan: {
    en: "front; ahead; next (as in 'tahun depan')",
    id: "bagian muka; yang akan datang"
  },
  deras: {
    en: "fast-flowing; heavy (of rain or current)",
    id: "cepat dan kuat alirannya"
  },
  detak: { en: "beat; pulse; tick", id: "bunyi atau denyut yang berulang" },
  detik: {
    en: "second (unit of time)",
    id: "satuan waktu, seperenam puluh menit"
  },
  dewan: {
    en: "council; board",
    id: "badan atau kumpulan orang untuk mengurus atau memutuskan sesuatu"
  },
  didik: {
    en: "to educate; education (root of mendidik, pendidikan)",
    id: "memelihara dan memberi pelajaran"
  },
  diisi: {
    en: "filled; occupied (passive of isi)",
    id: "dimasuki atau dipenuhi sesuatu"
  },
  dinas: {
    en: "government office; official duty",
    id: "kantor pemerintah; tugas resmi"
  },
  diuji: {
    en: "tested; examined (passive of uji)",
    id: "dicoba atau diperiksa mutunya"
  },
  dolar: {
    en: "dollar",
    id: "mata uang beberapa negara, misalnya Amerika Serikat"
  },
  domba: {
    en: "sheep",
    id: "hewan berbulu tebal yang dipelihara untuk daging dan wol"
  },
  donor: { en: "donor", id: "orang yang menyumbangkan darah atau organ" },
  dosen: { en: "university lecturer", id: "pengajar di perguruan tinggi" },
  dosis: { en: "dose", id: "takaran obat yang diminum sekali" },
  drama: {
    en: "drama; play; (informal) overreaction or fuss",
    id: "sandiwara; kejadian yang menegangkan"
  },
  duduk: { en: "to sit", id: "meletakkan pantat di tempat dengan badan tegak" },
  dukun: {
    en: "traditional healer; shaman",
    id: "orang yang mengobati atau membuat mantra secara tradisional"
  },
  dunia: { en: "world", id: "bumi beserta segala isinya" },
  dusun: { en: "hamlet; small village", id: "kampung kecil di pedesaan" },
  edisi: { en: "edition; issue", id: "terbitan atau versi tertentu" },
  egois: { en: "selfish; egoistic", id: "mementingkan diri sendiri" },
  eksis: {
    en: "to exist; (slang) to be visible or active, often on social media",
    id: "ada; tampil agar diperhatikan orang"
  },
  elang: { en: "eagle; hawk", id: "burung pemangsa bersayap lebar" },
  elite: { en: "elite", id: "kelompok terpilih atau berkedudukan tinggi" },
  email: { en: "email", id: "surat elektronik" },
  emang: {
    en: "indeed; really (informal of 'memang')",
    id: "memang (bahasa percakapan)"
  },
  emosi: { en: "emotion; (colloquial) angry", id: "perasaan yang kuat; marah" },
  empat: { en: "four", id: "bilangan setelah tiga" },
  entah: {
    en: "who knows; I don't know; whether",
    id: "tidak tahu; sama sekali tidak diketahui"
  },
  etika: {
    en: "ethics; moral principles",
    id: "ilmu tentang baik dan buruk; aturan perilaku"
  },
  etnis: { en: "ethnic", id: "bersangkutan dengan kelompok bangsa atau suku" },
  fajar: { en: "dawn", id: "cahaya pertama menjelang matahari terbit" },
  fakta: { en: "fact", id: "hal yang benar-benar terjadi atau ada" },
  fatal: {
    en: "fatal; deadly; disastrous",
    id: "mengakibatkan kematian atau bencana besar"
  },
  figur: { en: "figure; a prominent person", id: "tokoh; sosok" },
  fikir: {
    en: "to think; thought (variant spelling of 'pikir')",
    id: "ragam ejaan lain dari pikir"
  },
  fiksi: { en: "fiction", id: "cerita rekaan" },
  final: { en: "final", id: "tahap terakhir dalam pertandingan" },
  fisik: {
    en: "physical; physique",
    id: "berhubungan dengan tubuh atau benda nyata"
  },
  fitur: { en: "feature", id: "ciri atau kemampuan khusus pada sesuatu" },
  fokus: { en: "focus", id: "pusat perhatian" },
  forum: { en: "forum", id: "tempat atau wadah untuk berdiskusi" },
  gadis: { en: "girl; young woman", id: "perempuan muda yang belum menikah" },
  gagah: {
    en: "dashing; strong and handsome; brave",
    id: "tegap, kuat, dan tampan"
  },
  gagal: { en: "to fail; failed", id: "tidak berhasil" },
  gajah: {
    en: "elephant",
    id: "hewan darat terbesar, berbelalai dan bergading"
  },
  galau: {
    en: "(slang) restless; emotionally unsettled; feeling troubled",
    id: "kacau pikiran; gelisah dan bimbang"
  },
  ganas: { en: "fierce; ferocious; malignant", id: "buas; liar; berbahaya" },
  ganda: {
    en: "double; doubles (as in badminton)",
    id: "dua kali lipat; berpasangan"
  },
  ganti: {
    en: "to replace; to change; instead",
    id: "menukar dengan yang lain; pengganti"
  },
  garam: { en: "salt", id: "bumbu dapur berasa asin" },
  garis: { en: "line; stripe", id: "goresan panjang yang tipis" },
  gatal: { en: "itchy", id: "terasa ingin digaruk" },
  gelap: { en: "dark", id: "tidak ada cahaya" },
  gelar: {
    en: "title; academic degree",
    id: "sebutan kehormatan atau tanda pendidikan di depan atau belakang nama"
  },
  gelas: { en: "drinking glass; cup", id: "wadah untuk minum" },
  gemar: { en: "fond of; keen on", id: "suka sekali pada sesuatu" },
  gempa: { en: "earthquake", id: "getaran pada permukaan bumi" },
  gemuk: { en: "fat; plump", id: "berlemak; tidak kurus" },
  genap: {
    en: "even (number); complete; exactly (as in 'genap 17 tahun')",
    id: "habis dibagi dua; lengkap"
  },
  genre: { en: "genre", id: "jenis atau aliran dalam karya seni" },
  gerai: { en: "outlet; stall; small shop", id: "kios atau toko kecil" },
  gerak: { en: "movement; motion", id: "perpindahan posisi" },
  geser: {
    en: "to shift; to move slightly aside",
    id: "berpindah sedikit dari tempat semula"
  },
  gitar: { en: "guitar", id: "alat musik berdawai yang dipetik" },
  gosip: {
    en: "gossip",
    id: "obrolan tentang orang lain yang belum tentu benar"
  },
  gugup: { en: "nervous", id: "gelisah dan tidak tenang" },
  gugur: {
    en: "to fall (leaves); to die in battle; to be eliminated",
    id: "jatuh berguguran; meninggal di medan perang; tidak lolos"
  },
  gurun: { en: "desert", id: "daerah luas yang sangat kering" },
  habis: { en: "finished; used up; run out", id: "tidak ada lagi; selesai" },
  hadir: { en: "present; to attend", id: "ada di suatu tempat atau acara" },
  hajar: {
    en: "to thrash; to hit hard (colloquial)",
    id: "memukul dengan keras"
  },
  hakim: { en: "judge", id: "orang yang memutuskan perkara di pengadilan" },
  halal: {
    en: "permissible under Islamic law (especially of food)",
    id: "diperbolehkan menurut hukum Islam"
  },
  halus: { en: "smooth; fine; refined; soft", id: "tidak kasar; lembut" },
  hamba: {
    en: "servant; slave; also a humble 'I' (archaic)",
    id: "budak; abdi; kata ganti diri yang merendah"
  },
  hamil: { en: "pregnant", id: "mengandung janin di dalam rahim" },
  hantu: { en: "ghost", id: "makhluk halus yang ditakuti" },
  hapus: { en: "to erase; to delete", id: "menghilangkan tulisan atau data" },
  haram: {
    en: "forbidden under Islamic law",
    id: "dilarang menurut hukum Islam"
  },
  harap: {
    en: "to hope; to expect; please (polite request)",
    id: "berharap; mohon"
  },
  harga: { en: "price; value", id: "nilai suatu barang dalam uang" },
  harta: {
    en: "wealth; property; possessions",
    id: "barang atau uang yang dimiliki"
  },
  harum: { en: "fragrant; sweet-smelling", id: "berbau wangi" },
  harus: { en: "must; have to", id: "wajib; mesti" },
  hasil: {
    en: "result; yield; output",
    id: "akibat atau perolehan dari suatu usaha"
  },
  hebat: { en: "great; amazing; powerful", id: "luar biasa; kuat" },
  heboh: {
    en: "uproar; sensational; commotion",
    id: "gempar; ramai dibicarakan"
  },
  hemat: {
    en: "thrifty; economical; to save",
    id: "cermat dalam memakai uang atau barang"
  },
  henti: {
    en: "stop (root of berhenti, menghentikan)",
    id: "tidak bergerak atau berlanjut lagi"
  },
  heran: { en: "surprised; puzzled; wondering", id: "merasa ganjil atau aneh" },
  hewan: {
    en: "animal",
    id: "makhluk hidup yang dapat bergerak dan bukan tumbuhan"
  },
  hidup: { en: "alive; to live; life", id: "masih bernyawa; kehidupan" },
  hijab: {
    en: "headscarf worn by Muslim women",
    id: "kerudung penutup kepala perempuan Muslim"
  },
  hijau: { en: "green", id: "warna seperti daun" },
  hitam: { en: "black", id: "warna paling gelap" },
  honor: {
    en: "honorarium; fee for services",
    id: "bayaran atas pekerjaan tertentu"
  },
  horor: { en: "horror", id: "sesuatu yang menakutkan atau mengerikan" },
  hotel: { en: "hotel", id: "tempat menginap berbayar" },
  hujan: { en: "rain", id: "air yang jatuh dari awan" },
  hukum: { en: "law; punishment", id: "peraturan yang mengikat; sanksi" },
  humor: { en: "humour", id: "sesuatu yang lucu" },
  huruf: {
    en: "letter (of the alphabet)",
    id: "tanda tulisan untuk melambangkan bunyi"
  },
  hutan: { en: "forest", id: "tanah luas yang ditumbuhi banyak pohon" },
  ialah: { en: "is; namely (formal linking word)", id: "adalah; yaitu" },
  ideal: { en: "ideal", id: "sempurna; sesuai yang dicita-citakan" },
  idola: { en: "idol; someone admired", id: "orang yang sangat dikagumi" },
  iklan: {
    en: "advertisement",
    id: "pesan untuk mempromosikan barang atau jasa"
  },
  iklim: {
    en: "climate",
    id: "keadaan cuaca di suatu daerah dalam jangka panjang"
  },
  ikuti: {
    en: "to follow; to join (root of mengikuti)",
    id: "berjalan di belakang; turut serta"
  },
  impor: { en: "import", id: "memasukkan barang dari luar negeri" },
  indah: { en: "beautiful; lovely", id: "elok; bagus dipandang" },
  induk: {
    en: "mother (of animals); main; parent (as in 'induk perusahaan' = parent company)",
    id: "ibu hewan; pokok atau utama"
  },
  ingat: { en: "to remember; to be mindful", id: "teringat; tidak lupa" },
  ingin: { en: "to want; to wish", id: "berharap atau berkeinginan" },
  insan: { en: "human being", id: "manusia" },
  intan: { en: "diamond", id: "batu mulia yang sangat keras dan berkilau" },
  irama: { en: "rhythm; tempo", id: "pola gerak atau bunyi yang teratur" },
  iseng: {
    en: "just for fun; idly; out of boredom",
    id: "dilakukan sekadar mengisi waktu"
  },
  istri: { en: "wife", id: "perempuan yang menjadi pasangan suami" },
  jahat: {
    en: "evil; wicked; mean",
    id: "buruk kelakuannya; suka berbuat salah"
  },
  jaket: { en: "jacket", id: "baju luar penahan dingin" },
  jaksa: {
    en: "public prosecutor",
    id: "pejabat yang menuntut perkara di pengadilan"
  },
  jalan: {
    en: "road; path; to walk; to go",
    id: "tempat orang lewat; bergerak maju"
  },
  jalur: { en: "lane; track; route", id: "lintasan atau garis yang dilalui" },
  jambu: {
    en: "guava (and related fruit)",
    id: "buah berdaging manis dengan biji kecil"
  },
  jamin: {
    en: "to guarantee (root of menjamin)",
    id: "menyatakan akan menanggung sesuatu"
  },
  jamur: { en: "mushroom; fungus; mould", id: "tumbuhan tanpa klorofil" },
  janda: {
    en: "widow or divorced woman",
    id: "perempuan yang bercerai atau ditinggal mati suaminya"
  },
  janji: {
    en: "promise; appointment",
    id: "ucapan bahwa akan berbuat sesuatu"
  },
  jarak: { en: "distance; gap", id: "ruang antara dua tempat atau waktu" },
  jarum: {
    en: "needle; (clock) hand",
    id: "alat kecil runcing untuk menjahit atau menyuntik"
  },
  jasad: {
    en: "body; corpse",
    id: "tubuh manusia, terutama yang sudah meninggal"
  },
  jatah: { en: "allotment; ration; quota", id: "bagian yang sudah ditentukan" },
  jatuh: { en: "to fall; to drop", id: "turun ke bawah dengan cepat" },
  jawab: { en: "to answer; answer", id: "menanggapi pertanyaan" },
  jejak: {
    en: "footprint; trace; track",
    id: "bekas telapak kaki atau tanda yang ditinggalkan"
  },
  jelas: { en: "clear; obvious", id: "terang; mudah dipahami" },
  jelek: { en: "ugly; bad; poor in quality", id: "buruk; tidak bagus" },
  jenis: { en: "type; kind; sort", id: "golongan; macam" },
  jenuh: {
    en: "fed up; saturated; unable to take more",
    id: "bosan; sudah penuh"
  },
  jeruk: {
    en: "orange; citrus fruit",
    id: "buah bulat berair dan berasa asam manis"
  },
  jodoh: {
    en: "soulmate; destined partner; a good match",
    id: "pasangan hidup yang ditakdirkan"
  },
  juara: { en: "champion; winner", id: "pemenang dalam perlombaan" },
  jubah: { en: "robe; long loose gown", id: "pakaian longgar dan panjang" },
  judul: { en: "title", id: "nama untuk buku, film, atau karangan" },
  jujur: { en: "honest", id: "lurus hati; tidak berbohong" },
  jumpa: { en: "to meet", id: "bertemu" },
  jurus: {
    en: "technique; move (especially martial arts)",
    id: "gerakan atau cara menyerang dan bertahan"
  },
  kabar: {
    en: "news; word; how someone is doing (as in 'apa kabar?')",
    id: "berita; keadaan seseorang"
  },
  kabel: { en: "cable", id: "kawat berlapis penghantar listrik atau sinyal" },
  kabin: { en: "cabin", id: "ruang di kapal atau pesawat" },
  kabur: {
    en: "blurry; vague; also to run away (colloquial)",
    id: "tidak jelas; melarikan diri"
  },
  kabut: { en: "fog; mist", id: "awan tipis dekat permukaan tanah" },
  kacau: { en: "chaotic; messy; confused", id: "tidak teratur; berantakan" },
  kadar: {
    en: "level; content; degree",
    id: "ukuran kandungan atau tingkat sesuatu"
  },
  kader: {
    en: "cadre; trained member of an organisation",
    id: "anggota inti yang dilatih dalam organisasi"
  },
  kaget: { en: "startled; surprised", id: "terkejut" },
  kagum: {
    en: "amazed; filled with admiration",
    id: "heran dan terpesona karena sesuatu yang hebat"
  },
  kakak: { en: "older sibling", id: "saudara yang lebih tua" },
  kakek: { en: "grandfather", id: "ayah dari ayah atau ibu" },
  kalah: { en: "to lose; defeated", id: "tidak menang" },
  kalau: { en: "if; when (informal)", id: "jika; apabila" },
  kamar: { en: "room; bedroom", id: "ruang di dalam rumah atau gedung" },
  kamus: { en: "dictionary", id: "buku berisi kata beserta artinya" },
  kanak: { en: "child (as in 'kanak-kanak')", id: "anak kecil" },
  kanan: { en: "right (direction)", id: "sisi yang berlawanan dengan kiri" },
  kapal: { en: "ship; boat", id: "kendaraan besar untuk berlayar" },
  kapan: { en: "when (question)", id: "pada waktu yang mana" },
  kapas: { en: "cotton", id: "serat halus putih dari tumbuhan" },
  kapel: { en: "chapel", id: "gereja kecil" },
  karet: { en: "rubber; elastic band", id: "getah yang lentur; tali elastis" },
  kargo: { en: "cargo", id: "muatan kapal, pesawat, atau kendaraan" },
  karir: {
    en: "career (variant of 'karier')",
    id: "perkembangan dan kemajuan dalam pekerjaan"
  },
  kartu: { en: "card", id: "kertas tebal berukuran kecil" },
  karya: {
    en: "work; creation (e.g. of art)",
    id: "hasil ciptaan atau pekerjaan"
  },
  kasar: { en: "rough; rude; coarse", id: "tidak halus; tidak sopan" },
  kaset: { en: "cassette", id: "pita rekaman dalam kotak kecil" },
  kasih: {
    en: "love; affection; also 'to give' (colloquial)",
    id: "rasa sayang; memberi"
  },
  kasur: { en: "mattress", id: "alas tidur yang empuk" },
  kasus: { en: "case", id: "perkara atau kejadian yang perlu ditangani" },
  katak: { en: "frog", id: "hewan melompat yang hidup di air dan darat" },
  kawah: { en: "crater", id: "lubang besar di puncak gunung berapi" },
  kawan: { en: "friend; companion", id: "teman" },
  kawat: { en: "wire", id: "benda logam yang panjang dan tipis" },
  kawin: {
    en: "to marry; (animals) to mate",
    id: "menikah; melakukan perkawinan"
  },
  kayak: { en: "like; such as (informal)", id: "seperti" },
  kebun: { en: "garden; plantation", id: "tanah yang ditanami tumbuhan" },
  kecap: { en: "soy sauce", id: "saus hitam dari kedelai" },
  kecil: { en: "small; little", id: "tidak besar" },
  kedai: {
    en: "small shop; stall; café (as in 'kedai kopi')",
    id: "toko kecil atau tempat makan sederhana"
  },
  kedua: { en: "second; both", id: "urutan nomor dua; dua-duanya" },
  kejam: { en: "cruel", id: "tidak punya belas kasihan" },
  kejar: { en: "to chase", id: "berlari mengikuti untuk menangkap" },
  kekal: { en: "eternal; permanent", id: "tetap; tidak berubah" },
  kelak: { en: "later; in the future", id: "di kemudian hari" },
  kelas: { en: "class; classroom; level", id: "ruang belajar; tingkatan" },
  kenal: {
    en: "to know (someone); to be acquainted with",
    id: "mengetahui seseorang atau sesuatu"
  },
  kerap: { en: "often; frequently", id: "sering" },
  keras: { en: "hard; loud; strict", id: "padat; nyaring; tegas" },
  keren: { en: "cool; stylish", id: "gaya dan menarik" },
  kerja: { en: "work; to work", id: "melakukan sesuatu untuk mencari nafkah" },
  kesal: { en: "annoyed; irritated", id: "marah dan jengkel" },
  kesan: { en: "impression; trace", id: "pengaruh yang membekas di hati" },
  ketat: { en: "tight; strict", id: "rapat; sangat tegas aturannya" },
  ketik: {
    en: "to type; to tap (on a keyboard)",
    id: "menulis dengan menekan tombol"
  },
  ketua: { en: "chairperson; head; leader", id: "pemimpin suatu kelompok" },
  kilat: {
    en: "lightning; fast (as in 'kilat')",
    id: "cahaya petir; sangat cepat"
  },
  kimia: { en: "chemistry", id: "ilmu tentang susunan dan sifat zat" },
  kipas: { en: "fan", id: "alat untuk menghasilkan angin" },
  kiper: { en: "goalkeeper", id: "penjaga gawang" },
  kirim: { en: "to send", id: "menyampaikan barang atau pesan" },
  kisah: { en: "story; account", id: "cerita tentang kejadian" },
  kitab: {
    en: "book (often a scripture or classic text)",
    id: "buku, terutama yang berisi ajaran"
  },
  klaim: { en: "claim", id: "tuntutan atas suatu hak" },
  klien: { en: "client", id: "orang yang memakai jasa" },
  kokoh: { en: "sturdy; strong; firm", id: "kuat dan tidak mudah roboh" },
  kolam: { en: "pond; pool", id: "tempat berisi air untuk ikan atau berenang" },
  kolom: { en: "column", id: "deretan vertikal pada tabel atau surat kabar" },
  komik: { en: "comic", id: "cerita bergambar" },
  konon: {
    en: "it is said; reportedly (used in tales)",
    id: "katanya; menurut cerita"
  },
  koper: { en: "suitcase", id: "tas besar untuk bepergian" },
  koran: { en: "newspaper", id: "surat kabar" },
  kotak: { en: "box; square", id: "wadah persegi; bentuk bersudut empat" },
  kotor: { en: "dirty", id: "tidak bersih" },
  kuasa: { en: "power; authority; able to", id: "kemampuan; wewenang" },
  kubah: { en: "dome", id: "atap berbentuk setengah bola" },
  kubur: { en: "grave; to bury", id: "tempat menguburkan jenazah" },
  kulit: { en: "skin; leather; peel", id: "lapisan luar tubuh atau buah" },
  kumis: { en: "moustache", id: "rambut di atas bibir" },
  kunci: {
    en: "key; lock (to lock)",
    id: "alat untuk membuka atau menutup gembok"
  },
  kuota: {
    en: "quota; data allowance",
    id: "jatah atau batas jumlah tertentu"
  },
  kursi: { en: "chair; seat", id: "tempat duduk" },
  kurun: {
    en: "period of time (as in 'kurun waktu')",
    id: "jangka waktu tertentu"
  },
  kurus: { en: "thin; skinny", id: "tidak gemuk" },
  kutub: {
    en: "pole (north or south)",
    id: "ujung bumi; titik paling utara atau selatan"
  },
  label: { en: "label", id: "secarik kertas penanda pada barang" },
  lahan: {
    en: "land; plot (for farming or building)",
    id: "tanah yang digunakan untuk keperluan tertentu"
  },
  lahir: { en: "to be born; birth", id: "keluar dari rahim ibu" },
  lalat: {
    en: "fly (insect)",
    id: "serangga kecil bersayap yang sering hinggap di makanan"
  },
  lalui: {
    en: "to pass through (root of melalui)",
    id: "melewati suatu tempat"
  },
  lampu: { en: "lamp; light", id: "alat penerang" },
  lapar: { en: "hungry", id: "ingin makan" },
  lapis: { en: "layer", id: "tingkat atau lembar yang bertumpuk" },
  lapor: { en: "to report", id: "memberi tahu secara resmi" },
  laris: { en: "selling well; in demand", id: "banyak dibeli orang" },
  larut: {
    en: "dissolved; late (as in 'larut malam'); absorbed",
    id: "melebur dalam cairan; sangat malam"
  },
  laser: { en: "laser", id: "sinar yang sangat terfokus" },
  latar: {
    en: "background; setting",
    id: "bagian belakang suatu gambar atau cerita"
  },
  latin: {
    en: "Latin; the Latin alphabet",
    id: "bahasa atau huruf yang berasal dari Romawi"
  },
  lawan: {
    en: "opponent; to oppose; against",
    id: "musuh dalam pertandingan; menentang"
  },
  layak: { en: "worthy; fit; proper", id: "pantas; patut" },
  layar: {
    en: "screen; sail",
    id: "bidang tampilan; kain penangkap angin di perahu"
  },
  lazim: { en: "common; customary; usual", id: "biasa; umum" },
  lebah: { en: "bee", id: "serangga penghasil madu" },
  lebar: { en: "wide; width", id: "ukuran dari sisi ke sisi" },
  lebat: {
    en: "dense; heavy (as in rain or forest)",
    id: "rapat; sangat banyak"
  },
  lebih: { en: "more; more than; excess", id: "melebihi; bertambah banyak" },
  legal: { en: "legal", id: "sah menurut hukum" },
  leher: { en: "neck", id: "bagian tubuh antara kepala dan badan" },
  lekas: { en: "quickly; soon", id: "cepat; segera" },
  lelah: { en: "tired; weary", id: "capai; letih" },
  lemah: { en: "weak", id: "tidak kuat" },
  lemak: { en: "fat", id: "zat berminyak dalam tubuh atau makanan" },
  lemon: { en: "lemon", id: "buah asam berwarna kuning" },
  lensa: { en: "lens", id: "kaca pada kamera atau kacamata" },
  lepas: {
    en: "loose; free; to let go; detached",
    id: "tidak terikat; terlepas"
  },
  letak: { en: "location; position", id: "tempat sesuatu berada" },
  level: { en: "level", id: "tingkat atau tahap" },
  lewat: { en: "to pass; via; past; through", id: "melalui; sudah melampaui" },
  lezat: { en: "delicious", id: "sangat enak rasanya" },
  liang: { en: "hole; burrow; tunnel", id: "lubang di tanah" },
  libur: {
    en: "holiday; day off",
    id: "hari tidak bekerja atau tidak bersekolah"
  },
  lidah: { en: "tongue", id: "alat pengecap di dalam mulut" },
  lihat: { en: "to see; to look", id: "memandang dengan mata" },
  lilin: {
    en: "candle; wax",
    id: "batang berumbai yang dinyalakan untuk menerangi; bahan dari malam"
  },
  limit: { en: "limit", id: "batas tertinggi atau terendah" },
  lipat: {
    en: "to fold; fold; times (as in 'dua kali lipat' = twice as much)",
    id: "melipat; kelipatan"
  },
  lirik: {
    en: "lyrics; to glance sideways",
    id: "kata-kata dalam lagu; melirik"
  },
  lisan: { en: "oral; spoken", id: "diucapkan dengan mulut" },
  liter: { en: "litre", id: "satuan ukuran volume cairan" },
  logam: {
    en: "metal",
    id: "zat padat yang keras dan menghantarkan panas atau listrik"
  },
  logis: { en: "logical; reasonable", id: "masuk akal" },
  lokal: { en: "local", id: "setempat; berasal dari daerah itu" },
  lolos: {
    en: "to get through; to pass (a selection); to slip away",
    id: "berhasil melewati seleksi; terlepas"
  },
  lomba: { en: "contest; competition", id: "adu kecakapan atau kecepatan" },
  luang: {
    en: "spare; free (as in 'waktu luang' = free time); spacious",
    id: "tidak terpakai; lapang"
  },
  lukis: {
    en: "to paint; to draw (root of melukis, lukisan)",
    id: "membuat gambar dengan cat atau pensil"
  },
  lulus: {
    en: "to pass (an exam); to graduate",
    id: "berhasil menyelesaikan ujian atau pendidikan"
  },
  lumba: {
    en: "race (as in 'berlumba'; also in 'lumba-lumba' = dolphin)",
    id: "adu cepat"
  },
  lunak: { en: "soft; gentle; tender", id: "tidak keras; lembut" },
  lurah: {
    en: "head of a village or urban ward (kelurahan)",
    id: "kepala kelurahan"
  },
  lurus: { en: "straight; honest", id: "tidak bengkok; jujur" },
  lutut: { en: "knee", id: "sendi di tengah kaki" },
  mabuk: {
    en: "drunk; (motion) sick; intoxicated",
    id: "pening karena minuman keras, perjalanan, atau hal lain"
  },
  macam: { en: "kind; sort; like", id: "jenis; seperti" },
  macan: { en: "tiger (colloquial); big cat", id: "harimau" },
  macet: {
    en: "jammed (as in traffic); stuck; not working",
    id: "terhenti karena tersumbat atau rusak"
  },
  mafia: { en: "mafia", id: "organisasi kejahatan yang terselubung" },
  mahal: { en: "expensive", id: "tinggi harganya" },
  mahir: { en: "skilled; proficient", id: "sangat terampil" },
  makam: { en: "grave; tomb", id: "tempat jenazah dikubur" },
  makan: { en: "to eat", id: "memasukkan makanan ke mulut dan menelannya" },
  makin: { en: "increasingly; the more", id: "bertambah; semakin" },
  makna: { en: "meaning", id: "arti atau maksud" },
  malah: {
    en: "instead; on the contrary; even (often expressing something unexpected)",
    id: "bahkan; justru sebaliknya"
  },
  malam: { en: "night; evening", id: "waktu setelah matahari terbenam" },
  malas: { en: "lazy; unwilling", id: "tidak mau bekerja; segan" },
  mampu: {
    en: "able; capable; financially comfortable",
    id: "sanggup; berkecukupan"
  },
  mandi: { en: "to bathe; to shower", id: "membersihkan badan dengan air" },
  manga: { en: "manga (Japanese comic)", id: "komik asal Jepang" },
  manis: {
    en: "sweet; pretty (of a face or smile)",
    id: "berasa seperti gula; menarik"
  },
  marah: {
    en: "angry; to scold",
    id: "sangat tidak senang; menegur dengan keras"
  },
  marga: {
    en: "clan; family name",
    id: "kelompok keluarga yang sedarah; nama keluarga"
  },
  masak: { en: "to cook; ripe", id: "menyiapkan makanan dengan api; matang" },
  masih: { en: "still; yet", id: "tetap dalam keadaan semula" },
  massa: { en: "crowd; mass", id: "kumpulan orang banyak; ukuran jumlah zat" },
  masuk: { en: "to enter; to go in", id: "pergi ke bagian dalam" },
  mawar: { en: "rose", id: "bunga berduri yang harum" },
  mayat: { en: "corpse; dead body", id: "tubuh orang yang sudah meninggal" },
  mayor: {
    en: "major (army rank)",
    id: "pangkat perwira menengah di angkatan darat"
  },
  medan: {
    en: "field; battlefield; arena (also the city of Medan)",
    id: "tanah lapang; tempat pertempuran"
  },
  media: { en: "media; medium", id: "alat atau sarana penyampaian" },
  medis: { en: "medical", id: "berhubungan dengan ilmu kedokteran" },
  mekar: { en: "to bloom; to blossom", id: "membuka kelopak; berkembang" },
  menit: { en: "minute", id: "satuan waktu, seperenam puluh jam" },
  merah: { en: "red", id: "warna seperti darah" },
  merek: { en: "brand", id: "tanda pengenal pada barang dagangan" },
  mesin: {
    en: "machine; engine",
    id: "alat penggerak yang bekerja dengan tenaga"
  },
  meski: { en: "although; even though", id: "walaupun" },
  mesti: { en: "must; have to; surely", id: "harus; pasti" },
  metal: {
    en: "metal (also the music genre)",
    id: "logam; aliran musik keras"
  },
  meter: { en: "metre", id: "satuan panjang" },
  mewah: { en: "luxurious; lavish", id: "sangat berlebihan dan mahal" },
  mikro: { en: "micro; very small", id: "sangat kecil" },
  milik: {
    en: "possession; ownership; belonging to",
    id: "barang yang dipunyai"
  },
  mimpi: { en: "dream", id: "pengalaman yang terjadi saat tidur" },
  minat: { en: "interest", id: "kecenderungan hati yang tinggi pada sesuatu" },
  minim: { en: "minimal; scarce; very little", id: "sangat sedikit" },
  minta: { en: "to ask for; to request", id: "berharap diberi sesuatu" },
  minum: { en: "to drink", id: "memasukkan cairan ke tubuh lewat mulut" },
  minus: { en: "minus; shortage; a weakness", id: "kurang; tanda pengurangan" },
  mirip: { en: "similar; alike; resembling", id: "hampir sama" },
  misal: {
    en: "example (as in 'misalnya' = for example)",
    id: "contoh; umpama"
  },
  mitos: {
    en: "myth",
    id: "cerita tradisional tentang dewa atau kepercayaan kuno"
  },
  mitra: { en: "partner; associate", id: "teman kerja sama" },
  mobil: { en: "car", id: "kendaraan beroda empat bermesin" },
  modal: {
    en: "capital; startup money; (slang) 'needs resources to...'",
    id: "uang pokok untuk usaha"
  },
  model: { en: "model", id: "contoh; peragawan atau peragawati" },
  modul: { en: "module", id: "bagian materi yang berdiri sendiri" },
  modus: {
    en: "method; manner (as in 'modus operandi')",
    id: "cara atau pola yang dipakai"
  },
  mohon: { en: "to request politely; please", id: "meminta dengan hormat" },
  momen: { en: "moment", id: "saat atau kesempatan tertentu" },
  moral: { en: "moral; morale", id: "ajaran tentang baik dan buruk; semangat" },
  motif: {
    en: "motive; pattern; motif",
    id: "alasan di balik tindakan; corak hiasan"
  },
  motor: {
    en: "motorbike; motor; engine",
    id: "sepeda motor; mesin penggerak"
  },
  muara: { en: "river mouth; estuary", id: "tempat sungai bertemu laut" },
  mudah: { en: "easy", id: "tidak sukar" },
  mudik: {
    en: "to travel back to one's hometown (especially before Eid)",
    id: "pulang ke kampung halaman"
  },
  mulai: { en: "to start; to begin", id: "memulai sesuatu" },
  mulia: { en: "noble; honourable", id: "terhormat; berbudi luhur" },
  multi: { en: "multi-; many", id: "banyak; lebih dari satu" },
  mulus: { en: "smooth; flawless", id: "halus dan tidak bercacat" },
  mulut: { en: "mouth", id: "rongga di wajah untuk makan dan berbicara" },
  murah: { en: "cheap; inexpensive", id: "rendah harganya" },
  murid: {
    en: "pupil; student (usually school-aged)",
    id: "orang yang sedang belajar"
  },
  murni: { en: "pure; genuine", id: "tidak bercampur; asli" },
  musik: { en: "music", id: "nada atau bunyi yang disusun menjadi lagu" },
  musim: { en: "season", id: "waktu tertentu dalam setahun" },
  musuh: { en: "enemy", id: "lawan; pihak yang bermusuhan" },
  nafsu: { en: "desire; appetite; lust", id: "dorongan keinginan yang kuat" },
  nakal: {
    en: "naughty; mischievous",
    id: "suka berbuat tidak baik atau usil"
  },
  namun: { en: "however; but; nevertheless", id: "tetapi; akan tetapi" },
  nanti: {
    en: "later; in a while",
    id: "sebentar lagi; pada waktu yang akan datang"
  },
  napas: { en: "breath", id: "udara yang dihirup dan dihembuskan" },
  nasib: {
    en: "fate; destiny; luck",
    id: "keadaan hidup yang sudah ditentukan"
  },
  nenek: { en: "grandmother", id: "ibu dari ayah atau ibu" },
  niaga: { en: "trade; commerce", id: "perdagangan" },
  nikah: {
    en: "marriage; to marry (formal, often Islamic)",
    id: "ikatan perkawinan yang sah"
  },
  nilai: { en: "value; grade; score", id: "harga; angka hasil ujian" },
  nomor: { en: "number", id: "angka untuk menandai urutan" },
  norma: {
    en: "norm; rule",
    id: "aturan atau kebiasaan yang diterima masyarakat"
  },
  novel: { en: "novel", id: "karangan prosa yang panjang" },
  nulis: {
    en: "to write (informal of 'menulis')",
    id: "membuat huruf atau kalimat"
  },
  nyala: {
    en: "flame; lit; switched on",
    id: "api yang menyala; hidup (untuk lampu atau mesin)"
  },
  nyali: { en: "courage; guts", id: "keberanian" },
  nyata: {
    en: "real; tangible; evident",
    id: "benar-benar ada; jelas terlihat"
  },
  nyawa: {
    en: "life; soul (as in a person's life)",
    id: "jiwa; hidup seseorang"
  },
  nyeri: {
    en: "pain; ache; soreness",
    id: "rasa sakit yang menusuk atau berdenyut"
  },
  objek: { en: "object; target", id: "benda atau sasaran" },
  oknum: {
    en: "individual (often used in news for a person who misuses their position)",
    id: "orang; pribadi tertentu, sering yang berbuat tidak baik"
  },
  ombak: { en: "wave", id: "gelombang di permukaan laut" },
  omong: {
    en: "to talk; to chat (as in 'omong kosong' = nonsense)",
    id: "berbicara"
  },
  opera: { en: "opera", id: "pertunjukan drama yang dinyanyikan" },
  opini: { en: "opinion", id: "pendapat" },
  orang: {
    en: "person; people",
    id: "manusia; satuan untuk menghitung manusia"
  },
  order: { en: "order (placed with a seller)", id: "pesanan" },
  organ: { en: "organ", id: "bagian tubuh yang punya fungsi tertentu" },
  pacar: { en: "boyfriend or girlfriend; sweetheart", id: "kekasih" },
  padam: {
    en: "extinguished; gone out; (of power) off",
    id: "mati (untuk api atau lampu)"
  },
  padat: { en: "dense; solid; crowded; packed", id: "rapat; penuh sesak" },
  pagar: { en: "fence", id: "batas atau sekat di sekeliling tanah atau rumah" },
  paham: {
    en: "to understand; understanding; an ideology",
    id: "mengerti; aliran pemikiran"
  },
  pahit: { en: "bitter", id: "rasa seperti kopi tanpa gula" },
  pajak: { en: "tax", id: "uang wajib dari rakyat untuk negara" },
  pakai: { en: "to use; to wear", id: "menggunakan; mengenakan" },
  pakar: { en: "expert", id: "orang yang ahli dalam bidang tertentu" },
  paket: {
    en: "package; parcel; bundle",
    id: "bungkusan; kumpulan barang atau layanan"
  },
  paksa: {
    en: "to force; forced",
    id: "memaksa; sesuatu yang dilakukan karena terpaksa"
  },
  palsu: { en: "fake; counterfeit", id: "tidak asli" },
  paman: { en: "uncle", id: "saudara laki-laki ayah atau ibu" },
  panah: {
    en: "arrow; bow and arrow",
    id: "senjata lontar berupa busur dan anak panah"
  },
  panas: { en: "hot; heat", id: "suhu tinggi" },
  panda: { en: "panda", id: "beruang hitam putih pemakan bambu" },
  panel: { en: "panel", id: "papan atau kelompok pembahas" },
  panen: { en: "to harvest; harvest", id: "memetik hasil tanaman" },
  panik: { en: "panic", id: "takut dan bingung secara tiba-tiba" },
  panti: {
    en: "home; institution (as in 'panti asuhan' = orphanage)",
    id: "rumah atau tempat untuk merawat orang"
  },
  papan: { en: "board; plank", id: "lembaran kayu tipis; alas tulis" },
  parah: {
    en: "severe; serious; bad (of injury or situation)",
    id: "sangat berat keadaannya"
  },
  paruh: { en: "beak; half", id: "mulut burung; separuh" },
  pasal: {
    en: "article; clause (of a law)",
    id: "bagian dari undang-undang atau perjanjian"
  },
  pasar: { en: "market", id: "tempat jual beli" },
  pasca: { en: "post-; after", id: "sesudah" },
  pasif: { en: "passive", id: "tidak bergerak atau tidak aktif" },
  pasir: { en: "sand", id: "butiran halus batu di pantai atau gurun" },
  pasta: { en: "paste; pasta", id: "bahan lembek; makanan dari tepung gandum" },
  pasti: { en: "certain; sure; definitely", id: "tentu; tidak diragukan" },
  patah: {
    en: "broken (of a bone or stick); to snap",
    id: "terputus menjadi dua"
  },
  patuh: { en: "obedient; compliant", id: "taat pada aturan atau perintah" },
  patut: { en: "proper; fitting; deserving", id: "pantas; layak" },
  payah: {
    en: "hopeless; weak; exhausted (informal)",
    id: "buruk; sangat sulit; lelah"
  },
  pecah: {
    en: "to break; to shatter; broken",
    id: "terbelah menjadi bagian-bagian kecil"
  },
  pedas: { en: "spicy; hot (of taste)", id: "berasa seperti cabai" },
  pekan: {
    en: "week; also a fair or festival (as in 'pekan raya')",
    id: "tujuh hari; pasar atau perayaan"
  },
  pelan: { en: "slow; quiet; soft", id: "tidak cepat; tidak keras" },
  penuh: { en: "full", id: "terisi sampai tidak ada ruang lagi" },
  perak: { en: "silver", id: "logam putih berkilau" },
  peran: { en: "role; part", id: "tugas atau bagian yang dimainkan" },
  pergi: { en: "to go; to leave", id: "berangkat meninggalkan tempat" },
  perlu: { en: "to need; necessary", id: "harus ada; dibutuhkan" },
  perut: { en: "stomach; belly", id: "bagian tubuh tempat lambung dan usus" },
  pesan: {
    en: "message; to order",
    id: "kabar yang disampaikan; memesan sesuatu"
  },
  pesat: { en: "rapid; fast-growing", id: "cepat berkembang" },
  pesta: { en: "party; celebration", id: "perayaan atau jamuan" },
  petir: { en: "thunder; lightning strike", id: "kilat dan bunyi guntur" },
  piala: { en: "cup; trophy", id: "hadiah berbentuk cawan untuk juara" },
  piano: { en: "piano", id: "alat musik dengan tuts" },
  pihak: { en: "side; party", id: "kelompok atau orang di suatu sisi" },
  pikir: {
    en: "to think; thought",
    id: "menggunakan akal untuk mempertimbangkan"
  },
  pilar: { en: "pillar", id: "tiang penyangga" },
  pilih: { en: "to choose; to select", id: "menentukan salah satu" },
  pilot: { en: "pilot", id: "orang yang menerbangkan pesawat" },
  pintu: { en: "door", id: "tempat keluar masuk ruangan" },
  pisau: { en: "knife", id: "alat tajam untuk memotong" },
  plaza: {
    en: "plaza; shopping centre",
    id: "tempat belanja atau lapangan terbuka"
  },
  pohon: { en: "tree", id: "tumbuhan berbatang besar dan berkayu" },
  pokok: {
    en: "main; basic; principal; also tree trunk or a plant",
    id: "utama; batang tanaman"
  },
  polos: { en: "plain; innocent; naive", id: "tanpa hiasan; lugu" },
  pompa: { en: "pump", id: "alat untuk memindahkan cairan atau udara" },
  porsi: { en: "portion", id: "bagian atau jatah makanan" },
  prima: { en: "excellent; in top condition", id: "sangat baik" },
  puasa: {
    en: "fasting (especially Ramadan)",
    id: "menahan diri dari makan, minum, dan hal lain"
  },
  pucat: { en: "pale", id: "tidak berwarna; wajah tanpa rona darah" },
  puing: { en: "rubble; ruins", id: "pecahan bangunan yang rusak" },
  puisi: {
    en: "poem; poetry",
    id: "karangan indah dengan bahasa yang berirama"
  },
  pukul: {
    en: "to hit; also o'clock (as in 'pukul tiga')",
    id: "memukul; penunjuk waktu"
  },
  pulau: { en: "island", id: "daratan yang dikelilingi air" },
  pulih: {
    en: "to recover; to return to normal",
    id: "kembali sehat atau seperti semula"
  },
  pulsa: { en: "phone credit; pulse", id: "isi ulang telepon seluler; denyut" },
  puluh: {
    en: "ten; tens (as in 'dua puluh' = twenty)",
    id: "satuan bilangan kelipatan sepuluh"
  },
  punah: { en: "extinct", id: "habis sama sekali; lenyap" },
  pupuk: { en: "fertiliser", id: "zat untuk menyuburkan tanah atau tanaman" },
  pusat: { en: "centre; headquarters", id: "bagian tengah; tempat utama" },
  putar: {
    en: "to rotate; to turn; to play (a video or song)",
    id: "memutar; menjalankan"
  },
  putih: { en: "white", id: "warna seperti salju" },
  putra: { en: "son; male child (also a prince)", id: "anak laki-laki" },
  putri: { en: "daughter; princess", id: "anak perempuan; puteri raja" },
  putus: {
    en: "broken off; cut; to break up (a relationship)",
    id: "terpisah; berakhir"
  },
  racun: { en: "poison", id: "zat yang berbahaya jika masuk tubuh" },
  radar: { en: "radar", id: "alat pendeteksi benda dengan gelombang radio" },
  radio: { en: "radio", id: "alat penerima siaran lewat gelombang" },
  ragam: { en: "variety; kind; style", id: "macam; corak" },
  rahim: { en: "womb; uterus", id: "kandungan tempat janin tumbuh" },
  rajin: {
    en: "diligent; hard-working",
    id: "tekun dan sering bekerja atau belajar"
  },
  ramah: { en: "friendly; kind", id: "baik budi dan menyenangkan" },
  ramai: { en: "crowded; lively; busy", id: "banyak orang; meriah" },
  ranah: { en: "realm; domain; field", id: "lingkup atau wilayah" },
  rapat: {
    en: "meeting; tight; close together",
    id: "pertemuan; tidak ada celah"
  },
  rapuh: { en: "fragile; brittle", id: "mudah patah atau rusak" },
  rasio: { en: "ratio", id: "perbandingan antara dua nilai" },
  ratus: { en: "hundred", id: "bilangan seratus" },
  rawan: { en: "vulnerable; prone to; risky", id: "mudah terkena bahaya" },
  rekam: { en: "to record", id: "menyimpan suara atau gambar" },
  rekan: { en: "colleague; partner", id: "teman sekerja" },
  rekor: {
    en: "record (best achievement)",
    id: "prestasi tertinggi yang pernah dicapai"
  },
  repot: { en: "troublesome; busy; a hassle", id: "sibuk dan menyusahkan" },
  resep: {
    en: "recipe; (medical) prescription",
    id: "petunjuk membuat makanan; surat obat dari dokter"
  },
  resmi: { en: "official; formal", id: "sah dan berdasarkan aturan" },
  retak: { en: "cracked; crack", id: "terbelah tetapi belum putus" },
  reuni: { en: "reunion", id: "pertemuan kembali setelah lama berpisah" },
  rezim: { en: "regime", id: "pemerintahan atau tata kekuasaan" },
  ribut: { en: "noisy; to quarrel; fuss", id: "gaduh; bertengkar" },
  rilis: {
    en: "release (of a product or news)",
    id: "peluncuran atau penerbitan"
  },
  rinci: { en: "detailed; in detail", id: "terperinci; satu per satu" },
  rindu: { en: "to miss; to long for", id: "ingin bertemu atau kembali" },
  riset: { en: "research", id: "penelitian" },
  robot: { en: "robot", id: "mesin yang meniru gerakan manusia" },
  roket: {
    en: "rocket",
    id: "kendaraan antariksa yang melesat dengan tenaga semburan"
  },
  rokok: { en: "cigarette", id: "gulungan tembakau yang dibakar dan dihisap" },
  roman: {
    en: "novel; romance (also 'roman muka' = facial expression)",
    id: "cerita panjang tentang kisah cinta atau kehidupan"
  },
  ronde: {
    en: "round (of a game or contest); a night patrol",
    id: "babak dalam permainan; keliling berjaga"
  },
  royal: {
    en: "royal; lavish; generous with money (informal)",
    id: "bersifat kerajaan; boros atau murah hati dalam memberi uang"
  },
  ruang: { en: "room; space", id: "tempat yang lapang; bagian dalam bangunan" },
  rudal: { en: "missile", id: "peluru kendali" },
  rukun: {
    en: "harmonious; in unity; also a pillar (as in 'rukun Islam')",
    id: "damai dan bersatu; tiang pokok dalam agama"
  },
  rumah: { en: "house; home", id: "bangunan tempat tinggal" },
  rumit: { en: "complicated; intricate", id: "sulit dan berbelit-belit" },
  rumor: { en: "rumour", id: "kabar angin yang belum jelas kebenarannya" },
  rumus: {
    en: "formula",
    id: "kaidah atau persamaan dalam matematika dan sains"
  },
  rusak: { en: "broken; damaged", id: "tidak utuh atau tidak berfungsi lagi" },
  rutin: {
    en: "routine; regular",
    id: "dilakukan secara teratur dan berulang"
  },
  sabar: { en: "patient", id: "tahan menghadapi cobaan; tidak tergesa-gesa" },
  sabuk: { en: "belt", id: "ikat pinggang" },
  sabun: { en: "soap", id: "bahan pembersih yang berbusa" },
  sadar: { en: "aware; conscious", id: "ingat dan mengerti; tidak pingsan" },
  saham: {
    en: "share; stock (in a company)",
    id: "bukti kepemilikan modal dalam perusahaan"
  },
  sains: { en: "science", id: "ilmu pengetahuan alam" },
  sakit: { en: "sick; painful; to hurt", id: "tidak sehat; terasa nyeri" },
  saksi: {
    en: "witness",
    id: "orang yang melihat atau mengetahui suatu kejadian"
  },
  sakti: {
    en: "supernaturally powerful; magical",
    id: "memiliki kekuatan gaib"
  },
  salad: { en: "salad", id: "hidangan sayur mentah dengan saus" },
  salah: { en: "wrong; mistake; at fault", id: "tidak benar; keliru" },
  salam: { en: "greeting; regards; peace", id: "ucapan hormat atau selamat" },
  salat: { en: "Islamic ritual prayer", id: "ibadah wajib umat Islam" },
  saldo: { en: "balance (of an account)", id: "sisa uang dalam rekening" },
  saleh: { en: "pious; devout", id: "taat beribadah dan berbudi baik" },
  salju: { en: "snow", id: "butiran es putih yang turun dari langit" },
  salon: { en: "salon", id: "tempat potong rambut dan merias" },
  samar: { en: "faint; vague; dim", id: "tidak jelas; remang-remang" },
  sandi: {
    en: "code; cipher; password",
    id: "tanda rahasia untuk menyampaikan pesan"
  },
  saraf: { en: "nerve", id: "serabut yang menyampaikan rangsangan di tubuh" },
  saran: {
    en: "suggestion; advice",
    id: "pendapat yang dikemukakan untuk dipertimbangkan"
  },
  satwa: { en: "wildlife; fauna", id: "hewan liar; binatang" },
  sawah: { en: "rice field; paddy", id: "tanah tergenang untuk menanam padi" },
  sawit: {
    en: "oil palm (as in 'kelapa sawit')",
    id: "pohon penghasil minyak"
  },
  sayap: { en: "wing", id: "bagian tubuh untuk terbang" },
  sayur: { en: "vegetable", id: "tumbuhan yang dimasak untuk lauk" },
  sebab: {
    en: "cause; reason; because",
    id: "yang menjadikan sesuatu terjadi; karena"
  },
  sebut: {
    en: "to mention; to call; to name",
    id: "mengatakan nama atau hal tertentu"
  },
  sedan: { en: "sedan (car)", id: "mobil tertutup beratap tetap" },
  sedap: { en: "delicious; pleasant", id: "enak; nyaman" },
  sedia: { en: "ready; available; willing", id: "siap; tersedia" },
  sedih: { en: "sad", id: "susah hati; pilu" },
  segan: {
    en: "reluctant; respectful (with some awe); hesitant",
    id: "ragu karena hormat atau malu"
  },
  segar: { en: "fresh; refreshing", id: "baru dan tidak layu; menyejukkan" },
  sehat: { en: "healthy", id: "tidak sakit; bugar" },
  sejak: { en: "since; from (a time)", id: "mulai dari waktu tertentu" },
  sejam: { en: "one hour", id: "satu jam" },
  sejuk: { en: "cool; refreshing (weather)", id: "dingin yang nyaman" },
  seksi: {
    en: "sexy; also a section or department",
    id: "menarik secara fisik; bagian dalam organisasi"
  },
  selam: { en: "to dive; to dive underwater", id: "masuk ke dalam air" },
  semak: { en: "bush; shrub; thicket", id: "tumbuhan perdu yang rimbun" },
  semen: { en: "cement", id: "serbuk perekat untuk bangunan" },
  semua: {
    en: "all; everything; everyone",
    id: "seluruh; tidak ada yang tertinggal"
  },
  semut: { en: "ant", id: "serangga kecil yang hidup berkoloni" },
  senam: {
    en: "gymnastics; exercise; workout",
    id: "olahraga untuk melatih tubuh"
  },
  senja: { en: "dusk; twilight", id: "waktu menjelang malam" },
  sepak: { en: "to kick (as in 'sepak bola' = football)", id: "menendang" },
  serat: { en: "fibre", id: "benang halus; serabut" },
  serba: {
    en: "all-; completely; in every way (as in 'serba bisa')",
    id: "semuanya; segala macam"
  },
  serta: { en: "and; along with; together with", id: "dan; bersama dengan" },
  serum: { en: "serum", id: "cairan khusus untuk kulit atau pengobatan" },
  sesak: {
    en: "tight; cramped; short of breath",
    id: "sempit; susah bernapas"
  },
  sesat: {
    en: "lost; astray; heretical",
    id: "tersesat; menyimpang dari ajaran yang benar"
  },
  setan: {
    en: "devil; demon",
    id: "makhluk jahat yang menggoda manusia untuk berbuat jahat"
  },
  setia: { en: "loyal; faithful", id: "teguh dan tidak mengkhianati" },
  siaga: { en: "alert; on standby", id: "siap menghadapi sesuatu" },
  siang: { en: "daytime; midday; afternoon", id: "waktu antara pagi dan sore" },
  siapa: { en: "who", id: "kata tanya untuk orang" },
  sibuk: { en: "busy", id: "banyak yang dikerjakan" },
  sidik: {
    en: "to investigate; (as in 'sidik jari' = fingerprint)",
    id: "menyelidiki; tanda pada ujung jari"
  },
  sifat: { en: "trait; nature; character", id: "watak atau keadaan khas" },
  sihir: {
    en: "magic; witchcraft",
    id: "ilmu gaib untuk mencelakakan atau mengubah sesuatu"
  },
  sikap: { en: "attitude; stance", id: "cara berpikir dan bertindak" },
  sikat: { en: "brush; to brush", id: "alat pembersih berbulu; menggosok" },
  silat: {
    en: "pencak silat (Indonesian martial art)",
    id: "seni bela diri tradisional"
  },
  simak: {
    en: "to listen attentively; to pay close attention",
    id: "mendengarkan dengan teliti"
  },
  sinar: { en: "ray; beam; light", id: "cahaya yang memancar" },
  singa: { en: "lion", id: "kucing besar pemburu yang jantannya bersurai" },
  sipil: {
    en: "civil; civilian",
    id: "bukan militer; berhubungan dengan warga"
  },
  siswa: { en: "student (school-level)", id: "murid sekolah" },
  siswi: { en: "female student (school-level)", id: "murid perempuan" },
  situs: { en: "website; site", id: "halaman di internet; lokasi" },
  skala: { en: "scale", id: "ukuran perbandingan; tingkat" },
  skema: { en: "scheme; outline", id: "bagan; rencana" },
  skuat: { en: "squad (of a team)", id: "kelompok pemain dalam satu tim" },
  sobat: { en: "close friend; buddy", id: "teman akrab" },
  solar: { en: "diesel fuel", id: "bahan bakar minyak untuk mesin diesel" },
  solid: { en: "solid; solidly united", id: "padat; kompak" },
  sopan: { en: "polite; respectful", id: "hormat dan tahu tata krama" },
  sopir: { en: "driver", id: "pengemudi kendaraan" },
  sosok: { en: "figure; silhouette; person", id: "bentuk tubuh; tokoh" },
  studi: { en: "study", id: "kajian; penelitian" },
  suami: { en: "husband", id: "pria yang menjadi pasangan istri" },
  suara: {
    en: "voice; sound; vote",
    id: "bunyi dari mulut; pilihan dalam pemilu"
  },
  suatu: {
    en: "a certain; some; one (e.g. 'suatu hari' = one day)",
    id: "salah satu; tertentu"
  },
  subuh: {
    en: "dawn; the pre-dawn Islamic prayer",
    id: "waktu sebelum matahari terbit"
  },
  subur: { en: "fertile; thriving", id: "banyak hasilnya; tumbuh dengan baik" },
  sudah: { en: "already; done", id: "telah; selesai" },
  sudut: { en: "corner; angle", id: "pojok; titik pertemuan dua garis" },
  sukai: { en: "to like (root of menyukai)", id: "senang akan sesuatu" },
  sulit: { en: "difficult; hard", id: "sukar; susah" },
  sumur: { en: "well (for water)", id: "lubang di tanah untuk mengambil air" },
  super: { en: "super; excellent", id: "sangat bagus; istimewa" },
  supir: { en: "driver (variant of 'sopir')", id: "pengemudi" },
  surat: {
    en: "letter; document; (Quran) chapter",
    id: "kertas bertulis; dokumen resmi"
  },
  surga: {
    en: "heaven; paradise",
    id: "tempat kebahagiaan abadi menurut agama"
  },
  suruh: {
    en: "to order; to tell someone to do something",
    id: "menyuruh; meminta orang melakukan sesuatu"
  },
  surut: {
    en: "to recede (as in tide or floodwater); to decline",
    id: "kembali turun; berkurang"
  },
  surya: { en: "sun (poetic or formal)", id: "matahari" },
  susah: { en: "difficult; troubled; sad", id: "sukar; sedih; menderita" },
  sutra: { en: "silk", id: "kain halus dari serat ulat sutra" },
  tabel: { en: "table (of data)", id: "daftar berisi baris dan kolom" },
  tahan: {
    en: "to endure; to hold; durable; resistant",
    id: "kuat menanggung; tidak mudah rusak"
  },
  tahap: { en: "stage; phase", id: "tingkatan dalam suatu proses" },
  tahta: {
    en: "throne (variant of 'takhta')",
    id: "singgasana; kedudukan raja"
  },
  tahun: { en: "year", id: "dua belas bulan" },
  tajam: { en: "sharp", id: "mudah memotong; runcing" },
  taksi: { en: "taxi", id: "mobil sewaan yang memakai argo" },
  takut: { en: "afraid; scared", id: "merasa ngeri atau gentar" },
  taman: {
    en: "garden; park",
    id: "tempat yang ditanami tumbuhan untuk bersantai"
  },
  tamat: { en: "finished; to graduate; the end", id: "selesai; lulus" },
  tanah: {
    en: "land; soil; ground",
    id: "permukaan bumi; lapisan tempat tumbuhan hidup"
  },
  tanam: { en: "to plant", id: "menaruh benih atau bibit di dalam tanah" },
  tanda: { en: "sign; mark; signal", id: "petunjuk; lambang" },
  tanpa: { en: "without", id: "tidak dengan; tidak memakai" },
  tante: {
    en: "aunt; also a polite way to address an older woman",
    id: "saudara perempuan ayah atau ibu; sapaan untuk perempuan dewasa"
  },
  tarif: { en: "rate; fare; tariff", id: "harga resmi suatu layanan" },
  tarik: { en: "to pull; to withdraw", id: "menarik ke arah diri sendiri" },
  tatap: { en: "to gaze; to look steadily", id: "memandang dengan lekat" },
  tawar: {
    en: "bland; unsweetened; also to haggle (as in 'menawar')",
    id: "tidak berasa; meminta harga lebih murah"
  },
  tebak: { en: "to guess", id: "menduga sesuatu tanpa kepastian" },
  tebal: { en: "thick", id: "mempunyai ukuran sisi yang besar" },
  tegak: { en: "upright; straight; erect", id: "lurus berdiri" },
  tegas: { en: "firm; clear; assertive", id: "jelas dan tidak ragu-ragu" },
  teguh: { en: "steadfast; firm; resolute", id: "kuat pendirian" },
  tekad: { en: "determination; resolve", id: "kemauan yang kuat" },
  tekan: {
    en: "to press; to push; to pressure",
    id: "menggerakkan ke bawah dengan tenaga"
  },
  telah: { en: "already (formal)", id: "sudah" },
  telat: { en: "late (informal)", id: "terlambat" },
  teluk: { en: "bay; gulf", id: "bagian laut yang menjorok ke daratan" },
  telur: { en: "egg", id: "benda bulat lonjong hasil bertelur" },
  teman: { en: "friend; companion", id: "kawan" },
  tempe: {
    en: "tempeh (fermented soybean cake)",
    id: "makanan dari kedelai yang difermentasi"
  },
  tempo: {
    en: "tempo; pace; time (as in 'tempo hari' = the other day)",
    id: "kecepatan; waktu"
  },
  temui: {
    en: "to meet; to find (root of menemui)",
    id: "bertemu dengan seseorang"
  },
  tenda: { en: "tent", id: "bangunan darurat dari kain" },
  tenis: { en: "tennis", id: "olahraga bola dengan raket" },
  tentu: { en: "certain; of course; definitely", id: "pasti; sudah jelas" },
  teori: { en: "theory", id: "pendapat atau asas ilmu pengetahuan" },
  tepat: { en: "exact; precise; right on time", id: "persis; tidak meleset" },
  tepuk: { en: "to clap; to pat", id: "memukul pelan dengan telapak tangan" },
  teras: {
    en: "porch; terrace; also core or main part",
    id: "serambi rumah; inti"
  },
  teror: { en: "terror", id: "perbuatan yang menimbulkan rasa takut" },
  terus: {
    en: "to continue; straight on; keep going",
    id: "berlanjut tanpa berhenti; lurus"
  },
  tetap: {
    en: "fixed; still; to remain; permanent",
    id: "tidak berubah; tidak berganti"
  },
  tewas: {
    en: "to die (usually in an accident or violence)",
    id: "meninggal karena kecelakaan atau kekerasan"
  },
  tiada: { en: "there is not; none (formal)", id: "tidak ada" },
  tiang: { en: "pole; pillar; mast", id: "batang tegak penyangga" },
  tidak: { en: "no; not", id: "kata untuk menyangkal" },
  tidur: { en: "to sleep", id: "beristirahat dengan mata terpejam" },
  tiket: { en: "ticket", id: "karcis untuk masuk atau bepergian" },
  tikus: { en: "mouse; rat", id: "hewan pengerat kecil" },
  timur: { en: "east", id: "arah tempat matahari terbit" },
  tinju: { en: "boxing; fist", id: "olahraga adu pukul; kepalan tangan" },
  tinta: { en: "ink", id: "cairan berwarna untuk menulis atau mencetak" },
  tipis: { en: "thin; slight", id: "tidak tebal" },
  titik: { en: "dot; point; full stop", id: "tanda kecil bulat; noktah" },
  tokoh: {
    en: "figure; character; prominent person",
    id: "orang terkemuka; pemeran dalam cerita"
  },
  tolak: { en: "to reject; to push away", id: "menolak; tidak menerima" },
  tomat: { en: "tomato", id: "buah merah yang berair dan asam" },
  topik: { en: "topic", id: "pokok pembicaraan" },
  total: { en: "total; entire", id: "jumlah keseluruhan" },
  trofi: { en: "trophy", id: "piala sebagai tanda kemenangan" },
  tubuh: { en: "body", id: "badan manusia atau hewan" },
  tugas: {
    en: "task; duty; assignment",
    id: "pekerjaan yang menjadi tanggung jawab"
  },
  tuhan: {
    en: "God; lord",
    id: "zat yang disembah dan dipercaya menciptakan alam"
  },
  tujuh: { en: "seven", id: "bilangan setelah enam" },
  tukar: { en: "to exchange; to swap", id: "mengganti dengan yang lain" },
  tulis: { en: "to write; written", id: "membuat huruf atau kalimat" },
  tulus: { en: "sincere; genuine", id: "ikhlas; jujur dari hati" },
  tumor: { en: "tumour", id: "benjolan jaringan yang tumbuh tidak normal" },
  tunai: {
    en: "cash; in cash; fulfilled",
    id: "pembayaran dengan uang langsung"
  },
  turis: { en: "tourist", id: "orang yang bepergian untuk berwisata" },
  turun: {
    en: "to go down; to descend; to drop",
    id: "bergerak ke tempat yang lebih rendah"
  },
  turut: { en: "to follow; to join in; also", id: "ikut; menyertai" },
  tutup: { en: "to close; closed; lid", id: "menutupkan; sudah tidak buka" },
  tutur: {
    en: "speech; words (as in 'tutur kata'); to speak",
    id: "ucapan; berbicara"
  },
  udang: {
    en: "shrimp; prawn",
    id: "hewan laut kecil berkulit keras dan bersungut"
  },
  udara: { en: "air", id: "campuran gas yang kita hirup; angkasa" },
  ujian: {
    en: "exam; test; trial",
    id: "cobaan atau tes untuk mengukur kemampuan"
  },
  ujung: { en: "tip; end; edge", id: "bagian paling ujung" },
  ulang: { en: "to repeat; again", id: "mengerjakan lagi" },
  ultra: { en: "ultra; extremely", id: "sangat; melampaui batas biasa" },
  umpan: {
    en: "bait; lure; (in sports) a pass",
    id: "makanan pemikat ikan; operan bola"
  },
  unjuk: {
    en: "to show; to present (as in 'unjuk rasa' = demonstration)",
    id: "menunjukkan; menampilkan"
  },
  unsur: { en: "element; component", id: "bagian penting dari suatu hal" },
  untuk: { en: "for; in order to", id: "bagi; guna" },
  upaya: { en: "effort; attempt; measure", id: "usaha untuk mencapai sesuatu" },
  usaha: {
    en: "effort; business; enterprise",
    id: "kegiatan bekerja; perniagaan"
  },
  utama: { en: "main; primary; principal", id: "terpenting; paling pokok" },
  utang: {
    en: "debt; to owe",
    id: "uang yang dipinjam dan harus dikembalikan"
  },
  utara: { en: "north", id: "arah yang berlawanan dengan selatan" },
  versi: { en: "version", id: "bentuk atau penafsiran tertentu" },
  video: { en: "video", id: "rekaman gambar bergerak" },
  virus: {
    en: "virus",
    id: "makhluk renik penyebab penyakit; program perusak komputer"
  },
  vokal: { en: "vowel; vocal", id: "huruf hidup; berkaitan dengan suara" },
  wabah: {
    en: "epidemic; outbreak",
    id: "penyakit yang menular luas dalam waktu singkat"
  },
  wadah: {
    en: "container; vessel; (figuratively) platform",
    id: "tempat untuk menaruh sesuatu"
  },
  waduk: { en: "reservoir", id: "tempat penampungan air buatan" },
  wafat: {
    en: "to pass away (formal and respectful, for revered figures)",
    id: "meninggal (untuk tokoh yang dihormati)"
  },
  wahai: {
    en: "O (used to call out to someone, poetic)",
    id: "kata seru untuk memanggil"
  },
  wajah: { en: "face", id: "bagian depan kepala; paras" },
  wajar: {
    en: "reasonable; natural; normal",
    id: "sesuai dan tidak berlebihan"
  },
  wajib: { en: "obligatory; compulsory", id: "harus dilakukan" },
  wakil: { en: "representative; deputy", id: "orang yang mewakili; pengganti" },
  waktu: { en: "time", id: "saat; masa" },
  walau: { en: "although; even if", id: "meskipun" },
  wangi: { en: "fragrant; sweet-smelling", id: "berbau harum" },
  waras: { en: "sane; of sound mind", id: "sehat akalnya" },
  warga: {
    en: "citizen; member of a community",
    id: "anggota suatu masyarakat atau negara"
  },
  warna: {
    en: "colour",
    id: "corak yang dilihat mata, misalnya merah dan biru"
  },
  warni: {
    en: "colour (as in 'warna-warni' = colourful)",
    id: "bagian dari warna-warni; beraneka warna"
  },
  wasit: { en: "referee; umpire", id: "pemimpin pertandingan" },
  wujud: { en: "form; appearance; existence", id: "bentuk; keberadaan" },
  yaitu: { en: "namely; that is", id: "kata penghubung untuk menjelaskan" },
  yakin: { en: "sure; confident", id: "percaya sepenuhnya" },
  yakni: { en: "namely; that is (formal)", id: "yaitu" },
  yatim: {
    en: "orphan (a child who has lost their father)",
    id: "anak yang ayahnya sudah meninggal"
  },
  zaman: { en: "era; age; period", id: "masa; kurun waktu tertentu" }
};
