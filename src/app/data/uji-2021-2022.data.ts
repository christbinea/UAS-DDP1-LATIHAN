import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2021_2022: UjiQuestion[] = [
  // =========================================================================
  // PAPER 4: UAS GANJIL 2021/2022 (26 soal)
  // =========================================================================
  {
    id: 'uas-2021-2022-q1',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 1',
    points: 2,
    type: 'single',
    topicId: 'dictionary',
    prompt: 'Apa keluaran dari potongan kode Python berikut?',
    code: `dict1 = {'One': 1, 'Two': 2, 'Three': 3}
dict2 = {'Three': 9, 'Four': 4, 'Five': 5}
dict3 = dict1.copy()
dict3.update(dict2)
for k, el in dict3.items():
    print(el, end=" ")`,
    options: [
      'a. 1 2 3 4 5',
      'b. 1 2 9 4 5',
      'c. One Two Three Four Five',
      'd. 1 2 3 9 4 5',
      'e. Error',
    ],
    answer: 1,
    explain: '`dict3.update(dict2)` menimpa nilai key yang sudah ada (`"Three": 3` → `9`) dan menambahkan key baru (`"Four": 4`, `"Five": 5`). Loop mencetak valuenya (`el`): `1 2 9 4 5`.',
  },
  {
    id: 'uas-2021-2022-q2',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 2',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2021-q2-triangle',
    prompt: 'Method Canvas pada Tkinter manakah yang digunakan untuk menggambar segitiga seperti pada ilustrasi dengan titik sudut `(10, 10)`, `(190, 90)`, dan `(30, 40)`?',
    code: `canvas.________(10, 10, 190, 90, 30, 40, fill="blue")`,
    options: [
      'a. create_triangle',
      'b. create_polygon',
      'c. create_line',
      'd. create_shape',
      'e. create_rectangle',
    ],
    answer: 1,
    explain: 'Tkinter `Canvas` tidak memiliki `create_triangle`; bentuk tertutup bersudut banyak (segitiga, segilima, dll.) digambar menggunakan `create_polygon(x1, y1, x2, y2, x3, y3, ...)`.',
  },
  {
    id: 'uas-2021-2022-q3',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 3',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Manakah pernyataan yang paling TEPAT mengenai rekursi?',
    options: [
      'a. Rekursi selalu lebih cepat dibanding iterasi.',
      'b. Rekursi selalu menggunakan memori lebih sedikit dibanding iterasi.',
      'c. Setiap fungsi rekursif tidak boleh memiliki lebih dari satu base case.',
      'd. Rekursi dapat meningkatkan code readability dalam beberapa kasus tertentu.',
      'e. Masalah yang diselesaikan secara rekursif tidak pernah dapat diselesaikan secara iteratif.',
    ],
    answer: 3,
    explain: 'Rekursi umumnya memakai lebih banyak memori (call stack) dan overhead pemanggilan fungsi, namun pada masalah alami seperti pohon/nested list/divide-and-conquer, rekursi membuat kode jauh lebih ringkas dan mudah dibaca.',
  },
  {
    id: 'uas-2021-2022-q4',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 4',
    points: 2,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt: 'Diketahui `class Vector5(list): pass` dan `v = Vector5([2] * 5)`. Manakah ekspresi berikut yang bernilai `False`?',
    options: [
      'a. isinstance(v, tuple)',
      'b. isinstance(v, list)',
      'c. isinstance(v, Vector5)',
      'd. isinstance(v, object)',
      'e. len(v) == 5',
    ],
    answer: 0,
    explain: '`Vector5` adalah subclass dari `list` (dan `object`), bukan `tuple`. Maka `isinstance(v, tuple)` bernilai `False`.',
  },
  {
    id: 'uas-2021-2022-q5',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 5',
    points: 2,
    type: 'multi',
    topicId: 'oop-attributes',
    prompt: 'Perhatikan `class Laptop` berikut. Manakah yang merupakan class variable (class attribute)?',
    code: `class Laptop:
    manufacturer = "China"

    def __init__(self, brand, ram, price, serial):
        self.brand = brand
        self.ram = ram
        self.price = price
        self.serial = serial`,
    options: [
      'a. brand',
      'b. ram',
      'c. price',
      'd. serial',
      'e. manufacturer',
    ],
    answers: [4],
    explain: '`manufacturer` didefinisikan langsung di dalam tubuh class di luar `__init__`, sehingga merupakan class variable yang dibagi oleh seluruh instance `Laptop`.',
  },
  {
    id: 'uas-2021-2022-q6',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 6',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Perhatikan fungsi rekursif `f(n)` berikut. Apabila baris 4 (`else:`) dan baris 5 (`return 1 + f(n + 1)`) DIHAPUS, apa nilai kembalian dari `f(-2)`?',
    code: `def f(n):                 # baris 1
    if n >= 0:            # baris 2
        return 0          # baris 3
    else:                 # baris 4
        return 1 + f(n+1) # baris 5
    return 4              # baris 6`,
    options: [
      'a. 0',
      'b. 2',
      'c. 4',
      'd. None',
      'e. RecursionError',
    ],
    answer: 2,
    explain: 'Setelah baris 4 dan 5 dihapus, untuk `n = -2` kondisi `n >= 0` bernilai `False`, sehingga eksekusi langsung menuju baris 6 dan mengembalikan `4`.',
  },
  {
    id: 'uas-2021-2022-q7',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 7',
    points: 2,
    type: 'single',
    topicId: 'oop-attributes',
    prompt: 'Diketahui `class MyClass` memiliki class variable `class_var = 5` dan dibuat 3 objek: `obj1`, `obj2`, `obj3`. Manakah pernyataan yang BENAR?',
    options: [
      'a. Jika obj1.class_var = 30 maka nilai class_var di obj1 adalah 30, sedangkan di object lainnya 5.',
      'b. Jika obj1.class_var = 30 maka nilai class_var di semua object ikut berubah menjadi 30.',
      'c. Jika MyClass.class_var = 30 maka nilai class_var di obj1 tetap 5 meskipun belum pernah di-assign.',
      'd. class_var tidak dapat diakses melalui instance obj1.',
      'e. Mengubah obj1.class_var akan menimbulkan AttributeError.',
    ],
    answer: 0,
    explain: 'Assignment pada instance (`obj1.class_var = 30`) menciptakan instance attribute baru pada `obj1` yang menutupi (shadowing) class attribute, tanpa mengubah `MyClass.class_var` maupun instance lainnya.',
  },
  {
    id: 'uas-2021-2022-q8',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 8',
    points: 2,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt: 'Perhatikan `class Vehicle` dan `class Car(Vehicle)` berikut. Setelah `mobil = Car("Sedan")`, apakah atribut `horsepower` terdefinisi pada objek `mobil`?',
    code: `class Vehicle:
    def __init__(self, horsepower=100):
        self.horsepower = horsepower

class Car(Vehicle):
    def __init__(self, model):
        self.model = model

mobil = Car("Sedan")`,
    options: [
      'a. Tidak; method __init__() pada Vehicle tidak pernah dipanggil.',
      'b. Ya; otomatis bernilai 100 karena pewarisan.',
      'c. Ya; bernilai None.',
      'd. Tidak; karena horsepower bersifat private.',
      'e. Program error saat membuat objek mobil.',
    ],
    answer: 0,
    explain: '`Car.__init__` meng-override `Vehicle.__init__` tanpa memanggil `super().__init__()`, sehingga `self.horsepower` tidak pernah dibuat pada `mobil`.',
  },
  {
    id: 'uas-2021-2022-q9',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 9',
    points: 2,
    type: 'single',
    topicId: 'oop-constructor',
    prompt: 'Diketahui konstruktor `def __init__(self, merk, serial_number, product_code=""):` pada `class Laptop`. Manakah cara instansiasi yang VALID?',
    options: [
      'a. Laptop("Asus")',
      'b. Laptop(self, "Asus", "123456")',
      'c. Laptop()',
      'd. Laptop("Asus", "123456")',
      'e. Laptop("Asus", "123456", "P01", "Extra")',
    ],
    answer: 3,
    explain: '`self` dikirim otomatis oleh Python, `merk` dan `serial_number` wajib diisi (2 argumen), sedangkan `product_code` memiliki nilai default `""` sehingga opsional.',
  },
  {
    id: 'uas-2021-2022-q10',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 10',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Perhatikan fungsi rekursif `h(n)` berikut. Pemanggilan manakah yang TIDAK akan mengalami `RecursionError` (infinite recursion)?',
    code: `def h(n):
    if n == 0:
        return 0
    elif n == 1:
        return 3
    else:
        return h(n - 5)`,
    options: [
      'a. h(2)',
      'b. h(3)',
      'c. h(4)',
      'd. h(7)',
      'e. h(5)',
    ],
    answer: 4,
    explain: 'Base case hanya berhenti di `n == 0` atau `n == 1`. Hanya bilangan `n >= 0` yang bersisa `0` atau `1` saat dimodulo `5` yang mencapai base case. `h(5) → h(0) → 0`. Sementara `2, 3, 4, 7` akan melompat ke bilangan negatif tanpa henti.',
  },
  {
    id: 'uas-2021-2022-q11',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 11',
    points: 2,
    type: 'single',
    topicId: 'oop-constructor',
    prompt: 'Manakah pernyataan yang SALAH tentang konsep Object-Oriented Programming (OOP) di Python?',
    options: [
      'a. Class merupakan blueprint untuk membuat objek (instance).',
      'b. Operator assignment (=) tidak digunakan untuk mendefinisikan sebuah instance variable.',
      'c. Method pada class biasanya menerima parameter pertama `self`.',
      'd. Enkapsulasi bertujuan melindungi data internal objek dari akses langsung yang tidak semestinya.',
      'e. Pewarisan memungkinkan subclass menggunakan kembali method dari superclass.',
    ],
    answer: 1,
    explain: 'Di Python, instance variable justru didefinisikan menggunakan operator assignment `=` (misal `self.nama = nama` di dalam `__init__`).',
  },
  {
    id: 'uas-2021-2022-q12',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 12',
    points: 2,
    type: 'multi',
    topicId: 'tuple',
    prompt: 'Manakah pernyataan yang BENAR mengenai tipe data `tuple` di Python?',
    options: [
      'a. Elemen tuple dapat ditambah menggunakan method .append().',
      'b. Tuple bersifat mutable sehingga elemennya dapat diubah langsung dengan t[0] = 5.',
      'c. Tuple tidak dapat digunakan sebagai key pada dictionary.',
      'd. Seperti halnya list, pada tuple juga berlaku indexing dan slicing.',
      'e. Tuple hanya boleh berisi elemen dengan tipe data yang sama.',
    ],
    answers: [3],
    explain: 'Tuple bersifat ordered dan immutable: mendukung indexing dan slicing seperti list (d), tidak memiliki `.append()`, dapat menyimpan tipe campuran, dan bisa menjadi key dictionary (jika seluruh elemennya hashable).',
  },
  {
    id: 'uas-2021-2022-q13',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 13',
    points: 2,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt: 'Diketahui `class Vector5(list): pass` dan `vec = Vector5([9, 1, 3, 4, -2])`. Statement manakah yang akan menyebabkan ERROR?',
    options: [
      'a. print(vec[0])',
      'b. print(vec[-1])',
      'c. print(vec[5])',
      'd. print(vec[1:4])',
      'e. print(len(vec))',
    ],
    answer: 2,
    explain: 'Panjang `vec` adalah 5 sehingga indeks yang valid adalah `0..4` (atau `-5..-1`). Mengakses `vec[5]` menimbulkan `IndexError: list index out of range`.',
  },
  {
    id: 'uas-2021-2022-q14',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 14',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Perhatikan fungsi rekursif `h(n)` berikut. Baris manakah yang menjadi BASE CASE?',
    code: `def h(n):                 # baris 1
    if n <= 0:            # baris 2
        return 0          # baris 3
    elif n > 1:           # baris 4
        return 1 + h(n-3) # baris 5
    else:                 # baris 6
        return 3          # baris 7`,
    options: [
      'a. Hanya baris 2',
      'b. Baris 2 & 4',
      'c. Baris 2 & 6',
      'd. Baris 4 & 6',
      'e. Hanya baris 6',
    ],
    answer: 2,
    explain: 'Cabang yang tidak memanggil fungsi `h` kembali adalah `if n <= 0:` (baris 2, return `0`) dan `else:` (baris 6, untuk `0 < n <= 1`, return `3`).',
  },
  {
    id: 'uas-2021-2022-q15',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 15',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2021-q15-signin',
    prompt: 'Perhatikan tampilan form "Sign In" pada ilustrasi (terdiri dari teks Email Address & Password, kotak input teks, dan tombol Login). Widget Tkinter apa saja yang digunakan?',
    options: [
      'a. Label, Text, Checkbutton',
      'b. Canvas, Entry, Button',
      'c. Frame, Radiobutton, Entry',
      'd. Label, Listbox, Button',
      'e. Button, Entry, Label',
    ],
    answer: 4,
    explain: 'Teks keterangan ("Email Address", "Password") menggunakan `Label`, kotak input satu baris menggunakan `Entry`, dan tombol aksi "Login" menggunakan `Button`.',
  },
  {
    id: 'uas-2021-2022-q16',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 16',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2021-q16-bakung',
    prompt: 'Pada aplikasi Tkinter "BakungLapak", menekan tombol "Beli Barang" membuka jendela sekunder baru "Beli Barang". Manakah pernyataan yang TIDAK tepat?',
    options: [
      'a. Jendela utama aplikasi dibuat menggunakan class Tk.',
      'b. Jendela sekunder "Beli Barang" sebaiknya dibuat menggunakan class Toplevel.',
      'c. Untuk membuat window "Beli Barang" membutuhkan Tk class dari Tkinter.',
      'd. Tombol pada jendela utama dapat dihubungkan ke callback pembuka jendela baru via parameter command.',
      'e. Menutup jendela utama akan menutup jendela Toplevel turunannya.',
    ],
    answer: 2,
    explain: 'Sebuah aplikasi Tkinter hanya boleh memiliki satu instance `Tk()` sebagai root window. Jendela pop-up/sekunder harus dibuat menggunakan `Toplevel()`, bukan `Tk()`.',
  },
  {
    id: 'uas-2021-2022-q17',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 17',
    points: 2,
    type: 'single',
    topicId: 'gui-event-driven',
    prompt: 'Pada Tkinter, event string apakah yang harus diisi pada `widget.bind("<____>", hello)` agar fungsi `hello` dipanggil setiap kali kursor mouse digerakkan di atas widget?',
    options: [
      'a. Button-1',
      'b. Enter',
      'c. Leave',
      'd. Motion',
      'e. Key',
    ],
    answer: 3,
    explain: '`<Motion>` memicu callback setiap kali pointer mouse berpindah di dalam area widget. `<Enter>`/`<Leave>` hanya saat masuk/keluar batas widget, sedangkan `<Button-1>` saat klik kiri.',
  },
  {
    id: 'uas-2021-2022-q18',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 18',
    points: 2,
    type: 'fill',
    topicId: 'set',
    prompt: 'Telusuri operasi aliasing, copy, dan intersection_update pada set berikut. Apa keluaran `print(newSet)` dan `print(newMix)`?',
    code: `sampleSet = {"Red", "Black", "Yellow"}
mixSet = {"Red", "Green", ("Yellow", True), 3.0, True}
newSet = sampleSet
newMix = mixSet.copy()
sampleSet.remove("Red")
mixSet.discard("Red")
sampleSet.intersection_update(newMix)
print(newSet)
print(newMix)`,
    blanks: [
      { id: 'b1', label: 'Baris 1 — print(newSet)', placeholder: 'set()', answers: ['set()'], displayAnswer: 'set()' },
      {
        id: 'b2',
        label: 'Baris 2 — print(newMix)',
        placeholder: "{True, 'Red', 3.0, 'Green', ('Yellow', True)}",
        answers: ["{True, 'Red', 3.0, 'Green', ('Yellow', True)}"],
        isSet: true,
        displayAnswer: "{True, 'Red', 3.0, 'Green', ('Yellow', True)}",
      },
    ],
    explain: '`newSet` adalah alias dari `sampleSet` (objek sama), sedangkan `newMix` adalah salinan terpisah (`mixSet.copy()`). Setelah `"Red"` dihapus dari `sampleSet`, `sampleSet = {"Black", "Yellow"}`. Irisannya dengan `newMix` kosong (`("Yellow", True)` berbeda dari `"Yellow"`), sehingga `newSet` menjadi `set()`. `newMix` tidak terpengaruh oleh `mixSet.discard("Red")`.',
  },
  {
    id: 'uas-2021-2022-q19',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 19',
    points: 2,
    type: 'single',
    topicId: 'oop-overriding',
    prompt: 'Lengkapilah definisi berikut:\n"______ refers to the fact that what an object does in response to a message (a method call) depends on the type or class of the object."',
    options: [
      'a. polymorphism',
      'b. encapsulation',
      'c. abstraction',
      'd. composition',
      'e. serialization',
    ],
    answer: 0,
    explain: '**Polymorphism** berarti pemanggilan nama method yang sama dapat menghasilkan perilaku yang berbeda tergantung kelas/tipe objek yang menerimanya.',
  },
  {
    id: 'uas-2021-2022-q20',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 20',
    points: 2,
    type: 'multi',
    topicId: 'oop-attributes',
    prompt: 'Perhatikan kode berikut. Pilih SEMUA pernyataan yang BENAR!',
    code: `class Laptop:
    manufaktur = "China"

laptop_asus = Laptop()
laptop_hp = Laptop()
laptop_asus.manufaktur = "USA"
laptop_hp.manufaktur = "Thailand"`,
    options: [
      'a. Value dari Laptop.manufaktur berubah menjadi "Thailand".',
      'b. laptop_asus.manufaktur bernilai "Thailand".',
      'c. laptop_asus dan laptop_hp merujuk pada objek yang sama di memori.',
      'd. Value dari Laptop.manufaktur yaitu "China".',
      'e. laptop_asus dan laptop_hp merupakan instance yang berbeda dari class Laptop.',
    ],
    answers: [3, 4],
    explain: 'Mengubah atribut via instance (`laptop_asus.manufaktur = "USA"`) hanya membuat instance attribute masing-masing tanpa mengubah class variable `Laptop.manufaktur` (`"China"`). Keduanya juga objek instance yang berbeda.',
  },
  {
    id: 'uas-2021-2022-q21',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 21',
    points: 10,
    type: 'essay',
    topicId: 'oop-encapsulation',
    prompt: 'Lengkapilah `class Book` (dengan atribut private `__title` dan `__price`) serta `class Cart` (dengan atribut private `__shopping_cart`) agar method `get_title()`, `get_price()`, `add_item(item)`, dan `total_price()` bekerja sesuai enkapsulasi:',
    code: `class Book:
    def __init__(self, title, price):
        self.__title = title
        self.__price = price

    def get_title(self):
        # Lengkapi (1)

    def get_price(self):
        # Lengkapi (2)

class Cart:
    def __init__(self):
        self.__shopping_cart = []

    def add_item(self, item):
        # Lengkapi (3)

    def total_price(self):
        # Lengkapi (4) - jumlahkan seluruh harga Book di __shopping_cart`,
    modelSolution: `class Book:
    def __init__(self, title, price):
        self.__title = title
        self.__price = price

    def get_title(self):
        return self.__title

    def get_price(self):
        return self.__price

class Cart:
    def __init__(self):
        self.__shopping_cart = []

    def add_item(self, item):
        self.__shopping_cart.append(item)

    def total_price(self):
        total = 0
        for book in self.__shopping_cart:
            total += book.get_price()
        return total`,
    rubric: [
      '`get_title` mengembalikan `self.__title`.',
      '`get_price` mengembalikan `self.__price`.',
      '`add_item` menambahkan `item` ke `self.__shopping_cart.append(item)`.',
      '`total_price` menjumlahkan harga menggunakan getter `book.get_price()` (bukan mengakses `book.__price` langsung) dan mengembalikan total.',
    ],
    explain: 'Karena `__price` bersifat private di `Book`, `Cart.total_price()` wajib memanggil method publik `book.get_price()` untuk menjumlahkan harga setiap buku.',
  },
  {
    id: 'uas-2021-2022-q22',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 22',
    points: 10,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'uas-2021-q22-drawline',
    prompt: 'Lengkapi program Tkinter berikut yang menggambar garis pada Canvas ketika pengguna mengetik koordinat berformat `"x1,y1,x2,y2"` di Entry lalu menekan tombol Enter (`Return`):',
    code: `from tkinter import *

def drawLine(event):
    x1, y1, x2, y2 = __(1)__
    canvas.__(2)__(int(x1), int(y1), int(x2), int(y2))

root = Tk()
titik = __(3)__
entry = Entry(root, textvariable=titik)
entry.pack()
entry.bind("__(4)__", drawLine)
canvas = Canvas(root, width=300, height=200, bg="white")
canvas.pack()
root.__(5)__`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'titik.get().split(",")', answers: ['titik.get().split(",")', "titik.get().split(',')", 'entry.get().split(",")', "entry.get().split(',')"], displayAnswer: 'titik.get().split(",")' },
      { id: 'b2', label: '(2)', placeholder: 'create_line', answers: ['create_line'], displayAnswer: 'create_line' },
      { id: 'b3', label: '(3)', placeholder: 'StringVar()', answers: ['StringVar()'], displayAnswer: 'StringVar()' },
      { id: 'b4', label: '(4)', placeholder: '<Return>', answers: ['<Return>'], displayAnswer: '<Return>' },
      { id: 'b5', label: '(5)', placeholder: 'mainloop()', answers: ['mainloop()'], displayAnswer: 'mainloop()' },
    ],
    explain: '`StringVar()` menampung teks input, `titik.get().split(",")` memecah 4 koordinat, `<Return>` menangkap tombol Enter, `canvas.create_line(...)` menggambar garis, dan `root.mainloop()` menjalankan event loop.',
  },
  {
    id: 'uas-2021-2022-q23',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 23',
    points: 10,
    type: 'essay',
    topicId: 'oop-operator-overloading',
    prompt: 'Implementasikan method `__mul__(self, param)` pada `class Vector5(list)` untuk menghitung **dot product** (perkalian titik) dari dua vektor 5 dimensi. Jika `param` adalah instance `Vector5` (panjang 5), kembalikan jumlah hasil kali elemen bersesuaian (`v1[0]*v2[0] + ... + v1[4]*v2[4]`).',
    code: `class Vector5(list):
    def __init__(self, lst):
        super().__init__(lst)

    def __mul__(self, param):
        # Implementasikan dot product di sini`,
    modelSolution: `    def __mul__(self, param):
        if isinstance(param, Vector5) and len(self) == len(param):
            total = 0
            for i in range(len(self)):
                total += self[i] * param[i]
            return total
        return None`,
    rubric: [
      'Mendefinisikan `def __mul__(self, param):` dengan tepat.',
      'Mengakses elemen vektor via `self[i]` dan `param[i]` (karena `Vector5` mewarisi `list`).',
      'Mengakumulasi perkalian elemen per indeks (`total += self[i] * param[i]`) dan mengembalikan nilai skalar `total`.',
    ],
    explain: 'Karena `Vector5` merupakan subclass `list`, kita dapat langsung mengindeks `self[i]` dan `param[i]` lalu menjumlahkan hasil kalinya.',
  },
  {
    id: 'uas-2021-2022-q24',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 24',
    points: 10,
    type: 'essay',
    topicId: 'oop-class-subclass',
    prompt: 'Lengkapi rancangan OOP sederhana sistem marketplace berikut (`class Product`, `class User`, dan `class Admin(User)`) agar:\n1. `User` memiliki atribut `nama` dan list `daftar_barang` (awal kosong), serta method `tambah_barang(product)`.\n2. `Admin` mewarisi `User`, memanggil konstruktor `User`, dan memiliki method `hapus_barang_user(user, nama_barang)` untuk menghapus barang milik `user` berdasarkan namanya.',
    code: `class Product:
    def __init__(self, nama, harga):
        self.nama = nama
        self.harga = harga

class User:
    # Lengkapi __init__ dan tambah_barang

class Admin(User):
    # Lengkapi __init__ dan hapus_barang_user`,
    modelSolution: `class User:
    def __init__(self, nama):
        self.nama = nama
        self.daftar_barang = []

    def tambah_barang(self, product):
        self.daftar_barang.append(product)

class Admin(User):
    def __init__(self, nama):
        super().__init__(nama)

    def hapus_barang_user(self, user, nama_barang):
        for barang in user.daftar_barang:
            if barang.nama == nama_barang:
                user.daftar_barang.remove(barang)
                return True
        return False`,
    rubric: [
      '`User.__init__` menginisialisasi `self.nama` dan `self.daftar_barang = []`.',
      '`User.tambah_barang` menambahkan objek `Product` ke `self.daftar_barang`.',
      '`Admin` mewarisi `User` dan memanggil `super().__init__(nama)`.',
      '`hapus_barang_user` mencari objek pada `user.daftar_barang` dengan `barang.nama == nama_barang` lalu menghapusnya.',
    ],
    explain: 'Perhatikan bahwa `daftar_barang` berisi objek `Product`, sehingga pencocokan harus membandingkan atribut `barang.nama == nama_barang` sebelum memanggil `.remove(barang)`.',
  },
  {
    id: 'uas-2021-2022-q25',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 25',
    points: 10,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Ubahlah fungsi iteratif pembalik string `f(s)` berikut menjadi fungsi rekursif `f_rec(s)` dengan melengkapi bagian `a` s.d. `e`:',
    code: `# Versi iteratif:
def f(s):
    res = ""
    for ch in s:
        res = ch + res
    return res

# Versi rekursif:
def f_rec(s):
    if len(__(a)__) <= 1:
        return __(b)__
    return __(c)__ + __(d)__ + __(e)__`,
    blanks: [
      { id: 'a', label: '(a)', placeholder: 's', answers: ['s'], displayAnswer: 's' },
      { id: 'b', label: '(b)', placeholder: 's', answers: ['s'], displayAnswer: 's' },
      { id: 'c', label: '(c) karakter terakhir', placeholder: 's[-1]', answers: ['s[-1]', 's[len(s)-1]', 's[len(s) - 1]'], displayAnswer: 's[-1]' },
      { id: 'd', label: '(d) rekursi bagian tengah', placeholder: 'f_rec(s[1:-1])', answers: ['f_rec(s[1:-1])', 'f_rec(s[1:len(s)-1])'], displayAnswer: 'f_rec(s[1:-1])' },
      { id: 'e', label: '(e) karakter pertama', placeholder: 's[0]', answers: ['s[0]'], displayAnswer: 's[0]' },
    ],
    explain: 'Untuk membalik string secara dua sisi: tukar karakter ujung `s[-1]` di depan dan `s[0]` di belakang, lalu balik bagian tengahnya `f_rec(s[1:-1])`. Base case saat `len(s) <= 1` mengembalikan `s`.',
  },
  {
    id: 'uas-2021-2022-q26',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 26',
    points: 10,
    type: 'fill',
    topicId: 'dictionary',
    prompt: 'Lengkapi program kamus sinonim dua arah berikut (diberikan `n` pasang kata sinonim, lalu 1 kata kueri untuk dicetak sinonimnya):',
    code: `n = int(input())
d = {}
for i in range(n):
    first, second = input().split()
    d[first] = __(1)__
    __(2)__
print(__(3)__)`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'second', answers: ['second'], displayAnswer: 'second' },
      { id: 'b2', label: '(2)', placeholder: 'd[second] = first', answers: ['d[second] = first', 'd[second]=first'], displayAnswer: 'd[second] = first' },
      { id: 'b3', label: '(3)', placeholder: 'd[input()]', answers: ['d[input()]', 'd.get(input())'], displayAnswer: 'd[input()]' },
    ],
    explain: 'Karena kueri dapat menanyakan kata pertama ataupun kata kedua dari pasangan sinonim, simpan dua arah: `d[first] = second` dan `d[second] = first`, lalu cetak `d[input()]`.',
  },
];
