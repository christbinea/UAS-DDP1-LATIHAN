import {
  FreeResource,
  Phase,
  QuizQuestion,
  Topic,
  TopicResourceItem,
} from "../models/study.models";

export const PHASES: Phase[] = [
  {
    "id": "phase-1",
    "number": "01",
    "title": "Kontrol Alur",
    "topics": [
      {
        "id": "if-else",
        "title": "If - Else (Percabangan)",
        "boardLabel": "If - else",
        "desc": "Mengatur alur eksekusi program berdasarkan kondisi boolean (True/False). Di UAS, konsep ini sering digabungkan dengan tracing kode, validasi input, dan kondisi bertingkat (nested if).",
        "subtopics": [
          "Struktur if, elif, dan else beserta urutan evaluasinya",
          "Operator perbandingan (==, !=, <, <=, >, >=) & logika (and, or, not)",
          "Short-circuit evaluation & nilai Truthy/Falsy (0, \"\", [], None)",
          "Nested if vs rangkaian elif"
        ],
        "tips": [
          "Perhatikan bedanya dua blok `if` terpisah dengan `if ... elif`: pada `elif`, cabang bawah tidak dieksekusi jika cabang atas sudah True.",
          "Prioritas operator: `not` dievaluasi lebih dulu dari `and`, lalu `or`.",
          "Di Python, `if x:` bernilai False untuk `0`, `\"\"`, `[]`, `{}`, `set()`, dan `None`."
        ],
        "code": "nilai = 82\nhadir = True\n\nif nilai >= 85 and hadir:\n    grade = \"A\"\nelif nilai >= 75 and hadir:\n    grade = \"B\"\nelif nilai >= 60:\n    grade = \"C\"\nelse:\n    grade = \"D\"\n\nprint(f\"Grade akhir: {grade}\")  # Grade akhir: B"
      },
      {
        "id": "iterasi",
        "title": "Iterasi (Perulangan)",
        "boardLabel": "Iterasi",
        "desc": "Menjalankan blok kode berulang kali menggunakan `for` (jumlah iterasi terukur atau menelusuri iterable) maupun `while` (berhenti saat kondisi menjadi False).",
        "subtopics": [
          "for loop dengan range(start, stop, step) dan iterasi langsung elemen",
          "while loop, variabel kontrol, dan pencegahan infinite loop",
          "Kontrol alur loop: break, continue, serta else pada loop",
          "Nested loop (pola, matriks 2D, kombinasi pasangan)"
        ],
        "tips": [
          "Batas akhir `range(start, stop)` bersifat eksklusif: `range(1, 5)` menghasilkan `1, 2, 3, 4`.",
          "Jangan menghapus elemen list sambil melakukan iterasi langsung atas list tersebut.",
          "Saat tracing nested loop, buat tabel kecil berisi nilai `i`, `j`, dan output per iterasi."
        ],
        "code": "matriks = [[1, 2, 3], [4, -1, 6]]\n\nfor baris in matriks:\n    for angka in baris:\n        if angka < 0:\n            continue\n        print(angka, end=\" \")\n    print()"
      }
    ]
  },
  {
    "id": "phase-2",
    "number": "02",
    "title": "Struktur Data",
    "topics": [
      {
        "id": "string",
        "title": "String & Immutability",
        "boardLabel": "String (a->'abc', b->'fbc')",
        "desc": "Urutan karakter yang bersifat immutable (tidak bisa diubah langsung per indeks). Contoh di papan tulis (`a -> \"abc\"`, `b -> \"fbc\"`) menegaskan bahwa mengubah karakter menghasilkan objek string baru.",
        "subtopics": [
          "Indexing positif/negatif dan slicing s[start:stop:step]",
          "Immutability: mengapa s[0] = \"f\" memicu TypeError",
          "Method penting: .split(), .join(), .strip(), .replace(), .lower(), .find()",
          "String formatting dengan f-string dan perbandingan leksikografis"
        ],
        "tips": [
          "Jika `a = \"abc\"`, membuat `b = \"f\" + a[1:]` menghasilkan objek baru `\"fbc\"` sementara `a` tetap `\"abc\"`.",
          "Method string mengembalikan string baru, bukan mengubah string asli (`s = s.strip()`).",
          "Slicing tidak melempar IndexError meski batasnya melebihi panjang string."
        ],
        "code": "a = \"abc\"\n# a[0] = \"f\"  -> TypeError! String bersifat immutable\nb = \"f\" + a[1:]\n\nprint(a)  # 'abc'\nprint(b)  # 'fbc'\n\nkata = \"  belajar,python,uas  \".strip().split(\",\")\nprint(\" - \".join(kata))"
      },
      {
        "id": "list",
        "title": "List (Mutable Sequence)",
        "boardLabel": "List",
        "desc": "Koleksi terurut yang mutable (bisa ditambah, diubah, atau dihapus). Sering muncul dalam soal aliasing referensi dan pemrosesan data bersarang.",
        "subtopics": [
          "Operasi: .append(), .extend(), .insert(), .pop(), .remove()",
          "Aliasing (b = a) vs Shallow Copy (b = a[:], a.copy()) vs Deep Copy",
          "Sorting: list.sort() (in-place, return None) vs sorted(list)",
          "List comprehension untuk transformasi & filter ringkas"
        ],
        "tips": [
          "`x = my_list.append(5)` atau `x = my_list.sort()` membuat `x` bernilai `None`.",
          "Jika `b = a` pada list, mengubah `b[0] = 99` ikut mengubah `a[0]` karena referensi objeknya sama.",
          "Bedakan `.append([1, 2])` (1 elemen berupa list) dengan `.extend([1, 2])` (menambah elemen satu per satu)."
        ],
        "code": "a = [10, 20, 30]\nalias = a\nsalinan = a.copy()\n\nalias.append(40)\nprint(a)        # [10, 20, 30, 40]\nprint(salinan)  # [10, 20, 30]\n\ngenap = [x * 2 for x in a if x >= 20]"
      },
      {
        "id": "tuple",
        "title": "Tuple (Immutable Sequence)",
        "boardLabel": "Tuple",
        "desc": "Koleksi terurut seperti list, tetapi bersifat immutable. Cocok untuk data tetap, multiple return value fungsi, serta key pada dictionary.",
        "subtopics": [
          "Pembuatan tuple, termasuk tuple 1 elemen wajib koma: (5,)",
          "Tuple packing & unpacking: x, y = (10, 20)",
          "Immutability tuple vs elemen mutable di dalam tuple",
          "Penggunaan tuple sebagai key dictionary (hashable)"
        ],
        "tips": [
          "`(5)` adalah integer, bukan tuple. Tuple 1 elemen harus ditulis `(5,)`.",
          "Jika di dalam tuple ada list `t = (1, [2, 3])`, isi list tersebut tetap bisa diubah lewat `t[1].append(4)`."
        ],
        "code": "titik = (3, 4)\nx, y = titik\n\nsatu_elemen = (\"python\",)\nprint(type(satu_elemen))  # <class 'tuple'>\n\ndef min_max(data):\n    return min(data), max(data)"
      },
      {
        "id": "dictionary",
        "title": "Dictionary (Key-Value Map)",
        "boardLabel": "Dictionary",
        "desc": "Struktur data pemetaan pasangan `key: value` dengan pencarian cepat O(1). Key harus unik dan bersifat immutable/hashable.",
        "subtopics": [
          "Akses aman dengan .get(key, default) vs bracket d[key]",
          "Menambah, memperbarui, dan menghapus pasangan (.pop(), del)",
          "Iterasi menggunakan .keys(), .values(), dan .items()",
          "Pola frekuensi/counting & nested dictionary"
        ],
        "tips": [
          "Mengakses `d[\"tidak_ada\"]` memicu `KeyError`, sedangkan `d.get(\"tidak_ada\", 0)` mengembalikan `0`.",
          "List dan Set tidak bisa dijadikan key dictionary karena mutable.",
          "`for k in my_dict:` secara default hanya mengiterasi key, bukan value."
        ],
        "code": "nilai = {\"Ani\": 90, \"Budi\": 82}\nnilai[\"Citra\"] = 95\n\nkata = [\"a\", \"b\", \"a\", \"c\", \"a\"]\nhitung = {}\nfor k in kata:\n    hitung[k] = hitung.get(k, 0) + 1\n\nfor nama, skor in nilai.items():\n    print(f\"{nama}: {skor}\")"
      },
      {
        "id": "set",
        "title": "Set (Himpunan Unik)",
        "boardLabel": "Set",
        "desc": "Koleksi tak terurut yang otomatis menghilangkan duplikat dan mendukung operasi himpunan matematika secara langsung.",
        "subtopics": [
          "Pembuatan set kosong wajib set() (bukan {}, karena {} adalah dict)",
          "Modifikasi: .add(), .remove() vs .discard()",
          "Operasi: Union (|), Intersection (&), Difference (-), SymDiff (^)",
          "Menghapus duplikat dari list & pengecekan keanggotaan (in)"
        ],
        "tips": [
          "`s = {}` membuat dictionary kosong, bukan set. Gunakan `s = set()`.",
          "Set tidak mendukung indexing (`s[0]` memicu `TypeError`).",
          "`.remove(x)` error jika `x` tidak ada; `.discard(x)` aman tanpa error."
        ],
        "code": "kelas_a = {\"Ani\", \"Budi\", \"Citra\"}\nkelas_b = {\"Budi\", \"Doni\", \"Eka\"}\n\nprint(kelas_a | kelas_b)  # Union\nprint(kelas_a & kelas_b)  # Intersection: {'Budi'}\nprint(kelas_a - kelas_b)  # Difference: {'Ani', 'Citra'}\nprint(kelas_a ^ kelas_b)  # Symmetric difference"
      }
    ]
  },
  {
    "id": "phase-3",
    "number": "03",
    "title": "Function & Rekursif",
    "topics": [
      {
        "id": "function",
        "title": "Function (Fungsi)",
        "boardLabel": "Function",
        "desc": "Blok kode modular yang menerima parameter dan mengembalikan nilai (`return`). Di UAS, sering diuji scope variabel dan efek samping terhadap parameter mutable.",
        "subtopics": [
          "Definisi def, parameter posisional, keyword, dan default argument",
          "Perbedaan return vs print",
          "Variable Scope: Local vs Global (LEGB rule)",
          "Efek samping fungsi pada argumen mutable vs immutable"
        ],
        "tips": [
          "Fungsi tanpa `return` otomatis mengembalikan `None`.",
          "Mengubah isi list di dalam fungsi (`lst.append(1)`) memengaruhi list asli; reassignment (`lst = [1, 2]`) hanya mengubah variabel lokal.",
          "Hindari default parameter mutable seperti `def f(a=[]):`."
        ],
        "code": "def hitung_rata(daftar_nilai, pembulatan=2):\n    if not daftar_nilai:\n        return 0\n    rata = sum(daftar_nilai) / len(daftar_nilai)\n    return round(rata, pembulatan)\n\nprint(hitung_rata([80, 85, 92]))  # 85.67"
      },
      {
        "id": "rekursif",
        "title": "Rekursif (Recursion)",
        "boardLabel": "Rekursif",
        "desc": "Fungsi yang memanggil dirinya sendiri untuk memecah masalah menjadi sub-masalah lebih kecil hingga mencapai kondisi berhenti (base case).",
        "subtopics": [
          "Base Case (kondisi berhenti) & Recursive Case",
          "Tracing Call Stack (urutan pemanggilan & nilai balik)",
          "Rekursi pada angka (faktorial, pangkat, Fibonacci, FPB)",
          "Rekursi pada struktur data (string, nested list)"
        ],
        "tips": [
          "Tanpa base case yang tercapai, muncul `RecursionError: maximum recursion depth exceeded`.",
          "Saat tracing, gambar tumpukan pemanggilan dari atas ke bawah, lalu substitusikan hasil dari bawah ke atas.",
          "Posisi `print()` sebelum vs sesudah panggilan rekursif membalik urutan output."
        ],
        "code": "def jumlah_nested(data):\n    total = 0\n    for item in data:\n        if isinstance(item, list):\n            total += jumlah_nested(item)\n        else:\n            total += item\n    return total\n\nprint(jumlah_nested([1, [2, [3, 4]], 5]))  # 15"
      }
    ]
  },
  {
    "id": "phase-4",
    "number": "04",
    "title": "Files & Exception Handling",
    "topics": [
      {
        "id": "files-non-binary",
        "title": "Files: Non-Binary (Text)",
        "boardLabel": "non binary ('w','r','a+')",
        "desc": "Membaca dan menulis file teks biasa (`.txt`, `.csv`) menggunakan `open()` dengan mode akses yang sesuai.",
        "subtopics": [
          "Mode dasar: 'r' (baca), 'w' (tulis/timpa), 'a' (tambah)",
          "Mode baca-tulis: 'r+', 'w+', 'a+' serta posisi pointer (.seek())",
          "Context manager `with open(...) as f:`",
          "Metode: .read(), .readline(), .readlines(), .write(), .writelines()"
        ],
        "tips": [
          "Mode `'w'` menghapus seluruh isi file lama jika file sudah ada. Gunakan `'a'` atau `'a+'` untuk menambah.",
          "Pada mode `'a+'`, pointer awal berada di akhir file; panggil `f.seek(0)` sebelum membaca.",
          "Bersihkan karakter newline `\\n` di akhir baris dengan `.strip()`."
        ],
        "code": "with open(\"catatan.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Baris pertama\\n\")\n\nwith open(\"catatan.txt\", \"a+\", encoding=\"utf-8\") as f:\n    f.write(\"Baris kedua\\n\")\n    f.seek(0)\n    for baris in f:\n        print(baris.strip())"
      },
      {
        "id": "files-binary",
        "title": "Files: Binary Files",
        "boardLabel": "binary files ('wb','rb')",
        "desc": "Membaca dan menulis data dalam bentuk byte mentah (`bytes`) untuk file non-teks atau serialisasi objek Python dengan modul `pickle`.",
        "subtopics": [
          "Mode biner: 'rb' (read binary) dan 'wb' (write binary)",
          "Perbedaan `str` vs `bytes` (b\"halo\" atau .encode())",
          "Serialisasi objek Python dengan pickle.dump() & pickle.load()",
          "Menyalin file biner tanpa encoding teks"
        ],
        "tips": [
          "Pada mode `'wb'`, menulis `str` biasa memicu `TypeError`; harus berupa `bytes`.",
          "Jangan sertakan parameter `encoding=` pada mode biner (`rb`/`wb`).",
          "`pickle.dump` dan `pickle.load` wajib menggunakan mode biner."
        ],
        "code": "import pickle\n\ndata_mhs = {\"nama\": \"Raka\", \"nilai\": [88, 92, 95]}\n\nwith open(\"data.bin\", \"wb\") as f:\n    pickle.dump(data_mhs, f)\n\nwith open(\"data.bin\", \"rb\") as f:\n    hasil = pickle.load(f)\n    print(hasil[\"nama\"], hasil[\"nilai\"])"
      },
      {
        "id": "exception-handling",
        "title": "Exception Handling",
        "boardLabel": "Exception Handling",
        "desc": "Menangkap dan menangani error saat runtime agar program tidak langsung crash.",
        "subtopics": [
          "Struktur lengkap: try, except, else, dan finally",
          "Exception umum: ValueError, ZeroDivisionError, FileNotFoundError, TypeError, IndexError, KeyError",
          "Urutan multiple except dari spesifik ke umum (Exception)",
          "Melempar exception manual dengan `raise`"
        ],
        "tips": [
          "Blok `else` hanya berjalan jika `try` tidak memicu error sama sekali.",
          "Blok `finally` selalu dieksekusi, baik terjadi error, tidak ada error, maupun ada `return`.",
          "Letakkan `except Exception:` di urutan paling bawah."
        ],
        "code": "def bagi_aman(a, b):\n    try:\n        hasil = float(a) / float(b)\n    except ValueError:\n        print(\"Input harus angka\")\n    except ZeroDivisionError:\n        print(\"Pembagi tidak boleh nol\")\n    else:\n        return hasil\n    finally:\n        print(\"Selesai\")"
      }
    ]
  },
  {
    "id": "phase-5",
    "number": "05",
    "title": "Object-Oriented Programming (OOP)",
    "topics": [
      {
        "id": "oop-class-subclass",
        "title": "Class, Subclass & Inheritance",
        "boardLabel": "class, subclass",
        "desc": "Membuat blueprint objek (`class`) dan menurunkan sifat/perilakunya ke kelas turunan (`subclass`).",
        "subtopics": [
          "Definisi class, pembuatan instance, dan parameter self",
          "Inheritance: class SubClass(SuperClass) dan super()",
          "Pengecekan relasi dengan isinstance() & issubclass()",
          "Polimorfisme antar subclass"
        ],
        "tips": [
          "Panggil `super().__init__(...)` di konstruktor subclass agar atribut superclass ikut terinisialisasi.",
          "Setiap method instance wajib memiliki `self` sebagai parameter pertama.",
          "`isinstance(obj_sub, SuperClass)` bernilai `True`."
        ],
        "code": "class Hewan:\n    def __init__(self, nama):\n        self.nama = nama\n\n    def suara(self):\n        return \"...\"\n\nclass Kucing(Hewan):\n    def __init__(self, nama, warna):\n        super().__init__(nama)\n        self.warna = warna"
      },
      {
        "id": "oop-overriding",
        "title": "Overriding Method & __str__",
        "boardLabel": "overriding: __str__, redefine",
        "desc": "Mendefinisikan ulang method yang diwarisi dari superclass pada subclass, termasuk `__str__` untuk representasi teks saat `print()`.",
        "subtopics": [
          "Redefine method superclass pada subclass",
          "Memperluas method induk lewat super().nama_method()",
          "Override __str__(self) untuk output print(obj)",
          "Perbedaan __str__ vs __repr__"
        ],
        "tips": [
          "`__str__(self)` wajib mengembalikan string (`return \"...\"`), bukan melakukan `print()`.",
          "Python menjalankan versi subclass jika method didefinisikan ulang pada subclass."
        ],
        "code": "class Kucing(Hewan):\n    def suara(self):\n        return \"Meong!\"\n\n    def __str__(self):\n        return f\"Kucing bernama {self.nama}\"\n\nk = Kucing(\"Mochi\")\nprint(k)"
      },
      {
        "id": "oop-constructor",
        "title": "Constructor (__init__)",
        "boardLabel": "constructor",
        "desc": "Method khusus `__init__(self, ...)` yang otomatis berjalan saat objek dibuat untuk inisialisasi atribut awal.",
        "subtopics": [
          "Sintaks __init__ (dua underscore di kiri dan kanan)",
          "Parameter wajib vs default parameter",
          "Validasi data awal di dalam constructor",
          "Inisialisasi atribut mutable unik per objek"
        ],
        "tips": [
          "Pastikan dua underscore (`__init__`), bukan satu (`_init_`).",
          "`__init__` tidak boleh mengembalikan nilai selain `None`.",
          "Inisialisasi list kosong milik tiap objek harus di dalam `__init__` (`self.items = []`)."
        ],
        "code": "class Rekening:\n    def __init__(self, pemilik, saldo_awal=0):\n        if saldo_awal < 0:\n            raise ValueError(\"Saldo tidak boleh negatif\")\n        self.pemilik = pemilik\n        self.saldo = saldo_awal\n        self.riwayat = []"
      },
      {
        "id": "oop-attributes",
        "title": "Instance Attribute vs Class Attribute",
        "boardLabel": "instance att, class att",
        "desc": "Membedakan atribut milik masing-masing objek (`instance attribute`) dengan atribut bersama milik kelas (`class attribute`).",
        "subtopics": [
          "Instance attribute didefinisikan lewat self.nama di __init__",
          "Class attribute didefinisikan langsung di body class",
          "Aturan pencarian atribut & shadowing",
          "Mengubah class attribute via ClassName.attr vs self.attr"
        ],
        "tips": [
          "`obj.class_attr = baru` tidak mengubah class attribute, melainkan membuat instance attribute baru pada `obj` (shadowing).",
          "Untuk mengubah class attribute secara global, akses lewat nama kelasnya: `Mahasiswa.jumlah += 1`."
        ],
        "code": "class Mahasiswa:\n    jumlah_mhs = 0\n\n    def __init__(self, nama):\n        self.nama = nama\n        Mahasiswa.jumlah_mhs += 1\n\nm1 = Mahasiswa(\"Dina\")\nm2 = Mahasiswa(\"Rafi\")\nprint(Mahasiswa.jumlah_mhs)  # 2"
      },
      {
        "id": "oop-encapsulation",
        "title": "Private & Public Attribute",
        "boardLabel": "private, public att",
        "desc": "Mengontrol aksesibilitas atribut (enkapsulasi) menggunakan konvensi penamaan underscore di Python.",
        "subtopics": [
          "Public attribute (self.nama)",
          "Protected convention (self._nama)",
          "Private attribute (self.__nama) & name mangling",
          "Akses melalui Getter & Setter"
        ],
        "tips": [
          "Mengakses `obj.__saldo` dari luar class memicu `AttributeError` karena name mangling (`_NamaClass__saldo`).",
          "Gunakan getter/setter atau `@property` untuk validasi data private."
        ],
        "code": "class Dompet:\n    def __init__(self, pemilik, saldo):\n        self.pemilik = pemilik\n        self.__saldo = saldo\n\n    def get_saldo(self):\n        return self.__saldo\n\n    def setor(self, jumlah):\n        if jumlah > 0:\n            self.__saldo += jumlah"
      },
      {
        "id": "oop-operator-overloading",
        "title": "Operator Overloading",
        "boardLabel": "__add__, __sub__, dll",
        "desc": "Memberikan perilaku khusus pada operator bawaan Python (`+`, `-`, `*`, `==`, `<`) untuk objek buatan sendiri.",
        "subtopics": [
          "Aritmetika: __add__ (+), __sub__ (-), __mul__ (*), __truediv__ (/)",
          "Perbandingan: __eq__ (==), __lt__ (<), __le__ (<=), __gt__ (>)",
          "Special method lain: __len__, __contains__",
          "Mengembalikan objek baru tanpa merusak operand asli"
        ],
        "tips": [
          "`__add__(self, other)` sebaiknya me-return objek baru agar `v1 + v2` tidak mengubah nilai `v1`.",
          "Gunakan `isinstance` jika `other` bisa bertipe angka atau objek class lain."
        ],
        "code": "class Vektor:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        return Vektor(self.x + other.x, self.y + other.y)\n\n    def __sub__(self, other):\n        return Vektor(self.x - other.x, self.y - other.y)\n\n    def __str__(self):\n        return f\"({self.x}, {self.y})\""
      }
    ]
  },
  {
    "id": "phase-6",
    "number": "06",
    "title": "GUI (Tkinter)",
    "topics": [
      {
        "id": "gui-widgets",
        "title": "Widget: Label, Entry, Button",
        "boardLabel": "Entry, Label, Button",
        "desc": "Komponen utama Tkinter untuk menampilkan teks (`Label`), menerima input (`Entry`), dan tombol aksi (`Button`).",
        "subtopics": [
          "Jendela utama root = tk.Tk() dan root.mainloop()",
          "Label dan pembaruan teks via .config(text=...)",
          "Entry: .get() dan .delete(0, tk.END)",
          "Tata letak dengan .pack() atau .grid(row=..., column=...)"
        ],
        "tips": [
          "Jangan mencampur `.pack()` dan `.grid()` di dalam satu container yang sama.",
          "Pisahkan pembuatan widget dan `.pack()` di dua baris: `entry = tk.Entry(root).pack()` menghasilkan `None`."
        ],
        "code": "import tkinter as tk\n\nroot = tk.Tk()\nroot.title(\"Aplikasi Sapa\")\n\nlbl_info = tk.Label(root, text=\"Masukkan namamu:\")\nlbl_info.pack(pady=4)\n\nentry_nama = tk.Entry(root)\nentry_nama.pack(pady=4)\n\nlbl_hasil = tk.Label(root, text=\"\")\nlbl_hasil.pack(pady=4)"
      },
      {
        "id": "gui-event-driven",
        "title": "Event-Driven Programming (command)",
        "boardLabel": "event driven -> command",
        "desc": "Paradigma di mana eksekusi program dipicu oleh aksi pengguna. Pada `Button`, fungsi callback dihubungkan melalui parameter `command`.",
        "subtopics": [
          "Event loop (mainloop()) menunggu interaksi pengguna",
          "Menghubungkan callback: command=nama_fungsi (tanpa kurung)",
          "Mengirim argumen dengan lambda: fungsi(arg)",
          "Integrasi OOP + Tkinter"
        ],
        "tips": [
          "Jangan tulis `command=sapa()` dengan tanda kurung karena fungsi langsung berjalan saat tombol dibuat, bukan saat diklik.",
          "Bungkus dengan `lambda` jika callback membutuhkan argumen.",
          "Hasil `entry.get()` selalu bertipe `str`; konversi dengan `int()`/`float()` jika perlu dihitung."
        ],
        "code": "def sapa():\n    nama = entry_nama.get().strip()\n    lbl_hasil.config(text=f\"Halo, {nama}!\" if nama else \"Isi nama dulu.\")\n\nbtn = tk.Button(root, text=\"Sapa\", command=sapa)\nbtn.pack(pady=6)\n\nroot.mainloop()"
      }
    ]
  }
];

export const ALL_TOPICS: (Topic & { phaseNumber: string; phaseTitle: string })[] = PHASES.flatMap(
  (p) => p.topics.map((t) => ({ ...t, phaseNumber: p.number, phaseTitle: p.title }))
);

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    "topicId": "if-else",
    "topic": "If - Else",
    "subtopic": "Struktur if, elif, else",
    "question": "Apa output dari kode berikut?\n\nx = 15\nif x > 10:\n    print('A')\nelif x > 5:\n    print('B')\nelse:\n    print('C')",
    "options": [
      "A",
      "A dan B",
      "B",
      "A, B, dan C"
    ],
    "answer": 0,
    "explanation": "Karena kondisi `x > 10` sudah True, cabang `elif` dan `else` tidak dievaluasi lagi. Output hanya `A`."
  },
  {
    "topicId": "if-else",
    "topic": "If - Else",
    "subtopic": "Operator perbandingan & logika",
    "question": "Apa hasil evaluasi ekspresi Python berikut?\n\nTrue or False and False",
    "options": [
      "True",
      "False",
      "None",
      "SyntaxError"
    ],
    "answer": 0,
    "explanation": "Prioritas `and` lebih tinggi daripada `or`, sehingga dibaca `True or (False and False)` -> `True or False` -> `True`."
  },
  {
    "topicId": "if-else",
    "topic": "If - Else",
    "subtopic": "Short-circuit & Truthy/Falsy",
    "question": "Manakah nilai berikut yang dianggap Truthy (bernilai benar di dalam `if x:`)?",
    "options": [
      "0",
      "\"\"",
      "[0]",
      "None"
    ],
    "answer": 2,
    "explanation": "List `[0]` tidak kosong (panjangnya 1), sehingga bernilai Truthy. Sedangkan `0`, `\"\"`, `[]`, dan `None` semuanya Falsy."
  },
  {
    "topicId": "if-else",
    "topic": "If - Else",
    "subtopic": "Nested if vs elif",
    "question": "Apa output dari kode berikut?\n\na, b = 4, 8\nif a > 2:\n    if b < 5:\n        print('X')\n    else:\n        print('Y')\nelse:\n    print('Z')",
    "options": [
      "X",
      "Y",
      "Z",
      "Tidak ada output"
    ],
    "answer": 1,
    "explanation": "`a > 2` bernilai True, masuk ke `if` dalam. Karena `b < 5` False, cabang `else` dalam mencetak `Y`."
  },
  {
    "topicId": "iterasi",
    "topic": "Iterasi",
    "subtopic": "for loop & range()",
    "question": "Angka apa saja yang dihasilkan oleh `list(range(2, 10, 3))`?",
    "options": [
      "[2, 5, 8]",
      "[2, 5, 8, 10]",
      "[2, 3, 4, 5, 6, 7, 8, 9]",
      "[3, 6, 9]"
    ],
    "answer": 0,
    "explanation": "Mulai dari 2, naik +3 setiap langkah, dan berhenti sebelum 10: `2, 5, 8`."
  },
  {
    "topicId": "iterasi",
    "topic": "Iterasi",
    "subtopic": "while loop & kondisi berhenti",
    "question": "Berapa kali kata `Halo` dicetak?\n\ni = 1\nwhile i <= 4:\n    print('Halo')\n    i += 2",
    "options": [
      "1 kali",
      "2 kali",
      "3 kali",
      "4 kali"
    ],
    "answer": 1,
    "explanation": "Iterasi terjadi saat `i = 1` dan `i = 3`. Setelah itu `i` menjadi 5 sehingga kondisi `i <= 4` False. Total 2 kali."
  },
  {
    "topicId": "iterasi",
    "topic": "Iterasi",
    "subtopic": "break, continue & loop-else",
    "question": "Apa output dari kode berikut?\n\nfor i in range(4):\n    if i == 2:\n        continue\n    print(i, end=' ')",
    "options": [
      "0 1",
      "0 1 3",
      "0 1 2 3",
      "0 2 3"
    ],
    "answer": 1,
    "explanation": "`continue` melewatkan sisa iterasi saat `i == 2` lalu lanjut ke `i == 3`, sehingga outputnya `0 1 3`."
  },
  {
    "topicId": "iterasi",
    "topic": "Iterasi",
    "subtopic": "Nested loop",
    "question": "Berapa nilai akhir `total`?\n\ntotal = 0\nfor i in range(3):\n    for j in range(2):\n        total += 1",
    "options": [
      "3",
      "5",
      "6",
      "9"
    ],
    "answer": 2,
    "explanation": "Loop luar berjalan 3 kali dan setiap kalinya loop dalam berjalan 2 kali: `3 * 2 = 6`."
  },
  {
    "topicId": "string",
    "topic": "String",
    "subtopic": "Indexing & slicing",
    "question": "Apa hasil dari `'PYTHON'[1:5:2]`?",
    "options": [
      "'YH'",
      "'YTO'",
      "'PT'",
      "'YO'"
    ],
    "answer": 0,
    "explanation": "Indeks 1 adalah `'Y'`, loncat +2 ke indeks 3 yaitu `'H'`, indeks 5 di luar batas stop. Hasil: `'YH'`."
  },
  {
    "topicId": "string",
    "topic": "String",
    "subtopic": "String immutability",
    "question": "Apa yang terjadi saat menjalankan kode berikut?\n\na = 'abc'\na[0] = 'f'",
    "options": [
      "a menjadi 'fbc'",
      "Muncul TypeError",
      "Muncul IndexError",
      "a tetap 'abc' tanpa error"
    ],
    "answer": 1,
    "explanation": "String bersifat immutable sehingga item assignment `a[0] = 'f'` memicu `TypeError`. Untuk membuat `'fbc'`, gunakan `b = 'f' + a[1:]`."
  },
  {
    "topicId": "string",
    "topic": "String",
    "subtopic": "String methods (.split, .join, .strip)",
    "question": "Apa hasil dari `'-'.join('a b c'.split())`?",
    "options": [
      "'a-b-c'",
      "'a - b - c'",
      "['a', 'b', 'c']",
      "'abc'"
    ],
    "answer": 0,
    "explanation": "`.split()` memecah menjadi `['a', 'b', 'c']`, lalu `'-'.join(...)` menggabungkannya dengan pemisah `'-'` menjadi `'a-b-c'`."
  },
  {
    "topicId": "string",
    "topic": "String",
    "subtopic": "Formatting & perbandingan string",
    "question": "Apa nilai dari `'apel' < 'pisang'` di Python?",
    "options": [
      "True",
      "False",
      "TypeError",
      "None"
    ],
    "answer": 0,
    "explanation": "Perbandingan string dilakukan secara leksikografis (urutan kode Unicode/alfabet): `'a' < 'p'` bernilai `True`."
  },
  {
    "topicId": "list",
    "topic": "List",
    "subtopic": "append vs extend",
    "question": "Apa isi `x` setelah kode berikut?\n\nx = [1, 2]\nx.append([3, 4])",
    "options": [
      "[1, 2, 3, 4]",
      "[1, 2, [3, 4]]",
      "[[1, 2], [3, 4]]",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "`.append([3, 4])` menambahkan satu elemen berupa list `[3, 4]`. Gunakan `.extend([3, 4])` agar hasilnya `[1, 2, 3, 4]`."
  },
  {
    "topicId": "list",
    "topic": "List",
    "subtopic": "Aliasing vs Copy",
    "question": "Apa output dari kode berikut?\n\na = [1, 2, 3]\nb = a\nb[0] = 99\nprint(a[0])",
    "options": [
      "1",
      "99",
      "0",
      "Error"
    ],
    "answer": 1,
    "explanation": "`b = a` membuat alias yang menunjuk ke objek list yang sama di memori, sehingga perubahan `b[0]` ikut mengubah `a[0]`."
  },
  {
    "topicId": "list",
    "topic": "List",
    "subtopic": "list.sort() vs sorted()",
    "question": "Apa nilai `y` setelah menjalankan:\n\nx = [3, 1, 2]\ny = x.sort()",
    "options": [
      "[1, 2, 3]",
      "[3, 1, 2]",
      "None",
      "True"
    ],
    "answer": 2,
    "explanation": "`x.sort()` mengurutkan `x` secara in-place dan selalu mengembalikan `None`."
  },
  {
    "topicId": "list",
    "topic": "List",
    "subtopic": "List comprehension",
    "question": "Apa hasil dari `[n * 2 for n in range(4) if n % 2 == 1]`?",
    "options": [
      "[0, 2, 4, 6]",
      "[2, 6]",
      "[1, 3]",
      "[0, 4]"
    ],
    "answer": 1,
    "explanation": "Dari `0, 1, 2, 3`, yang ganjil adalah `1` dan `3`. Dikalikan 2 menjadi `[2, 6]`."
  },
  {
    "topicId": "tuple",
    "topic": "Tuple",
    "subtopic": "Tuple 1 elemen",
    "question": "Manakah yang bertipe `tuple`?",
    "options": [
      "(5)",
      "(5,)",
      "[5]",
      "{5}"
    ],
    "answer": 1,
    "explanation": "Tuple dengan satu elemen wajib memiliki koma di akhir: `(5,)`. Tanpa koma, `(5)` hanya integer biasa."
  },
  {
    "topicId": "tuple",
    "topic": "Tuple",
    "subtopic": "Packing & unpacking",
    "question": "Apa nilai `b` setelah kode berikut?\n\na, b, c = (10, 20, 30)",
    "options": [
      "10",
      "20",
      "30",
      "(10, 20, 30)"
    ],
    "answer": 1,
    "explanation": "Tuple unpacking memetakan elemen sesuai posisi: `a=10`, `b=20`, `c=30`."
  },
  {
    "topicId": "tuple",
    "topic": "Tuple",
    "subtopic": "Elemen mutable di dalam tuple",
    "question": "Apa hasil kode berikut?\n\nt = (1, [2, 3])\nt[1].append(4)\nprint(t)",
    "options": [
      "TypeError",
      "(1, [2, 3, 4])",
      "(1, [2, 3])",
      "(1, 2, 3, 4)"
    ],
    "answer": 1,
    "explanation": "Referensi elemen tuple tidak berubah, tetapi objek list di `t[1]` bersifat mutable sehingga `.append(4)` berhasil."
  },
  {
    "topicId": "tuple",
    "topic": "Tuple",
    "subtopic": "Tuple sebagai key dictionary",
    "question": "Mengapa `(1, 2)` bisa dijadikan key pada dictionary sedangkan `[1, 2]` tidak?",
    "options": [
      "Tuple lebih cepat diakses daripada list",
      "Tuple bersifat immutable (hashable), sedangkan list mutable (unhashable)",
      "List hanya boleh berisi string",
      "Dictionary hanya menerima angka"
    ],
    "answer": 1,
    "explanation": "Key dictionary harus hashable (immutable). Tuple yang berisi elemen immutable memenuhi syarat tersebut."
  },
  {
    "topicId": "dictionary",
    "topic": "Dictionary",
    "subtopic": ".get() vs bracket d[key]",
    "question": "Apa hasil dari `{'a': 1}.get('b', 0)`?",
    "options": [
      "KeyError",
      "None",
      "0",
      "'b'"
    ],
    "answer": 2,
    "explanation": "Method `.get(key, default)` mengembalikan nilai default (`0`) jika key tidak ditemukan, tanpa memicu `KeyError`."
  },
  {
    "topicId": "dictionary",
    "topic": "Dictionary",
    "subtopic": "Tambah, ubah & hapus key",
    "question": "Apa isi `d` setelah kode berikut?\n\nd = {'a': 1, 'b': 2}\nd['a'] = 5\nd.pop('b')",
    "options": [
      "{'a': 5}",
      "{'a': 1, 'b': 2}",
      "{'a': 5, 'b': None}",
      "KeyError"
    ],
    "answer": 0,
    "explanation": "`d['a'] = 5` memperbarui nilai `'a'`, lalu `d.pop('b')` menghapus pasangan `'b': 2`."
  },
  {
    "topicId": "dictionary",
    "topic": "Dictionary",
    "subtopic": "Iterasi .keys(), .values(), .items()",
    "question": "Pada loop `for x in {'ani': 90, 'budi': 80}:`, nilai apa yang diterima variabel `x`?",
    "options": [
      "('ani', 90) lalu ('budi', 80)",
      "90 lalu 80",
      "'ani' lalu 'budi'",
      "0 lalu 1"
    ],
    "answer": 2,
    "explanation": "Iterasi langsung pada dictionary selalu menghasilkan key-nya. Gunakan `.items()` untuk pasangan `(key, value)`."
  },
  {
    "topicId": "dictionary",
    "topic": "Dictionary",
    "subtopic": "Pola counting / frekuensi",
    "question": "Apa nilai `c` setelah kode berikut?\n\nc = {}\nfor ch in 'aba':\n    c[ch] = c.get(ch, 0) + 1",
    "options": [
      "{'a': 2, 'b': 1}",
      "{'a': 1, 'b': 1}",
      "{'aba': 3}",
      "KeyError"
    ],
    "answer": 0,
    "explanation": "Karakter `'a'` muncul 2 kali dan `'b'` muncul 1 kali, sehingga `c` menjadi `{'a': 2, 'b': 1}`."
  },
  {
    "topicId": "set",
    "topic": "Set",
    "subtopic": "Membuat set kosong",
    "question": "Manakah cara yang benar untuk membuat set kosong di Python?",
    "options": [
      "s = {}",
      "s = set()",
      "s = []",
      "s = ()"
    ],
    "answer": 1,
    "explanation": "`{}` menghasilkan dictionary kosong. Set kosong wajib dibuat dengan `set()`."
  },
  {
    "topicId": "set",
    "topic": "Set",
    "subtopic": ".remove() vs .discard()",
    "question": "Apa perbedaan `s.remove(9)` dan `s.discard(9)` jika `9` tidak ada di dalam set `s`?",
    "options": [
      "Keduanya memicu KeyError",
      "remove() memicu KeyError, discard() tidak error",
      "discard() memicu KeyError, remove() tidak error",
      "Keduanya menghapus elemen acak"
    ],
    "answer": 1,
    "explanation": "`.remove()` melempar `KeyError` bila elemen tidak ditemukan, sedangkan `.discard()` tetap berjalan aman tanpa error."
  },
  {
    "topicId": "set",
    "topic": "Set",
    "subtopic": "Operasi himpunan (|, &, -, ^)",
    "question": "Apa hasil dari `{1, 2, 3} & {2, 3, 4}`?",
    "options": [
      "{1, 2, 3, 4}",
      "{2, 3}",
      "{1}",
      "{1, 4}"
    ],
    "answer": 1,
    "explanation": "Operator `&` adalah intersection (irisan), mengambil elemen yang ada di kedua set: `{2, 3}`."
  },
  {
    "topicId": "set",
    "topic": "Set",
    "subtopic": "Unik & tanpa indexing",
    "question": "Apa nilai `len(set([1, 2, 2, 3, 3, 3]))`?",
    "options": [
      "6",
      "3",
      "4",
      "TypeError"
    ],
    "answer": 1,
    "explanation": "Set otomatis membuang duplikat sehingga hanya berisi `{1, 2, 3}` dengan panjang 3."
  },
  {
    "topicId": "function",
    "topic": "Function",
    "subtopic": "Parameter & default argument",
    "question": "Apa output dari kode berikut?\n\ndef pangkat(x, n=2):\n    return x ** n\nprint(pangkat(3))",
    "options": [
      "3",
      "6",
      "9",
      "TypeError"
    ],
    "answer": 2,
    "explanation": "Karena argumen kedua tidak diberikan, `n` memakai nilai default `2`, sehingga `3 ** 2 = 9`."
  },
  {
    "topicId": "function",
    "topic": "Function",
    "subtopic": "return vs print",
    "question": "Apa nilai variabel `hasil`?\n\ndef sapa():\n    print('Hai')\nhasil = sapa()",
    "options": [
      "'Hai'",
      "None",
      "True",
      "Error"
    ],
    "answer": 1,
    "explanation": "Fungsi tanpa `return` selalu mengembalikan `None`. `print('Hai')` hanya mencetak ke layar."
  },
  {
    "topicId": "function",
    "topic": "Function",
    "subtopic": "Local vs Global scope",
    "question": "Apa output dari kode berikut?\n\nx = 10\ndef ubah():\n    x = 5\nubah()\nprint(x)",
    "options": [
      "5",
      "10",
      "15",
      "UnboundLocalError"
    ],
    "answer": 1,
    "explanation": "`x = 5` di dalam `ubah()` membuat variabel lokal baru tanpa mengubah variabel global `x` yang tetap 10."
  },
  {
    "topicId": "function",
    "topic": "Function",
    "subtopic": "Argumen mutable di fungsi",
    "question": "Apa output kode berikut?\n\ndef tambah(lst):\n    lst.append(4)\ndata = [1, 2, 3]\ntambah(data)\nprint(data)",
    "options": [
      "[1, 2, 3]",
      "[1, 2, 3, 4]",
      "[4]",
      "None"
    ],
    "answer": 1,
    "explanation": "List bersifat mutable dan diteruskan berdasarkan referensi objek, sehingga `.append(4)` memodifikasi `data` di luar fungsi."
  },
  {
    "topicId": "rekursif",
    "topic": "Rekursif",
    "subtopic": "Base case & RecursionError",
    "question": "Apa yang terjadi jika sebuah fungsi rekursif tidak pernah mencapai base case?",
    "options": [
      "Mengembalikan 0",
      "Memicu RecursionError",
      "Berhenti otomatis setelah 10 kali",
      "Memicu SyntaxError"
    ],
    "answer": 1,
    "explanation": "Tumpukan pemanggilan (call stack) melebihi batas maksimum Python dan melempar `RecursionError`."
  },
  {
    "topicId": "rekursif",
    "topic": "Rekursif",
    "subtopic": "Tracing call stack & urutan print",
    "question": "Apa output dari `f(3)`?\n\ndef f(n):\n    if n == 0: return\n    f(n - 1)\n    print(n, end=' ')",
    "options": [
      "3 2 1",
      "1 2 3",
      "0 1 2 3",
      "3 2 1 0"
    ],
    "answer": 1,
    "explanation": "Karena `print(n)` ada sesudah panggilan rekursif `f(n-1)`, pencetakan terjadi saat call stack kembali: `1 2 3`."
  },
  {
    "topicId": "rekursif",
    "topic": "Rekursif",
    "subtopic": "Rekursi numerik",
    "question": "Apa hasil dari `hitung(4)`?\n\ndef hitung(n):\n    if n <= 1: return 1\n    return n * hitung(n - 1)",
    "options": [
      "4",
      "10",
      "24",
      "16"
    ],
    "answer": 2,
    "explanation": "Ini adalah fungsi faktorial: `4 * 3 * 2 * 1 = 24`."
  },
  {
    "topicId": "rekursif",
    "topic": "Rekursif",
    "subtopic": "Rekursi pada string/list",
    "question": "Apa hasil dari `balik('abc')`?\n\ndef balik(s):\n    if len(s) <= 1: return s\n    return balik(s[1:]) + s[0]",
    "options": [
      "'abc'",
      "'cba'",
      "'bca'",
      "'a'"
    ],
    "answer": 1,
    "explanation": "`balik('abc')` -> `balik('bc') + 'a'` -> `balik('c') + 'b' + 'a'` -> `'cba'`."
  },
  {
    "topicId": "files-non-binary",
    "topic": "Files (Text)",
    "subtopic": "Mode 'r', 'w', 'a'",
    "question": "Mode file manakah yang menghapus isi file lama jika file sudah ada, lalu menulis ulang dari awal?",
    "options": [
      "'r'",
      "'a'",
      "'w'",
      "'a+'"
    ],
    "answer": 2,
    "explanation": "Mode `'w'` (write) menimpa dan mengosongkan isi file lama jika file sudah ada."
  },
  {
    "topicId": "files-non-binary",
    "topic": "Files (Text)",
    "subtopic": "Mode 'a+' & pointer .seek()",
    "question": "Setelah menulis di mode `'a+'`, mengapa `f.read()` sering mengembalikan string kosong `''`?",
    "options": [
      "Mode 'a+' tidak bisa membaca file",
      "Pointer file masih berada di akhir file, perlu `f.seek(0)` dulu",
      "File harus dibuka ulang dengan mode 'w'",
      "f.read() hanya untuk file biner"
    ],
    "answer": 1,
    "explanation": "Pada mode `'a+'`, pointer berada di akhir file setelah menulis. Panggil `f.seek(0)` untuk memindahkan pointer ke awal sebelum membaca."
  },
  {
    "topicId": "files-non-binary",
    "topic": "Files (Text)",
    "subtopic": "Context manager with open()",
    "question": "Apa keuntungan utama membuka file dengan `with open('data.txt', 'r') as f:`?",
    "options": [
      "File otomatis ditutup setelah keluar dari blok `with`, walau terjadi error",
      "File otomatis terenkripsi",
      "File tidak bisa memicu FileNotFoundError",
      "Membaca file 10x lebih cepat"
    ],
    "answer": 0,
    "explanation": "Context manager `with` menjamin `f.close()` dipanggil otomatis ketika keluar dari blok."
  },
  {
    "topicId": "files-non-binary",
    "topic": "Files (Text)",
    "subtopic": ".read() vs .readlines()",
    "question": "Apa tipe data yang dikembalikan oleh `f.readlines()`?",
    "options": [
      "str",
      "list of str (tiap elemen satu baris)",
      "tuple",
      "dict"
    ],
    "answer": 1,
    "explanation": "`.readlines()` membaca semua baris dan mengembalikannya sebagai list of strings (termasuk `\\n` di akhir baris)."
  },
  {
    "topicId": "files-binary",
    "topic": "Files (Binary)",
    "subtopic": "Mode 'rb' dan 'wb'",
    "question": "Mode pembukaan file manakah yang digunakan untuk membaca file biner?",
    "options": [
      "'r'",
      "'rb'",
      "'br+'",
      "'bin'"
    ],
    "answer": 1,
    "explanation": "`'rb'` berarti read binary, dan `'wb'` berarti write binary."
  },
  {
    "topicId": "files-binary",
    "topic": "Files (Binary)",
    "subtopic": "Tipe str vs bytes",
    "question": "Apa yang terjadi jika kita menjalankan `f.write('halo')` pada file yang dibuka dengan mode `'wb'`?",
    "options": [
      "Berhasil menulis teks 'halo'",
      "Memicu TypeError karena mode biner butuh objek `bytes`",
      "Otomatis dikonversi ke UTF-8",
      "Memicu FileNotFoundError"
    ],
    "answer": 1,
    "explanation": "Mode `'wb'` hanya menerima objek `bytes` (seperti `b'halo'` atau `'halo'.encode()`), bukan `str`."
  },
  {
    "topicId": "files-binary",
    "topic": "Files (Binary)",
    "subtopic": "Serialisasi dengan pickle",
    "question": "Fungsi modul `pickle` manakah yang dipakai untuk menyimpan objek Python ke file biner?",
    "options": [
      "pickle.write()",
      "pickle.dump()",
      "pickle.load()",
      "pickle.save()"
    ],
    "answer": 1,
    "explanation": "`pickle.dump(obj, f)` menyimpan objek ke file biner (`'wb'`), sedangkan `pickle.load(f)` membacanya kembali (`'rb'`)."
  },
  {
    "topicId": "files-binary",
    "topic": "Files (Binary)",
    "subtopic": "Parameter encoding di mode biner",
    "question": "Apa yang terjadi jika menulis `open('foto.jpg', 'rb', encoding='utf-8')`?",
    "options": [
      "File dibaca sebagai UTF-8",
      "Memicu ValueError karena mode biner tidak menerima argumen encoding",
      "Mengembalikan string kosong",
      "Berhasil tanpa masalah"
    ],
    "answer": 1,
    "explanation": "Mode biner membaca byte mentah tanpa dekode karakter, sehingga menyertakan `encoding=` memicu `ValueError`."
  },
  {
    "topicId": "exception-handling",
    "topic": "Exception Handling",
    "subtopic": "try, except, else, finally",
    "question": "Pada struktur `try ... except ... else ... finally`, kapan blok `else` dieksekusi?",
    "options": [
      "Selalu dieksekusi di akhir",
      "Hanya jika terjadi error di blok try",
      "Hanya jika TIDAK terjadi error di blok try",
      "Hanya jika ada keyword raise"
    ],
    "answer": 2,
    "explanation": "Blok `else` berjalan hanya ketika blok `try` selesai tanpa memicu exception; blok `finally` selalu berjalan."
  },
  {
    "topicId": "exception-handling",
    "topic": "Exception Handling",
    "subtopic": "Tipe exception spesifik",
    "question": "Exception apa yang muncul saat menjalankan `int('abc')`?",
    "options": [
      "TypeError",
      "ValueError",
      "KeyError",
      "NameError"
    ],
    "answer": 1,
    "explanation": "Tipe argumen sudah benar (`str`), tetapi nilainya (`'abc'`) tidak valid untuk dikonversi ke integer -> `ValueError`."
  },
  {
    "topicId": "exception-handling",
    "topic": "Exception Handling",
    "subtopic": "Urutan multiple except",
    "question": "Mengapa `except Exception:` harus diletakkan paling bawah dibanding `except ZeroDivisionError:`?",
    "options": [
      "Agar tidak terjadi SyntaxError",
      "Karena `Exception` adalah superclass sehingga akan menangkap semua error lebih dulu jika ditaruh di atas",
      "Karena Python hanya membaca except terakhir",
      "Tidak ada bedanya"
    ],
    "answer": 1,
    "explanation": "Python mencocokkan blok `except` dari atas ke bawah. Jika `except Exception:` di atas, blok spesifik di bawahnya tidak pernah tercapai."
  },
  {
    "topicId": "exception-handling",
    "topic": "Exception Handling",
    "subtopic": "Keyword raise",
    "question": "Keyword apa yang digunakan untuk memicu exception secara manual (misal saat validasi input)?",
    "options": [
      "throw",
      "raise",
      "error",
      "except"
    ],
    "answer": 1,
    "explanation": "Di Python, kita melempar exception secara manual dengan `raise ValueError('pesan')`."
  },
  {
    "topicId": "oop-class-subclass",
    "topic": "OOP: Class & Subclass",
    "subtopic": "Definisi class & parameter self",
    "question": "Apa fungsi parameter pertama `self` pada method instance di dalam sebuah class Python?",
    "options": [
      "Merujuk ke superclass",
      "Merujuk ke objek (instance) yang sedang memanggil method tersebut",
      "Menyimpan nama file Python",
      "Opsional dan boleh dihilangkan"
    ],
    "answer": 1,
    "explanation": "`self` adalah referensi ke instance objek itu sendiri agar method dapat mengakses atribut dan method miliknya."
  },
  {
    "topicId": "oop-class-subclass",
    "topic": "OOP: Class & Subclass",
    "subtopic": "Inheritance & super()",
    "question": "Bagaimana cara memanggil constructor superclass dari dalam `__init__` milik subclass?",
    "options": [
      "parent.__init__()",
      "super().__init__(...)",
      "self.super()",
      "base.__init__(self)"
    ],
    "answer": 1,
    "explanation": "`super().__init__(...)` memanggil constructor superclass tanpa perlu meneruskan `self` secara manual."
  },
  {
    "topicId": "oop-class-subclass",
    "topic": "OOP: Class & Subclass",
    "subtopic": "isinstance() & issubclass()",
    "question": "Jika `class Kucing(Hewan): pass` dan `k = Kucing()`, berapa nilai `isinstance(k, Hewan)`?",
    "options": [
      "True",
      "False",
      "None",
      "TypeError"
    ],
    "answer": 0,
    "explanation": "Objek dari subclass juga merupakan instance dari superclass-nya, sehingga `isinstance(k, Hewan)` bernilai `True`."
  },
  {
    "topicId": "oop-class-subclass",
    "topic": "OOP: Class & Subclass",
    "subtopic": "Polimorfisme antar subclass",
    "question": "Dua subclass `Anjing` dan `Kucing` sama-sama punya method `suara()`. Saat diiterasi dalam satu list dan dipanggil `h.suara()`, konsep OOP apa yang sedang diterapkan?",
    "options": [
      "Encapsulation",
      "Polimorfisme",
      "Overloading",
      "Recursion"
    ],
    "answer": 1,
    "explanation": "Polimorfisme memungkinkan objek dari kelas berbeda merespons pemanggilan method yang sama dengan perilaku masing-masing."
  },
  {
    "topicId": "oop-overriding",
    "topic": "OOP: Overriding",
    "subtopic": "Redefine method superclass",
    "question": "Jika superclass `A` punya `def info(self): return 'A'` dan subclass `B(A)` mendefinisikan `def info(self): return 'B'`, apa hasil `B().info()`?",
    "options": [
      "'A'",
      "'B'",
      "'AB'",
      "Error duplikasi method"
    ],
    "answer": 1,
    "explanation": "Subclass `B` menimpa (override) method `info` dari `A`, sehingga `B().info()` mengembalikan `'B'`."
  },
  {
    "topicId": "oop-overriding",
    "topic": "OOP: Overriding",
    "subtopic": "Memperluas method lewat super()",
    "question": "Di dalam method subclass yang meng-override `info(self)`, bagaimana cara tetap memanggil hasil `info()` milik superclass?",
    "options": [
      "self.info()",
      "super().info()",
      "override.info()",
      "A.info()"
    ],
    "answer": 1,
    "explanation": "`super().info()` memanggil implementasi superclass. Memanggil `self.info()` malah menyebabkan rekursi tak terbatas."
  },
  {
    "topicId": "oop-overriding",
    "topic": "OOP: Overriding",
    "subtopic": "Override __str__",
    "question": "Apa yang WAJIB dikembalikan (return) oleh special method `__str__(self)`?",
    "options": [
      "None (cukup pakai print di dalamnya)",
      "Sebuah objek bertipe `str`",
      "Sebuah list",
      "Sebuah boolean"
    ],
    "answer": 1,
    "explanation": "`__str__(self)` harus mengembalikan `str`. Jika hanya melakukan `print()` (mengembalikan `None`), `print(obj)` akan memicu `TypeError`."
  },
  {
    "topicId": "oop-overriding",
    "topic": "OOP: Overriding",
    "subtopic": "__str__ vs __repr__",
    "question": "Ketika sebuah objek berada di dalam list lalu kita mencetak list tersebut (`print([obj])`), method mana yang dipanggil Python?",
    "options": [
      "__str__",
      "__repr__",
      "__init__",
      "__print__"
    ],
    "answer": 1,
    "explanation": "Mencetak container seperti list selalu menggunakan `__repr__()` dari elemen-elemennya, sedangkan `print(obj)` memanggil `__str__()`."
  },
  {
    "topicId": "oop-constructor",
    "topic": "OOP: Constructor",
    "subtopic": "Sintaks __init__",
    "question": "Apa yang terjadi jika seseorang salah menulis `def _init_(self, nama):` (hanya satu underscore)?",
    "options": [
      "Tetap jalan sebagai constructor",
      "Constructor tidak terpanggil saat instansiasi, lalu memicu TypeError jika diberi argumen",
      "Memicu SyntaxError",
      "Python otomatis memperbaikinya"
    ],
    "answer": 1,
    "explanation": "Constructor Python wajib menggunakan dua underscore di kiri dan kanan (`__init__`). `_init_` dianggap method biasa."
  },
  {
    "topicId": "oop-constructor",
    "topic": "OOP: Constructor",
    "subtopic": "Default parameter di __init__",
    "question": "Pada `def __init__(self, nama, saldo=0):`, apa nilai `r.saldo` jika dibuat dengan `r = Rekening('Ali')`?",
    "options": [
      "None",
      "0",
      "TypeError",
      "'Ali'"
    ],
    "answer": 1,
    "explanation": "Karena argumen `saldo` tidak diisi, Python menggunakan nilai default `0`."
  },
  {
    "topicId": "oop-constructor",
    "topic": "OOP: Constructor",
    "subtopic": "Return value __init__",
    "question": "Apa yang terjadi jika `__init__` memiliki baris `return self.nama`?",
    "options": [
      "Instansiasi mengembalikan string nama",
      "Memicu TypeError karena __init__() harus mengembalikan None",
      "Diabaikan oleh Python",
      "Memicu ValueError"
    ],
    "answer": 1,
    "explanation": "Di Python, `__init__` hanya menginisialisasi objek dan tidak boleh mengembalikan nilai selain `None`."
  },
  {
    "topicId": "oop-constructor",
    "topic": "OOP: Constructor",
    "subtopic": "Atribut mutable per objek",
    "question": "Di mana sebaiknya atribut list kosong `riwayat = []` didefinisikan agar tiap objek punya daftar riwayat terpisah?",
    "options": [
      "Langsung di body class sebagai class attribute",
      "Di dalam `__init__` sebagai `self.riwayat = []`",
      "Di luar class sebagai variabel global",
      "Sebagai default argument `def __init__(self, riwayat=[]):`"
    ],
    "answer": 1,
    "explanation": "Meletakkan `self.riwayat = []` di dalam `__init__` memastikan setiap objek mendapatkan list baru yang terpisah."
  },
  {
    "topicId": "oop-attributes",
    "topic": "OOP: Attributes",
    "subtopic": "Instance vs Class attribute",
    "question": "Manakah pernyataan yang benar tentang class attribute?",
    "options": [
      "Didefinisikan menggunakan `self.x` di dalam `__init__`",
      "Dibagikan oleh semua instance dari class tersebut",
      "Tidak bisa diakses lewat nama class",
      "Hilang saat objek pertama selesai dibuat"
    ],
    "answer": 1,
    "explanation": "Class attribute didefinisikan di dalam body class dan dibagikan ke seluruh instance class tersebut."
  },
  {
    "topicId": "oop-attributes",
    "topic": "OOP: Attributes",
    "subtopic": "Shadowing class attribute",
    "question": "Jika `class A: x = 10`, lalu `a = A(); a.x = 20`, berapakah nilai `A.x` dan `a.x`?",
    "options": [
      "A.x = 20, a.x = 20",
      "A.x = 10, a.x = 20",
      "A.x = 10, a.x = 10",
      "AttributeError"
    ],
    "answer": 1,
    "explanation": "`a.x = 20` membuat instance attribute baru pada `a` (shadowing), sedangkan class attribute `A.x` tetap `10`."
  },
  {
    "topicId": "oop-attributes",
    "topic": "OOP: Attributes",
    "subtopic": "Counter jumlah objek",
    "question": "Bagaimana cara yang benar menaikkan class attribute `jumlah` setiap kali objek `Mhs` dibuat di `__init__`?",
    "options": [
      "self.jumlah += 1",
      "Mhs.jumlah += 1",
      "jumlah += 1",
      "super().jumlah += 1"
    ],
    "answer": 1,
    "explanation": "Menggunakan `Mhs.jumlah += 1` memperbarui class attribute bersama; `self.jumlah += 1` malah membuat instance attribute terpisah."
  },
  {
    "topicId": "oop-attributes",
    "topic": "OOP: Attributes",
    "subtopic": "Urutan pencarian atribut",
    "question": "Saat Python mengevaluasi `obj.attr`, di mana Python mencari `attr` terlebih dahulu?",
    "options": [
      "Di class dulu, baru di instance",
      "Di instance (`obj.__dict__`) dulu, baru ke class dan superclass",
      "Di variabel global dulu",
      "Acak"
    ],
    "answer": 1,
    "explanation": "Python selalu memeriksa namespace instance terlebih dahulu; jika tidak ada, barulah mencari di class lalu superclass."
  },
  {
    "topicId": "oop-encapsulation",
    "topic": "OOP: Encapsulation",
    "subtopic": "Public attribute",
    "question": "Penamaan atribut manakah yang menandakan atribut bersifat publik (bisa diakses bebas dari luar class)?",
    "options": [
      "self.nama",
      "self.__nama",
      "self._nama",
      "self.__nama__"
    ],
    "answer": 0,
    "explanation": "Atribut tanpa awalan underscore (`self.nama`) bersifat publik."
  },
  {
    "topicId": "oop-encapsulation",
    "topic": "OOP: Encapsulation",
    "subtopic": "Protected convention (_attr)",
    "question": "Apa arti satu underscore di depan nama atribut (`self._nilai`) di Python?",
    "options": [
      "Memicu AttributeError jika diakses dari luar",
      "Konvensi bahwa atribut ditujukan untuk penggunaan internal class & subclass",
      "Menjadikan atribut bertipe konstanta",
      "Menghapus atribut otomatis"
    ],
    "answer": 1,
    "explanation": "Satu underscore (`_attr`) adalah konvensi protected: tetap bisa diakses secara teknis, tetapi menandakan atribut internal."
  },
  {
    "topicId": "oop-encapsulation",
    "topic": "OOP: Encapsulation",
    "subtopic": "Private attribute & name mangling",
    "question": "Jika `class Dompet` mendefinisikan `self.__saldo = 100`, apa yang terjadi saat kita mencetak `d.__saldo` dari luar class?",
    "options": [
      "Mencetak 100",
      "Memicu AttributeError",
      "Mencetak None",
      "Mencetak 0"
    ],
    "answer": 1,
    "explanation": "Python melakukan name mangling pada `__saldo` menjadi `_Dompet__saldo`, sehingga `d.__saldo` dari luar memicu `AttributeError`."
  },
  {
    "topicId": "oop-encapsulation",
    "topic": "OOP: Encapsulation",
    "subtopic": "Getter & Setter",
    "question": "Apa tujuan utama menyediakan method setter (misal `set_saldo(val)`) untuk atribut private?",
    "options": [
      "Memperpendek jumlah baris kode",
      "Memvalidasi nilai baru sebelum disimpan agar integritas data terjaga",
      "Mengubah atribut menjadi class attribute",
      "Menghindari penggunaan __init__"
    ],
    "answer": 1,
    "explanation": "Setter memungkinkan validasi (misalnya menolak saldo negatif) sebelum mengubah nilai atribut private."
  },
  {
    "topicId": "oop-operator-overloading",
    "topic": "OOP: Operator Overloading",
    "subtopic": "Operator aritmetika (__add__, __sub__)",
    "question": "Special method manakah yang dipanggil Python saat mengevaluasi `v1 - v2`?",
    "options": [
      "__minus__",
      "__sub__",
      "__diff__",
      "__neg__"
    ],
    "answer": 1,
    "explanation": "Operator biner pengurangan `-` dipetakan ke `__sub__(self, other)`."
  },
  {
    "topicId": "oop-operator-overloading",
    "topic": "OOP: Operator Overloading",
    "subtopic": "Operator perbandingan (__eq__, __lt__)",
    "question": "Agar dua objek bisa dibandingkan dengan operator `<` (`obj1 < obj2`), method apa yang perlu diimplementasikan?",
    "options": [
      "__less__",
      "__lt__",
      "__eq__",
      "__cmp__"
    ],
    "answer": 1,
    "explanation": "Operator `<` (less than) dipetakan ke `__lt__(self, other)`, sedangkan `==` ke `__eq__(self, other)`."
  },
  {
    "topicId": "oop-operator-overloading",
    "topic": "OOP: Operator Overloading",
    "subtopic": "__len__ & __contains__",
    "question": "Special method apa yang dipanggil saat menjalankan `len(obj)`?",
    "options": [
      "__size__",
      "__count__",
      "__len__",
      "__length__"
    ],
    "answer": 2,
    "explanation": "Fungsi bawaan `len(obj)` memanggil method `__len__(self)` yang harus mengembalikan integer >= 0."
  },
  {
    "topicId": "oop-operator-overloading",
    "topic": "OOP: Operator Overloading",
    "subtopic": "Mengembalikan objek baru di __add__",
    "question": "Dalam `def __add__(self, other):` pada class `Vektor`, mengapa sebaiknya kita mengembalikan `Vektor(self.x + other.x, self.y + other.y)` daripada mengubah `self.x`?",
    "options": [
      "Agar ekspresi `v3 = v1 + v2` tidak merusak nilai asli `v1`",
      "Karena `self.x` bersifat immutable",
      "Karena Python melarang mengubah `self` di dalam method",
      "Agar `v3` bertipe tuple"
    ],
    "answer": 0,
    "explanation": "Operator `+` diharapkan menghasilkan objek baru tanpa memodifikasi operand kiri (`v1`)."
  },
  {
    "topicId": "gui-widgets",
    "topic": "GUI: Widgets",
    "subtopic": "Tk() & mainloop()",
    "question": "Apa fungsi `root.mainloop()` pada program GUI Tkinter?",
    "options": [
      "Menutup jendela aplikasi",
      "Menjalankan event loop agar jendela tetap tampil dan merespons interaksi pengguna",
      "Menghapus semua widget",
      "Mengubah ukuran font"
    ],
    "answer": 1,
    "explanation": "`mainloop()` menjaga jendela tetap aktif dan terus mendengarkan event seperti klik tombol dan input keyboard."
  },
  {
    "topicId": "gui-widgets",
    "topic": "GUI: Widgets",
    "subtopic": "Label & .config()",
    "question": "Bagaimana cara mengubah teks pada widget `lbl = tk.Label(root, text='Awal')` saat program berjalan?",
    "options": [
      "lbl.text = 'Baru'",
      "lbl.config(text='Baru')",
      "lbl.set('Baru')",
      "lbl.change('Baru')"
    ],
    "answer": 1,
    "explanation": "Method `.config(text=...)` (atau `.configure(...)`) digunakan untuk memperbarui properti widget Tkinter secara dinamis."
  },
  {
    "topicId": "gui-widgets",
    "topic": "GUI: Widgets",
    "subtopic": "Entry: .get() & .delete()",
    "question": "Tipe data apa yang selalu dikembalikan oleh `entry.get()` meskipun pengguna mengetik angka `42`?",
    "options": [
      "int",
      "float",
      "str",
      "list"
    ],
    "answer": 2,
    "explanation": "`Entry.get()` selalu mengembalikan `str` (`'42'`). Konversi dengan `int()` atau `float()` jika ingin dihitung."
  },
  {
    "topicId": "gui-widgets",
    "topic": "GUI: Widgets",
    "subtopic": "pack() vs grid()",
    "question": "Apa masalah pada baris `e = tk.Entry(root).pack()`?",
    "options": [
      "Entry tidak muncul di layar",
      "Variabel `e` bernilai `None` sehingga `e.get()` akan error",
      "Memicu SyntaxError",
      "Tidak ada masalah"
    ],
    "answer": 1,
    "explanation": "`.pack()` mengembalikan `None`. Pisahkan menjadi dua baris: `e = tk.Entry(root)` lalu `e.pack()`."
  },
  {
    "topicId": "gui-event-driven",
    "topic": "GUI: Event-Driven",
    "subtopic": "Konsep event-driven",
    "question": "Apa ciri utama pemrograman event-driven pada aplikasi GUI?",
    "options": [
      "Kode hanya dieksekusi lurus dari atas ke bawah lalu selesai",
      "Alur eksekusi fungsi dipicu oleh kejadian/interaksi pengguna seperti klik tombol",
      "Tidak boleh menggunakan function",
      "Hanya berjalan di terminal teks"
    ],
    "answer": 1,
    "explanation": "Pada event-driven programming, program menunggu event dari pengguna lalu memanggil fungsi callback yang terdaftar."
  },
  {
    "topicId": "gui-event-driven",
    "topic": "GUI: Event-Driven",
    "subtopic": "Callback command=fungsi",
    "question": "Mengapa `tk.Button(root, text='Klik', command=aksi())` salah?",
    "options": [
      "Parameter command tidak ada di Button",
      "Fungsi `aksi()` langsung dieksekusi saat tombol dibuat, bukan saat diklik",
      "Command hanya menerima angka",
      "Akan memicu IndentationError"
    ],
    "answer": 1,
    "explanation": "Tanda `()` memanggil fungsi seketika. Berikan referensi fungsinya saja: `command=aksi`."
  },
  {
    "topicId": "gui-event-driven",
    "topic": "GUI: Event-Driven",
    "subtopic": "Mengirim argumen dengan lambda",
    "question": "Bagaimana cara menghubungkan `Button` ke fungsi `tambah(5)` yang membutuhkan argumen?",
    "options": [
      "command=tambah(5)",
      "command=lambda: tambah(5)",
      "command='tambah(5)'",
      "command=tambah, args=5"
    ],
    "answer": 1,
    "explanation": "Membungkusnya dengan `lambda: tambah(5)` menunda eksekusi fungsi sampai tombol benar-benar diklik."
  },
  {
    "topicId": "gui-event-driven",
    "topic": "GUI: Event-Driven",
    "subtopic": "OOP + Tkinter",
    "question": "Jika membuat GUI di dalam class `App`, bagaimana cara menghubungkan tombol ke method `hitung(self)` milik class tersebut?",
    "options": [
      "command=hitung",
      "command=self.hitung",
      "command=App.hitung()",
      "command=self.hitung()"
    ],
    "answer": 1,
    "explanation": "Gunakan referensi bound method `command=self.hitung` (tanpa tanda kurung) agar dipanggil pada instance `self` saat tombol diklik."
  }
];

export const FREE_RESOURCES: FreeResource[] = [
  {
    "id": "freecodecamp",
    "name": "freeCodeCamp: Scientific Computing with Python",
    "category": "theory-practice",
    "categoryLabel": "Teori + Proyek",
    "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python",
    "desc": "Kurikulum interaktif langsung di browser mencakup kontrol alur, struktur data, rekursi, algoritma, hingga OOP dan enkapsulasi.",
    "bestFor": [
      "Kontrol Alur",
      "Struktur Data",
      "Rekursif",
      "OOP"
    ]
  },
  {
    "id": "pynative-exercises",
    "name": "PYnative: Tutorial & 800+ Latihan Python",
    "category": "theory-practice",
    "categoryLabel": "Teori + 800+ Soal",
    "url": "https://pynative.com/python-exercises-with-solutions/",
    "desc": "Ringkasan teori per topik disertai ratusan latihan coding, editor online, petunjuk, dan pembahasan solusi.",
    "bestFor": [
      "String",
      "List/Dict/Set",
      "File Handling",
      "OOP"
    ]
  },
  {
    "id": "exercism",
    "name": "Exercism: Python Track (146 Latihan)",
    "category": "practice",
    "categoryLabel": "Bank Soal",
    "url": "https://exercism.org/tracks/python/exercises",
    "desc": "146 latihan coding terstruktur dengan automated tests dan opsi ulasan gratis dari mentor komunitas.",
    "bestFor": [
      "Function",
      "Struktur Data",
      "Exception",
      "OOP"
    ]
  },
  {
    "id": "hackerrank",
    "name": "HackerRank: Solve Python",
    "category": "practice",
    "categoryLabel": "Bank Soal",
    "url": "https://www.hackerrank.com/domains/python",
    "desc": "Tantangan coding berjenjang dengan auto-grader untuk If-Else, Loops, Struktur Data, dan Classes.",
    "bestFor": [
      "If-Else",
      "Iterasi",
      "Struktur Data",
      "Classes"
    ]
  },
  {
    "id": "codingbat",
    "name": "CodingBat: Python Practice",
    "category": "practice",
    "categoryLabel": "Latihan Cepat",
    "url": "https://codingbat.com/python",
    "desc": "Latihan singkat di browser untuk mempertajam logika percabangan, loop, String, dan List.",
    "bestFor": [
      "If-Else",
      "Iterasi",
      "String",
      "List"
    ]
  },
  {
    "id": "w3resource-oop",
    "name": "w3resource: 55 Soal OOP Python",
    "category": "practice",
    "categoryLabel": "Bank Soal OOP",
    "url": "https://www.w3resource.com/python-exercises/oop/index.php",
    "desc": "Fokus latihan Object-Oriented Programming lengkap dengan contoh solusi dan editor online.",
    "bestFor": [
      "Class & Subclass",
      "Constructor",
      "Overriding"
    ]
  },
  {
    "id": "realpython-tkinter",
    "name": "Real Python: Tutorial GUI Tkinter",
    "category": "theory-practice",
    "categoryLabel": "Teori + Latihan GUI",
    "url": "https://realpython.com/python-gui-tkinter/",
    "desc": "Panduan lengkap Tkinter (Label, Entry, Button, pack/grid, dan event-driven programming) beserta latihan.",
    "bestFor": [
      "Label, Entry, Button",
      "Event-Driven"
    ]
  },
  {
    "id": "pythontutor",
    "name": "Python Tutor: Visualisasi Eksekusi Kode",
    "category": "visualizer",
    "categoryLabel": "Visualisasi",
    "url": "https://pythontutor.com/visualize.html",
    "desc": "Visualisasi langkah demi langkah isi memori, pointer objek, string immutability, list aliasing, dan call stack rekursif.",
    "bestFor": [
      "Tracing Kode",
      "Aliasing",
      "Rekursif",
      "OOP"
    ]
  }
];

export const TOPIC_RESOURCES: Record<string, TopicResourceItem[]> = {
  "if-else": [
    {
      "title": "CodingBat: Logic (If-Else & Boolean)",
      "type": "2 bagian",
      "links": [
        {
          "label": "Logic-1 (basic if, else, and, or, not)",
          "url": "https://codingbat.com/python/Logic-1"
        },
        {
          "label": "Logic-2 (medium boolean puzzles)",
          "url": "https://codingbat.com/python/Logic-2"
        }
      ]
    },
    {
      "title": "PYnative: 40+ Soal If-Else & Loop",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-if-else-and-for-loop-exercise-with-solutions/"
    },
    {
      "title": "freeCodeCamp: Scientific Computing with Python",
      "type": "Teori + Proyek",
      "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python"
    }
  ],
  "iterasi": [
    {
      "title": "PYnative: 40+ Soal For, While & Nested Loop",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-if-else-and-for-loop-exercise-with-solutions/"
    },
    {
      "title": "CodingBat: Warmup-2 (Loop Drills)",
      "type": "Latihan Cepat",
      "url": "https://codingbat.com/python/Warmup-2"
    },
    {
      "title": "Python Tutor: Visualisasi Step-by-Step Loop",
      "type": "Visualisasi",
      "url": "https://pythontutor.com/visualize.html"
    }
  ],
  "string": [
    {
      "title": "CodingBat: Python String",
      "type": "2 bagian",
      "links": [
        {
          "label": "String-1 (slicing, indexing, dasar)",
          "url": "https://codingbat.com/python/String-1"
        },
        {
          "label": "Warmup-2 (string dengan loop)",
          "url": "https://codingbat.com/python/Warmup-2"
        }
      ]
    },
    {
      "title": "PYnative: 35+ Soal String Python",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-string-exercise/"
    },
    {
      "title": "Python Tutor: Visualisasi String Immutability",
      "type": "Visualisasi",
      "url": "https://pythontutor.com/visualize.html"
    }
  ],
  "list": [
    {
      "title": "CodingBat: Python List",
      "type": "2 bagian",
      "links": [
        {
          "label": "List-1 (basic list, tanpa loop)",
          "url": "https://codingbat.com/python/List-1"
        },
        {
          "label": "List-2 (medium list dengan loop)",
          "url": "https://codingbat.com/python/List-2"
        }
      ]
    },
    {
      "title": "PYnative: 45 Soal List Python",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-list-exercise-with-solutions/"
    },
    {
      "title": "Python Tutor: Visualisasi Aliasing vs Copy",
      "type": "Visualisasi",
      "url": "https://pythontutor.com/visualize.html"
    }
  ],
  "tuple": [
    {
      "title": "PYnative: 30 Soal Tuple Python",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-tuple-exercise-with-solutions/"
    },
    {
      "title": "Exercism: Python Track",
      "type": "Latihan",
      "url": "https://exercism.org/tracks/python/exercises"
    }
  ],
  "dictionary": [
    {
      "title": "PYnative: 40 Soal Dictionary Python",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-dictionary-exercise-with-solutions/"
    },
    {
      "title": "Exercism: Python Track",
      "type": "Latihan",
      "url": "https://exercism.org/tracks/python/exercises"
    }
  ],
  "set": [
    {
      "title": "PYnative: 30 Soal Set & Operasi Himpunan",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-set-exercise-with-solutions/"
    },
    {
      "title": "HackerRank: Solve Python",
      "type": "Bank Soal",
      "url": "https://www.hackerrank.com/domains/python"
    }
  ],
  "function": [
    {
      "title": "PYnative: 18 Soal Functions Python",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-functions-exercise-with-solutions/"
    },
    {
      "title": "freeCodeCamp: Scientific Computing with Python",
      "type": "Teori + Proyek",
      "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python"
    },
    {
      "title": "Python Tutor: Visualisasi Scope & Frame",
      "type": "Visualisasi",
      "url": "https://pythontutor.com/visualize.html"
    }
  ],
  "rekursif": [
    {
      "title": "w3resource: 55 Soal Rekursi Python",
      "type": "Latihan + Solusi",
      "url": "https://www.w3resource.com/python-exercises/data-structures-and-algorithms/python-recursion.php"
    },
    {
      "title": "Python Tutor: Visualisasi Call Stack",
      "type": "Visualisasi",
      "url": "https://pythontutor.com/visualize.html"
    },
    {
      "title": "freeCodeCamp: Algorithms & Recursion",
      "type": "Teori + Proyek",
      "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python"
    }
  ],
  "files-non-binary": [
    {
      "title": "PYnative: 30+ Soal File Handling Python",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-file-handling-exercises/"
    },
    {
      "title": "PYnative: Tutorial Python File Handling",
      "type": "Teori",
      "url": "https://pynative.com/python/"
    }
  ],
  "files-binary": [
    {
      "title": "PYnative: 30+ Soal File Handling & I/O",
      "type": "Latihan + Solusi",
      "url": "https://pynative.com/python-file-handling-exercises/"
    },
    {
      "title": "PYnative: Tutorial Python",
      "type": "Teori",
      "url": "https://pynative.com/python/"
    }
  ],
  "exception-handling": [
    {
      "title": "PYnative & w3resource: Exceptions",
      "type": "2 bagian",
      "links": [
        {
          "label": "PYnative: Panduan try, except, else, finally",
          "url": "https://pynative.com/python-exceptions/"
        },
        {
          "label": "w3resource: 50 Soal Exception Handling",
          "url": "https://www.w3resource.com/python-exercises/python-exception-handling-exercises.php"
        }
      ]
    },
    {
      "title": "HackerRank: Exceptions Challenge",
      "type": "2 bagian",
      "links": [
        {
          "label": "Soal: Exceptions (ZeroDivision & ValueError)",
          "url": "https://www.hackerrank.com/challenges/exceptions/problem"
        },
        {
          "label": "Python Debugging Challenges",
          "url": "https://www.hackerrank.com/domains/python/py-debugging"
        }
      ]
    }
  ],
  "oop-class-subclass": [
    {
      "title": "PYnative: OOP (Teori & Latihan)",
      "type": "2 bagian",
      "links": [
        {
          "label": "Teori: Classes & Objects in Python",
          "url": "https://pynative.com/python-classes-and-objects/"
        },
        {
          "label": "Latihan: 30+ Soal OOP & Inheritance",
          "url": "https://pynative.com/python-object-oriented-programming-oop-exercise/"
        }
      ]
    },
    {
      "title": "w3resource: 55 Soal OOP Python",
      "type": "Bank Soal",
      "url": "https://www.w3resource.com/python-exercises/oop/index.php"
    },
    {
      "title": "freeCodeCamp: Classes & Objects Projects",
      "type": "Teori + Proyek",
      "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python"
    }
  ],
  "oop-overriding": [
    {
      "title": "PYnative: Overriding & __str__",
      "type": "2 bagian",
      "links": [
        {
          "label": "Polymorphism & Method Overriding",
          "url": "https://pynative.com/python-polymorphism/"
        },
        {
          "label": "Classes, Objects & __str__()",
          "url": "https://pynative.com/python-classes-and-objects/"
        }
      ]
    },
    {
      "title": "w3resource: 55 Soal OOP Python",
      "type": "Bank Soal",
      "url": "https://www.w3resource.com/python-exercises/oop/index.php"
    }
  ],
  "oop-constructor": [
    {
      "title": "PYnative: Constructors (__init__)",
      "type": "2 bagian",
      "links": [
        {
          "label": "Teori: __init__ & self Parameter",
          "url": "https://pynative.com/python-classes-and-objects/"
        },
        {
          "label": "Latihan: 30+ Soal OOP Python",
          "url": "https://pynative.com/python-object-oriented-programming-oop-exercise/"
        }
      ]
    },
    {
      "title": "w3resource: 55 Soal OOP Python",
      "type": "Bank Soal",
      "url": "https://www.w3resource.com/python-exercises/oop/index.php"
    }
  ],
  "oop-attributes": [
    {
      "title": "PYnative: Class vs Instance Attributes",
      "type": "2 bagian",
      "links": [
        {
          "label": "Teori: Class & Instance Variables",
          "url": "https://pynative.com/python-classes-and-objects/"
        },
        {
          "label": "Latihan: 30+ Soal OOP Python",
          "url": "https://pynative.com/python-object-oriented-programming-oop-exercise/"
        }
      ]
    },
    {
      "title": "Python Tutor: Visualisasi Objek & Class",
      "type": "Visualisasi",
      "url": "https://pythontutor.com/visualize.html"
    }
  ],
  "oop-encapsulation": [
    {
      "title": "PYnative: Encapsulation (Private & Public)",
      "type": "2 bagian",
      "links": [
        {
          "label": "Teori: Public, Protected, Private & Name Mangling",
          "url": "https://pynative.com/python-encapsulation/"
        },
        {
          "label": "Latihan: 30+ Soal OOP Python",
          "url": "https://pynative.com/python-object-oriented-programming-oop-exercise/"
        }
      ]
    },
    {
      "title": "freeCodeCamp: Learn Encapsulation Project",
      "type": "Teori + Proyek",
      "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python"
    }
  ],
  "oop-operator-overloading": [
    {
      "title": "PYnative: Operator Overloading (__add__, dll)",
      "type": "Teori + Contoh",
      "url": "https://pynative.com/python-polymorphism/"
    },
    {
      "title": "HackerRank: Python Classes (Complex Numbers)",
      "type": "Bank Soal",
      "url": "https://www.hackerrank.com/domains/python/py-classes"
    }
  ],
  "gui-widgets": [
    {
      "title": "Real Python: Panduan GUI Tkinter",
      "type": "Teori + Latihan",
      "url": "https://realpython.com/python-gui-tkinter/"
    },
    {
      "title": "w3resource: Latihan Tkinter (117 Soal)",
      "type": "2 bagian",
      "links": [
        {
          "label": "Tkinter Basic, Layout & Widgets",
          "url": "https://www.w3resource.com/python-exercises/tkinter/index.php"
        },
        {
          "label": "Tkinter Events & Event Handling (13 soal)",
          "url": "https://www.w3resource.com/python-exercises/tkinter/tkinter_events_and_event_handling.php"
        }
      ]
    }
  ],
  "gui-event-driven": [
    {
      "title": "w3resource: Tkinter Events & Event Handling (13 Soal)",
      "type": "Latihan + Solusi",
      "url": "https://www.w3resource.com/python-exercises/tkinter/tkinter_events_and_event_handling.php"
    },
    {
      "title": "Real Python: Event Handling & Command Tkinter",
      "type": "Teori + Latihan",
      "url": "https://realpython.com/python-gui-tkinter/"
    }
  ]
};
