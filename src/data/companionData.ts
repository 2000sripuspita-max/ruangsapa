import {
  AppreciationPoint,
  DeepTalkCard,
  JokeItem,
  ReminderMessage,
  StickerOption,
} from '../types';

export const STICKER_OPTIONS: StickerOption[] = [
  {
    id: 'kesel',
    label: 'Kesel dikit',
    replyFromTwin:
      'Haha iya iya salahku banget ngilang lama, sini deh omelin aja nggak apa-apa, aku terima dengan lapang dada!',
  },
  {
    id: 'kangen-mabar',
    label: 'Kangen mabar/ngobrol',
    replyFromTwin:
      'Sama woy! Kangen banget ngobrol ngalor-ngidul atau mabar bareng kayak dulu. Yuk atur jadwal lagi!',
  },
  {
    id: 'santai',
    label: 'Santai aja kali',
    replyFromTwin:
      'Wih, definisi sahabat pengertian! Makasih banget udah nggak bikin canggung padahal aku baru muncul lagi.',
  },
  {
    id: 'sibuk',
    label: 'Sibuk parah ya?',
    replyFromTwin:
      'Lumayan keteteran sama urusan dunia nyata kemarin, tapi sekarang udah berusaha lebih hadir lagi buat temen-temen!',
  },
  {
    id: 'random',
    label: 'Mau cerita random',
    replyFromTwin:
      'Gas! Kuping virtualku udah standby 100%, tumpahin aja semua cerita receh maupun serius kamu.',
  },
];

export const DEEP_TALK_CARDS: DeepTalkCard[] = [
  {
    id: 'dt-1',
    category: 'random',
    categoryLabel: 'Random',
    question:
      'Hal paling random apa yang bikin kamu ketawa ngakak akhir-akhir ini?',
    followUpNote:
      'Boleh video receh, kejadian konyol pas lagi jalan, atau chat absurd di grup.',
  },
  {
    id: 'dt-2',
    category: 'hobi-tontonan',
    categoryLabel: 'Hobi & Tontonan',
    question:
      'Ada hobi, game, atau tontonan baru yang lagi seru kamu ikutin nggak belakangan ini?',
    followUpNote:
      'Siapa tahu aku juga bisa ikut nonton atau nyobain biar kita punya bahan obrolan baru!',
  },
  {
    id: 'dt-3',
    category: 'pencapaian',
    categoryLabel: 'Pencapaian',
    question:
      'Apa pencapaian kecilmu bulan ini yang pengen banget kamu ceritain?',
    followUpNote:
      'Nggak harus yang gede-gede kok—berhasil tidur lebih awal atau beresin kerjaan tepat waktu juga keren banget.',
  },
  {
    id: 'dt-4',
    category: 'keseharian',
    categoryLabel: 'Keseharian',
    question:
      'Selama kita jarang ngobrol kemarin, rutinitas atau kebiasaan baru apa yang paling berubah dari harimu?',
    followUpNote:
      'Entah jadi makin doyan ngopi, ganti jam tidur, atau lagi sibuk ngejar target tertentu.',
  },
  {
    id: 'dt-5',
    category: 'hobi-tontonan',
    categoryLabel: 'Hobi & Tontonan',
    question:
      'Lagu atau playlist apa yang belakangan ini paling sering nemenin kamu nugas atau santai?',
    followUpNote:
      'Boleh banget langsung tambahin lagunya di menu Musik Favorit sebelah ya!',
  },
  {
    id: 'dt-6',
    category: 'keseharian',
    categoryLabel: 'Keseharian',
    question:
      'Kalau lagi capek banget sama rutinitas, hal apa yang paling ampuh bikin mood kamu balik lagi?',
    followUpNote:
      'Makan enak, tidur seharian, main game, atau rebahan sambil denger musik?',
  },
  {
    id: 'dt-7',
    category: 'pencapaian',
    categoryLabel: 'Pencapaian',
    question:
      'Ada satu skill atau hal baru yang pengen banget kamu pelajari dalam beberapa bulan ke depan?',
    followUpNote:
      'Ceritain dong, biar aku bisa ikut nyemangatin dari jauh!',
  },
  {
    id: 'dt-8',
    category: 'random',
    categoryLabel: 'Random',
    question:
      'Pas aku ngilang kayak ditelan bumi kemarin, reaksi pertamamu pas lihat aku muncul lagi gimana?',
    followUpNote:
      'Jujur aja ya, nggak usah dihalusin—aku siap nerima protesnya kok!',
  },
  {
    id: 'dt-9',
    category: 'isi-pikiran',
    categoryLabel: 'Isi Pikiran',
    question:
      'Belakangan ini, hal apa yang paling sering bikin pikiranmu penuh tapi susah diceritain ke orang lain?',
    followUpNote:
      'Kalau mau dibagi di sini atau lewat curhat, aku siap dengerin tanpa nge-judge sama sekali.',
  },
  {
    id: 'dt-10',
    category: 'isi-pikiran',
    categoryLabel: 'Isi Pikiran',
    question:
      'Kalimat atau nasihat apa yang paling kamu butuhin untuk dengar saat ini juga?',
    followUpNote:
      'Kadang kita cuma butuh satu pengingat sederhana biar hati lebih lega.',
  },
  {
    id: 'dt-11',
    category: 'keseharian',
    categoryLabel: 'Keseharian',
    question:
      'Makanan atau minuman comfort food versi kamu kalau hari lagi berat itu apa?',
    followUpNote:
      'Mie rebus pakai telur, es teh manis, kopi susu, atau martabak malam-malam?',
  },
  {
    id: 'dt-12',
    category: 'hobi-tontonan',
    categoryLabel: 'Hobi & Tontonan',
    question:
      'Kalau kita punya satu hari libur bareng tanpa tugas atau kerjaan, aktivitas apa yang paling pengen kamu lakuin?',
    followUpNote:
      'Mabar maraton, nobar film komedi, atau nongkrong bahas teori konspirasi receh?',
  },
  {
    id: 'dt-13',
    category: 'pencapaian',
    categoryLabel: 'Pencapaian',
    question:
      'Hal sulit apa yang akhirnya berhasil kamu lewatin tahun ini padahal dulu sempat bikin kamu ragu?',
    followUpNote:
      'Kamu jauh lebih tangguh daripada yang sering kamu sadari lho!',
  },
  {
    id: 'dt-14',
    category: 'isi-pikiran',
    categoryLabel: 'Isi Pikiran',
    question:
      'Menurutmu, versi diri kamu setahun lalu bakal bangga atau kaget melihat dirimu yang sekarang?',
    followUpNote:
      'Apa pun prosesnya, kamu udah tumbuh dan belajar banyak banget sampai hari ini.',
  },
  {
    id: 'dt-15',
    category: 'random',
    categoryLabel: 'Random',
    question:
      'Kebiasaan receh atau unik apa yang baru kamu sadari ternyata cuma kamu yang sering lakuin?',
    followUpNote:
      'Misal ngomong sendiri pas nyari barang, atau buka kulkas berkali-kali padahal tahu isinya kosong.',
  },
  {
    id: 'dt-16',
    category: 'hobi-tontonan',
    categoryLabel: 'Hobi & Tontonan',
    question:
      'Karakter film, anime, atau game mana yang paling mirip sama kepribadianmu sekarang?',
    followUpNote:
      'Jelasin dikit alasannya ya, penasaran banget!',
  },
];

export const APPRECIATION_POINTS: AppreciationPoint[] = [
  {
    id: 'ap-1',
    title: 'Selalu Jadi Pendengar yang Baik',
    detail:
      'Ngobrol sama kamu tuh nggak pernah berasa dihakimi. Mau bahas hal serius atau keluhan sepele, kamu selalu nyambung dan enak diajak tukar pikiran.',
  },
  {
    id: 'ap-2',
    title: 'Asik Banget Diajak Diskusi & Tukar Ide',
    detail:
      'Dari obrolan receh sampai diskusi soal hidup atau kerjaan, sudut pandangmu selalu bikin obrolan jadi seru dan nambah insight baru.',
  },
  {
    id: 'ap-3',
    title: 'Bikin Suasana Online Jadi Hidup & Seru',
    detail:
      'Ada aja celetukan atau candaan kamu yang bikin suasana langsung cair. Tongkrongan online rasanya jauh lebih rame kalau ada kamu.',
  },
  {
    id: 'ap-4',
    title: 'Nggak Bikin Canggung Meski Lama Nggak Ketemu',
    detail:
      'Teman sejati tuh yang walau sempat jarang kabar-kabaran, pas ngobrol lagi tetap nyambung dan santai. Makasih udah jadi teman kayak gitu!',
  },
  {
    id: 'ap-5',
    title: 'Tetap Tangguh Menghadapi Hari-Hari Berat',
    detail:
      'Aku tahu nggak semua harimu berjalan mulus. Melihat kamu tetap bertahan dan terus jalan ke depan tuh bikin aku respect banget sama kamu.',
  },
];

export const TOS_REACTIONS: string[] = [
  'PLAK! Tos virtual berhasil! Udah nggak canggung lagi kan ya kita?',
  'Tos balik! Anggap aja ini tos resmi tanda kita lanjut berteman asik lagi.',
  'High-five jarak jauh mendarat mulus! Mantap betul!',
  'Tos dulu biar semangat! Kapan-kapan wajib ngobrol panjang lagi nih.',
  'BAM! Tos persahabatan diterima, energi langsung nambah 100%!',
];

export const DRINK_REACTIONS: string[] = [
  'Es teh manis / kopi virtual diterima! Seger banget buat nemenin nugas atau santai.',
  'Wih makasih minumannya! Pas banget lagi butuh asupan kafein dan gula biar melek.',
  'Cheers! Ini kopi/es teh persahabatan biar obrolan kita makin lancar jaya.',
  'Slurp... mantap! Kapan-kapan traktiran beneran ya kalau sempet ketemuan, hehe.',
  'Seger parah! Makasih udah kirimin minuman virtual, langsung semangat lagi nih!',
];

export const WARM_HUG_REACTIONS: string[] = [
  'Peluk hangat sahabat terkirim 🫂 Aku tahu lagi nggak gampang, tapi kamu nggak sendirian kok ngelewatin ini.',
  'Sini peluk sebentar... Nggak perlu buru-buru jelasin apa-apa. Tarik napas dulu, aku temenin di sini sampai kamu agak lega.',
  'Kalau masalahmu lagi terasa berat banget, bersandar bentar ya. Kamu udah berjuang keras banget hari ini.',
  'Peluk virtual paling hangat buat kamu! Masalah ini pasti ada jalan keluarnya pelan-pelan, jangan pikul semuanya sendirian ya.',
  'Kamu nggak harus selalu kelihatan kuat di depan semua orang. Di sini kamu aman buat capek, ngeluh, dan istirahat sebentar.',
  'Peluk erat dari sahabatmu! Apa pun yang lagi bikin hatimu sesak, semoga pelan-pelan mereda ya.',
];

export const JOKES_BAPAK_BAPAK: JokeItem[] = [
  {
    id: 'jb-1',
    setup: 'Hewan apa yang paling hening?',
    punchline: 'Semut-semut... (mute)...',
    reaction: 'Krik krik... ya ampun maaf, tapi lumayan kan bikin nyengir dikit?',
  },
  {
    id: 'jb-2',
    setup: 'Ikan apa yang suka berhenti mendadak?',
    punchline: 'Ikan pause!',
    reaction: 'Kalau dilanjutin lagi jadi ikan play ya?',
  },
  {
    id: 'jb-3',
    setup: 'Sayur apa yang paling susah dilupain?',
    punchline: 'Bayam-bayam masa lalu!',
    reaction: 'Oke stop, ini murni becandaan bapak-bapak komplek ya!',
  },
  {
    id: 'jb-4',
    setup: 'Kenapa ayam kalau berkokok matanya merem?',
    punchline: 'Soalnya udah hafal liriknya di luar kepala!',
    reaction: 'Fakta unik yang tidak perlu diverifikasi kebenarannya.',
  },
  {
    id: 'jb-5',
    setup: 'Sate apa yang paling bikin kesel kalau lagi laper?',
    punchline: 'Sate-rusnya cuma wacana, nggak jadi-jadi!',
    reaction: 'Kayak rencana nongkrong atau mabar yang cuma wacana bukan nih?',
  },
  {
    id: 'jb-6',
    setup: 'Bebek apa yang jalannya selalu muter ke kiri terus?',
    punchline: 'Bebek dikunci stang!',
    reaction: 'Hati-hati kalau parkir bebek di minimarket, pastikan stang lurus.',
  },
  {
    id: 'jb-7',
    setup: 'Huruf apa yang paling kedinginan?',
    punchline: 'Huruf B, karena di tengah-tengah AC (B-AC)!',
    reaction: 'Garing level kerupuk kaleng warung sebelah.',
  },
  {
    id: 'jb-8',
    setup: 'Buah apa yang paling bikin deg-degan?',
    punchline: 'Buah-aya! Hati-hati ketemu di jalan.',
    reaction: 'Lebih baik ketemu buah mangga manis daripada buah-aya.',
  },
  {
    id: 'jb-9',
    setup: 'Gendang apa yang nggak bisa dipukul?',
    punchline: 'Gendang telinga! Jangan dicoba ya tolong.',
    reaction: 'Joke edukatif biologi nih ceritanya.',
  },
  {
    id: 'jb-10',
    setup: 'Kenapa zombie kalau nyerang selalu rame-rame?',
    punchline: 'Soalnya kalau sendirian namanya zomblo!',
    reaction: 'Ampun deh, yang penting persahabatan kita tetap solid!',
  },
  {
    id: 'jb-11',
    setup: 'Pintu apa yang didorong 10 orang pun nggak bakal kebuka?',
    punchline: 'Pintu yang ada tulisannya "TARIK".',
    reaction: 'Klasik tapi sering kejadian di minimarket!',
  },
  {
    id: 'jb-12',
    setup: 'Kopi apa yang paling pahit di dunia?',
    punchline: 'Kopi-kir aku ngilang terus, padahal cuma lagi bingung cara mulai chat lagi!',
    reaction: 'Nah kan masuk curhat colongan, tapi sekarang udah balik nih!',
  },
  {
    id: 'jb-13',
    setup: 'Benda kecil apa yang bisa ngeluarin orang dari rumah?',
    punchline: 'Bel rumah! Ting nong, keluar deh orangnya.',
    reaction: 'Kirain apaan ya? Haha ketipu!',
  },
  {
    id: 'jb-14',
    setup: 'Makanan apa yang paling sopan?',
    punchline: 'Tahu sumedang—eh salah, permisi-misi goreng!',
    reaction: 'Oke yang ini ngaku garing banget, lanjut soal berikutnya aja!',
  },
  {
    id: 'jb-15',
    setup: 'Kenapa matahari tenggelam?',
    punchline: 'Soalnya nggak bisa berenang!',
    reaction: 'Makanya jangan lupa belajar berenang biar nggak ikut tenggelam.',
  },
  {
    id: 'jb-16',
    setup: 'Sepatu apa yang bisa dipakai buat masak?',
    punchline: 'Sepatu-la (spatula)!',
    reaction: 'Lumayan buat stok becandaan di grup chat tongkrongan.',
  },
  {
    id: 'jb-17',
    setup: 'Kota apa yang banyak bapak-bapaknya?',
    punchline: 'Purwo-daddy!',
    reaction: 'Bapak-bapak banget kan vibes-nya?',
  },
  {
    id: 'jb-18',
    setup: 'Kenapa kalender umurnya selalu pendek?',
    punchline: 'Soalnya tiap bulan lembarannya selalu dicabut!',
    reaction: 'Kasihan kalender, nggak pernah nyampe akhir tahun dengan utuh.',
  },
];

export const REMINDER_MESSAGES: ReminderMessage[] = [
  {
    id: 'rem-1',
    category: 'kesehatan',
    categoryLabel: 'Pengingat Kesehatan',
    text: 'Jangan lupa minum air putih, ginjalmu butuh perhatian!',
    signatureNote: 'Dari temanmu yang bawel tapi peduli',
  },
  {
    id: 'rem-2',
    category: 'kesehatan',
    categoryLabel: 'Pengingat Tidur',
    text: 'Jangan begadang terus woy! Mata panda nggak bikin tambah keren besok pagi.',
    signatureNote: 'Alarm tidur versi virtual',
  },
  {
    id: 'rem-3',
    category: 'semangat',
    categoryLabel: 'Penyemangat',
    text: 'Semangat jalanin hari ini! Pelan-pelan aja, nggak semua hal harus kelar sekaligus.',
    signatureNote: 'Selalu dukung kamu dari jauh',
  },
  {
    id: 'rem-4',
    category: 'kesehatan',
    categoryLabel: 'Pengingat Makan',
    text: 'Udah makan beneran belum hari ini? Kopi sama gorengan doang belum dihitung makan siang ya!',
    signatureNote: 'Awas kalau maag-nya kambuh',
  },
  {
    id: 'rem-5',
    category: 'receh',
    categoryLabel: 'Pengingat Receh',
    text: 'Coba lemesin bahu sama rahangmu sekarang, jangan tegang terus kayak lagi nunggu nilai ujian!',
    signatureNote: 'Cek postur tubuh dulu',
  },
  {
    id: 'rem-6',
    category: 'semangat',
    categoryLabel: 'Penyemangat',
    text: 'Progres sekecil apa pun tetap dihitung maju. Kamu udah keren banget bisa bertahan sampai titik ini!',
    signatureNote: 'Apresiasi jujur dari sahabatmu',
  },
  {
    id: 'rem-7',
    category: 'receh',
    categoryLabel: 'Pengingat Receh',
    text: 'Kalau lagi capek sama layar HP atau laptop, lihat yang ijo-ijo bentar. Jangan lihat saldo rekening dulu.',
    signatureNote: 'Saran bertahan hidup',
  },
  {
    id: 'rem-8',
    category: 'semangat',
    categoryLabel: 'Penyemangat',
    text: 'Makasih ya udah tetap asik jadi teman. Kapan pun butuh teman ngobrol random, chat aja!',
    signatureNote: 'Versi virtualku siap sedia',
  },
  {
    id: 'rem-9',
    category: 'semangat',
    categoryLabel: 'Penyemangat',
    text: 'Hari yang berat bukan berarti hidupmu gagal. Itu cuma satu bab yang agak berisik, nanti juga lewat.',
    signatureNote: 'Tetap tenang, satu langkah dulu',
  },
  {
    id: 'rem-10',
    category: 'kesehatan',
    categoryLabel: 'Pengingat Istirahat',
    text: 'Kalau kepala mulai nyut-nyutan, tutup tab kerjaan 10 menit aja. Dunia nggak bakal runtuh kok kalau kamu rehat bentar.',
    signatureNote: 'Izin istirahat resmi',
  },
  {
    id: 'rem-11',
    category: 'receh',
    categoryLabel: 'Pengingat Receh',
    text: 'Jangan lupa senyum dikit biar otot muka nggak kaku kayak kanebo kering!',
    signatureNote: 'Tips awet muda harian',
  },
  {
    id: 'rem-12',
    category: 'semangat',
    categoryLabel: 'Penyemangat',
    text: 'Apa pun masalah yang lagi kamu hadapin sekarang, ingat kamu udah pernah ngelewatin banyak badai sebelumnya.',
    signatureNote: 'Aku percaya sama ketangguhanmu',
  },
  {
    id: 'rem-13',
    category: 'kesehatan',
    categoryLabel: 'Pengingat Mata',
    text: 'Kedip-kedip mata dulu gih, jangan melototin layar terus tanpa henti!',
    signatureNote: 'Pengingat mata sehat',
  },
  {
    id: 'rem-14',
    category: 'receh',
    categoryLabel: 'Pengingat Receh',
    text: 'Stres boleh, tapi jangan lupa jajan enak kalau dompet mengizinkan. Hati senang, pikiran ikutan tenang.',
    signatureNote: 'Filosofi jajan sahabat',
  },
  {
    id: 'rem-15',
    category: 'semangat',
    categoryLabel: 'Penyemangat',
    text: 'Kamu berhak punya ruang aman untuk cerita. Kalau lagi capek banget, langsung aja ketik di Pojok Curhat!',
    signatureNote: 'Pintu obrolan selalu terbuka',
  },
  {
    id: 'rem-16',
    category: 'kesehatan',
    categoryLabel: 'Pengingat Gerak',
    text: 'Berdiri bentar yuk, stretching tangan ke atas 10 detik biar punggung nggak protes!',
    signatureNote: 'Anti jompo dini club',
  },
  {
    id: 'rem-17',
    category: 'tenang',
    categoryLabel: 'Tenangin Pikiran',
    text: 'Nggak semua hal yang ada di kepalamu sekarang harus diselesaikan malam ini. Kasih dirimu ruang buat bernapas.',
    signatureNote: 'Satu hal di satu waktu',
  },
  {
    id: 'rem-18',
    category: 'tenang',
    categoryLabel: 'Tenangin Pikiran',
    text: 'Berhenti membandingkan progresmu sama timeline orang lain. Ritme setiap orang beda, dan kamu tetap berjalan maju.',
    signatureNote: 'Jalani sesuai porsimu',
  },
  {
    id: 'rem-19',
    category: 'tenang',
    categoryLabel: 'Tenangin Pikiran',
    text: 'Kalau hari ini kamu cuma sanggup melakukan hal kecil, itu sudah cukup banget. Jangan menyalahkan diri sendiri terus ya.',
    signatureNote: 'Sahabatmu di RuangSapa',
  },
  {
    id: 'rem-20',
    category: 'receh',
    categoryLabel: 'Pengingat Receh',
    text: 'Jangan lupa nyalain musik kesukaanmu kalau suasana hati lagi mendung, biar nggak ikutan gerimis!',
    signatureNote: 'Resep anti suntuk',
  },
];

export const AVATAR_CLICK_QUOTES: string[] = [
  'Jangan lupa minum air putih, ginjalmu butuh perhatian!',
  'Jangan begadang terus woy! Besok masih ada aktivitas.',
  'Semangat jalanin hari ini! Kamu pasti bisa ngelewatin semuanya.',
  'Udah makan belum? Jangan ditunda-tunda terus ya!',
  'Istirahat bentar nggak bikin kamu kalah kok, tarik napas dulu.',
  'Lemesin bahunya dong, jangan tegang terus di depan layar!',
  'Kalau lagi gabut atau penat, gas aja buka tab Jokes Bapak-Bapak!',
  'Makasih ya udah maafin aku yang sempat ngilang kayak ditelan bumi kemarin 😅',
  'Kalau lagi ada masalah berat, pindah ke Mode Peluk Hangat ya. Aku temenin!',
  'Jangan lupa putar lagu favoritmu biar suasana hati makin adem!',
  'Satu masalah nggak mendefinisikan seluruh hidupmu. Pelan-pelan aja!',
  'Ada cerita receh hari ini? Tumpahin aja di Pojok Curhat, nomor WA-ku udah siap kok!',
  'Inget ya, istirahat itu bagian dari produktivitas, bukan kemalasan.',
  'Kalau lagi capek sama omongan orang, tutup kuping dulu dan dengerin musik kesukaanmu.',
  'Kamu udah melakukan yang terbaik dengan apa yang kamu punya hari ini.',
  'Kedip dulu matanya, terus minum seteguk air putih. Nah cakep!',
];
