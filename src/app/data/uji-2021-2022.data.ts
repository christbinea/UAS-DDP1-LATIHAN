import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2021_2022: UjiQuestion[] = [
  // =========================================================================
  // UAS DDP1 — Ganjil 2021/2022 (uas-2021-2022) — 26 Soal, 100 Poin
  // =========================================================================
  {
    id: 'uas-2021-2022-q1',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 1',
    points: 2,
    type: 'single',
    topicId: 'dictionary',
    prompt: 'Output yang dihasilkan oleh program berikut ini adalah...',
    code: `dict1= {'One':1, 'Two':2, 'Three':3 }
dict2 = {'Three':9, 'Four':4, 'Five':5}

dict3 = dict1.copy()
dict3.update(dict2)

for k, el in dict3.items():
    print(el, end=" ")`,
    options: [
      'a. One Two Three Four Five',
      'b. 1 2 9 4 5',
      'c. 1 2 3 9 4 5',
      'd. 1 2 3 4 5',
    ],
    answer: 1,
    explain:
      'dict3.update(dict2) menimpa nilai key \'Three\' dari 3 menjadi 9 dan menambahkan \'Four\':4 serta \'Five\':5. Loop mencetak value (el): 1 2 9 4 5.',
  },
  {
    id: 'uas-2021-2022-q2',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 2',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2021-q2-triangle',
    prompt:
      'Lengkapilah potongan kode berikut ini agar program dapat mencetak window sesuai dengan ilustrasi pada gambar',
    code: `from tkinter import *

root = Tk()
canvas = Canvas(root, width=200, height=100,bg="white")
canvas.__________(10, 10, 190, 90, 30, 40)
canvas.pack()
root.mainloop()`,
    options: [
      'a. create_line',
      'b. create_polygon',
      'c. create_triangle',
      'd. create_rectangle',
      'e. create_oval',
    ],
    answer: 1,
    explain:
      'Tkinter Canvas tidak memiliki method create_triangle; untuk menggambar segitiga terisi warna dari 3 titik koordinat (10,10), (190,90), (30,40) digunakan canvas.create_polygon(...).',
  },
  {
    id: 'uas-2021-2022-q3',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 3',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Manakah yang paling TEPAT tentang rekursi?',
    options: [
      'a. Rekursi membuat program menjadi lebih efisien.',
      'b. Rekursi memiliki satu recursive case.',
      'c. Rekursi memiliki satu base case.',
      'd. Rekursi dapat meningkatkan code readability dalam beberapa kasus tertentu.',
      'e. Di dalam pemanggilan suatu fungsi rekursi, terdapat pemanggilan lagi atas fungsi itu sendiri.',
    ],
    answer: 3,
    explain:
      'Sesuai kunci resmi UAS 2021/2022: (d) Rekursi dapat meningkatkan code readability dalam beberapa kasus tertentu (seperti struktur pohon/nested). Rekursi belum tentu lebih efisien (overhead call stack), dan bisa memiliki lebih dari satu base case maupun recursive case.',
  },
  {
    id: 'uas-2021-2022-q4',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 4',
    points: 2,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt:
      'Soal ini dan beberapa soal lainnya mengacu pada spesifikasi dan program berikut ini.\nDidefinisikan tipe data Vector5 sebagai turunan dari list yang merepresentasikan sebuah vektor berdimensi 5, dengan operasi-operasi berikut:\n1. penjumlahan dua buah vektor (+)\n2. pengurangan dua buah vektor (-)\n3. perkalian titik (dot product) dua buah vektor (*)\n4. panjang (norm) dari sebuah vektor\n\nPertanyaan:\nEkspresi boolean manakah yang bernilai False setelah statement di bawah ini dieksekusi?\n\nv = Vector5([2]*5)',
    code: `import math

class Vector5(list):
    jumlahVector = 0 # a class variable
    def __init__(self, param = [0]*5):
        super().__init__(param)
        Vector5.jumlahVector += 1

    def __str__(self):
        return f"Vector5({super().__str__()})"

    def __add__(self, param):
        if type(param) == Vector5:
            result = [self[i] + param[i] for i in range(5)]
            return Vector5(result)
        else:
            raise TypeError

    def __sub__(self, param):
        if type(param) == Vector5:
            result = [self[i] - param[i] for i in range(5)]
            return Vector5(result)
        else:
            raise TypeError

    # to be implemented in one of the essay questions

    def norm(self):
        return math.sqrt(self*self)

def main():
    v1 = Vector5([1, 2, 3, 4, 5])
    v2 = Vector5([5, 4, 3, 2, 1])
    print(v1 + v2)
    print(v1 - v2)
    print(v1 * v2)
    print(v1.norm())`,
    options: [
      'a. isinstance(v,tuple)',
      'b. isinstance(v,list)',
      'c. isinstance(v,object)',
      'd. isinstance(v,Vector5)',
      'e. isinstance(v,v.__class__)',
    ],
    answer: 0,
    explain:
      'Vector5 mewarisi list (yang mewarisi object), sehingga isinstance(v, Vector5), isinstance(v, v.__class__), isinstance(v, list), dan isinstance(v, object) semuanya True. Hanya isinstance(v, tuple) yang bernilai False.',
  },
  {
    id: 'uas-2021-2022-q5',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 5',
    points: 2,
    type: 'multi',
    topicId: 'oop-attributes',
    prompt:
      'Perhatikan kode di atas class variable apa saja yang terdapat dalam class Laptop\nCatatan: Memilih jawaban yang salah akan dianggap salah.',
    code: `class Laptop:
    manufacturer = "China"

    def __init__(self, merk, serial_number, product_code = ""):
        self.merk = merk
        self.serial_number = serial_number
        self.product_code = product_code`,
    options: [
      'a. serial_number',
      'b. self',
      'c. product_code',
      'd. merk',
      'e. manufacturer',
    ],
    answers: [4],
    explain:
      'Hanya manufacturer yang didefinisikan langsung di body class (class variable). merk, serial_number, dan product_code adalah instance variable di dalam __init__.',
  },
  {
    id: 'uas-2021-2022-q6',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 6',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt:
      'Perhatikan program di bawah ini. Apakah kembalian dari f(-2) jika Baris 4 dan 5 dihapus?',
    code: `1  def f(n):
2      if n>=0:
3          return 0
4      else:
5          return 1+f(n+1)
6      return 4`,
    options: ['a. 0', 'b. 1', 'c. 4', 'd. 3', 'e. 2'],
    answer: 2,
    explain:
      'Jika baris 4 dan 5 dihapus, untuk n = -2 kondisi if n >= 0 bernilai False, sehingga langsung mengeksekusi baris 6: return 4.',
  },
  {
    id: 'uas-2021-2022-q7',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 7',
    points: 2,
    type: 'single',
    topicId: 'oop-attributes',
    prompt: 'Perhatikan potongan kode berikut:\nManakah pernyataan yang benar?',
    code: `1  class MyClass(object):
2      class_var = 5
3
4      def __init__(self, inst_var):
5          self.inst_var = inst_var
6
7  if __name__ == "__main__":
8      obj1 = MyClass(10)
9      obj2 = MyClass(15)
10     obj3 = MyClass(20)`,
    options: [
      'a. jika kode berikut dieksekusi setelah baris 10: obj1.class_var = 30 maka nilai dari variable class_var di object obj1 adalah 30, sedangkan di object yang lainnya adalah 5.',
      'b. jika kode berikut dieksekusi setelah baris 10: obj1.class_var = 30 maka nilai dari variable class_var di ketiga object (obj1, obj2, dan obj3) adalah 30.',
      'c. variable class_var tidak terdefinisi di namespace setiap object (obj1, obj2, dan obj3).',
      'd. jika kode berikut dieksekusi setelah baris 10: MyClass.class_var = 30 maka nilai dari variable class_var di ketiga object tidak akan berubah, yaitu tetap 5.',
      'e. jika kode berikut dieksekusi setelah baris 10: obj1.inst_var = 30 maka nilai dari variable inst_var di ketiga object (obj1, obj2, dan obj3) adalah 30.',
    ],
    answer: 0,
    explain:
      'Menetapkan obj1.class_var = 30 membuat instance attribute baru pada obj1 saja (shadowing class_var), sementara obj2 dan obj3 tetap merujuk ke MyClass.class_var yang bernilai 5.',
  },
  {
    id: 'uas-2021-2022-q8',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 8',
    points: 2,
    type: 'single',
    topicId: 'oop-constructor',
    prompt:
      'Perhatikan potongan program berikut:\nSetelah baris 10 dieksekusi, apakah variable horsepower terdefinisi pada object mobil ? Mengapa ?',
    code: `1  class Vehicle(object):
2      def __init__(self):
3          self.horsepower = 30
4
5  class Car(Vehicle):
6      def __init__(self, engine_location):
7          self.engine_location = engine_location
8
9  if __name__ == '__main__':
10     mobil = Car("forward")`,
    options: [
      'a. Tidak; method __init__() yang ada di class Vehicle tidak pernah dipanggil saat melakukan instansiasi mobil dari class Car',
      'b. Ya; karena Car adalah turunan dari kelas Vehicle, jadi atribut horsepower terdefinisi di object mobil',
      'c. Ya; variable horsepower pada class Vehicle bersifat public',
      'd. Tidak; variable horsepower pada class Vehicle bersifat private',
      'e. Ya; horsepower terdefinisi ketika mengeksekusi operator assignment',
    ],
    answer: 0,
    explain:
      'Car meng-override __init__ tanpa memanggil super().__init__() atau Vehicle.__init__(self), sehingga self.horsepower = 30 tidak pernah dijalankan.',
  },
  {
    id: 'uas-2021-2022-q9',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 9',
    points: 2,
    type: 'single',
    topicId: 'oop-constructor',
    prompt: 'Cara untuk menginstansiasi class Laptop di atas adalah:',
    code: `class Laptop:
    def __init__(self, merk, serial_number, product_code = ""):
        self.merk = merk
        self.serial_number = serial_number
        self.product_code = product_code`,
    options: [
      'a. Laptop.__init__("Asus", "123456", "xxx")',
      'b. Laptop("Asus")',
      'c. Laptop.create("Asus", "123456", "xxx")',
      'd. Laptop("Asus", "123456")',
      'e. Laptop()',
    ],
    answer: 3,
    explain:
      'merk dan serial_number wajib diisi, sedangkan product_code memiliki default value "". Jadi Laptop("Asus", "123456") adalah instansiasi yang valid.',
  },
  {
    id: 'uas-2021-2022-q10',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 10',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt:
      'Perhatikan program di bawah ini. Pemanggilan fungsi manakah yang TIDAK menyebabkan error?',
    code: `1  def h(n):
2      if n==0:
3          return 0
4      elif n==1:
5          return 3
6      else:
7          return h(n-5)`,
    options: [
      'a. h(2)',
      'b. h(4)',
      'c. h(3)',
      'd. Semua pilihan jawaban menyebabkan error',
      'e. h(5)',
    ],
    answer: 4,
    explain:
      'h(5) memanggil h(0) yang langsung mengembalikan 0 (mencapai base case). Sedangkan h(2), h(3), dan h(4) melompati 0 dan 1 ke bilangan negatif (-3, -2, -1, ...) sehingga terjadi infinite recursion (RecursionError).',
  },
  {
    id: 'uas-2021-2022-q11',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 11',
    points: 2,
    type: 'single',
    topicId: 'oop-encapsulation',
    prompt: 'Manakah pernyataan yang salah?',
    options: [
      'a. Mendefinisikan sebuah class berarti membuat sebuah tipe data yang baru',
      'b. Operator assignment (=) tidak digunakan untuk mendefinisikan sebuah instance variable',
      'c. Dalam menentukan nilai dari suatu variable di sebuah object, Python akan pertama-tama mencari definisi variable pada object tersebut. Jika tidak ditemukan, Python akan menggunakan instance-of link untuk mencari definisi variable pada Class dari object tersebut. Jika tidak ditemukan, Python akan menggunakan is-a link untuk mencari pada Superclass, dan seterusnya.',
      'd. Non-public variable __my_var yang terdefinisi di class ClassName akan diubah namanya (mangled) menjadi _ClassName__my_var',
      'e. Identifier self akan digantikan dengan object yang saat ini sedang digunakan.',
    ],
    answer: 1,
    explain:
      'Pernyataan (b) salah karena instance variable justru didefinisikan dengan operator assignment (=) pada self (contoh: self.x = 10).',
  },
  {
    id: 'uas-2021-2022-q12',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 12',
    points: 2,
    type: 'multi',
    topicId: 'tuple',
    prompt:
      'Berikut ini merupakan pernyataan yang benar tentang tuple, antara lain...\n\nCatatan: Pilih SEMUA pernyataan yang bernilai benar dengan bijak. Apabila pernyataan yang Anda pilih salah, maka akan dikenakan penalti.',
    options: [
      'a. Tuple bersifat immutable dan unordered',
      'b. Inisiasi variabel bertipe tuple wajib disertai tanda kurung ()',
      'c. Jika a_tuple = (100, 200), maka a_tuple * 2 = (200, 400)',
      'd. Seperti halnya list, pada tuple juga berlaku indexing dan slicing',
      'e. Entry/elemen pada tuple dapat dihapus',
    ],
    answers: [3],
    explain:
      'Hanya (d) yang benar. (a) salah karena tuple bersifat ordered; (b) salah karena tuple packing bisa tanpa kurung seperti t = 1, 2; (c) salah karena (100, 200) * 2 = (100, 200, 100, 200); (e) salah karena tuple immutable sehingga elemennya tidak bisa dihapus.',
  },
  {
    id: 'uas-2021-2022-q13',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 13',
    points: 2,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt:
      'Mengacu pada class Vector5(list) di Soal 4.\n\nPertanyaan:\nDiketahui statement di bawah ini:\n\nvec = Vector5([9, 1, 3, 4, -2])\n\nstatement manakah yang menyebabkan eror atau exception?',
    code: `vec = Vector5([9, 1, 3, 4, -2])`,
    options: [
      'a. print(vec.__len__())',
      'b. vec.sort()',
      'c. print(vec[5])',
      'd. print(vec.jumlahVector)',
      'e. result = vec*vec',
    ],
    answer: 2,
    explain:
      'vec memiliki panjang 5 dengan indeks 0..4, sehingga vec[5] menyebabkan IndexError: list index out of range.',
  },
  {
    id: 'uas-2021-2022-q14',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 14',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt:
      'Perhatikan program rekursi di bawah ini. Manakah yang termasuk baris kode untuk base case? Pilih jawaban yang paling tepat.',
    code: `1  def h(n):
2      if n<=0:
3          return 0
4      elif n>1:
5          return 1+h(n-3)
6      else:
7          return 3`,
    options: ['a. 6', 'b. 2', 'c. 2 & 6', 'd. 4', 'e. 2 & 4'],
    answer: 2,
    explain:
      'Baris 2 (if n<=0: return 0) dan baris 6 (else: return 3, yaitu saat n==1) tidak memanggil fungsi h lagi sehingga keduanya merupakan base case.',
  },
  {
    id: 'uas-2021-2022-q15',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 15',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2021-q15-signin',
    prompt:
      'Berikut ini widget dari Tkinter yang dapat dipakai untuk membuat suatu formulir sign in berikut adalah',
    options: [
      'a. Button, Form, Label',
      'b. Label, Textarea, Button',
      'c. Label, Geometry, MessageBox',
      'd. Label, Pack, Entry',
      'e. Button, Entry, Label',
    ],
    answer: 4,
    explain:
      'Formulir Sign In terdiri dari teks label (Label), kotak isian satu baris (Entry), dan tombol Login (Button).',
  },
  {
    id: 'uas-2021-2022-q16',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 16',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2021-q16-bakung',
    prompt:
      'Pada lab 10 DDP 1, Anda dapat membeli barang dengan cara menekan tombol "Beli barang" kemudian muncul window baru untuk memasukkan barang yang diinginkan. Ilustrasinya dapat dilihat seperti pada gambar di bawah ini\n\nPernyataan berikut ini yang tidak tepat dengan ilustrasi tersebut adalah:',
    options: [
      'a. Terdapat tiga widget Label pada window "Beli Barang"',
      'b. Window "Beli Barang" menggunakan grid sebagai layout manager-nya',
      'c. Untuk membuat window "Beli Barang" membutuhkan Tk class dari Tkinter',
      'd. Terdapat dua widget Entry pada window "Beli Barang"',
      'e. Modul messagebox dapat digunakan untuk membuat pop up window "Berhasil" ketika tombol "Beli" diklik',
    ],
    answer: 2,
    explain:
      'Window anak (secondary window) dalam Tkinter dibuat dengan Toplevel(master), bukan dengan membuat instance Tk() baru.',
  },
  {
    id: 'uas-2021-2022-q17',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 17',
    points: 2,
    type: 'single',
    topicId: 'gui-event-driven',
    prompt:
      'Lengkapilah potongan kode berikut ini agar dapat mencetak "Hello world" di terminal ketika mouse digerakkan di atas aplikasi GUI',
    code: `from tkinter import *

def hello(event):
    print("Hello world!")

root = Tk()
widget = Label(root, text='Mouse Motion')
widget.pack()
widget.bind('<________>', hello)
root.mainloop()`,
    options: [
      'a. Double-1',
      'b. KeyRelease',
      'c. Button-1',
      'd. Motion',
      'e. KeyPress',
    ],
    answer: 3,
    explain:
      'Event pergerakan kursor mouse di atas widget Tkinter adalah <Motion>.',
  },
  {
    id: 'uas-2021-2022-q18',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 18',
    points: 2,
    type: 'fill',
    topicId: 'set',
    prompt:
      'Berikut ini yang merupakan kemungkinan output program di bawah ini secara terurut, adalah...\n\nDrag & Drop pilihan jawaban secara terurut pada 2 kotak yang kosong di bawah ini:',
    code: `sampleSet = {"Red", "Black", "Yellow"}
mixSet  = {"Red", "Green", ("Yellow", True), 3.0, True}

newSet = sampleSet
newMix = mixSet.copy()

sampleSet.remove("Red")
mixSet.discard("Red")

sampleSet.intersection_update(newMix)

print(newSet)
print(newMix)`,
    referenceTable: [
      { label: 'Pilihan 1', value: 'set()' },
      { label: 'Pilihan 2', value: "{True, 'Red', 3.0, 'Green', ('Yellow', True)}" },
      { label: 'Pilihan 3', value: "{'Red'}" },
      { label: 'Pilihan 4', value: "{True, 3.0, 'Green', ('Yellow', True)}" },
      { label: 'Pilihan 5', value: "{'Black', 'Yellow'}" },
    ],
    blanks: [
      { id: 'b1', label: 'print(newSet)', answers: ['set()'], displayAnswer: 'set()' },
      {
        id: 'b2',
        label: 'print(newMix)',
        answers: ["{True, 'Red', 3.0, 'Green', ('Yellow', True)}"],
        isSet: true,
        displayAnswer: "{True, 'Red', 3.0, 'Green', ('Yellow', True)}",
      },
    ],
    explain:
      'newSet mengacu ke objek yang sama dengan sampleSet (aliasing), sedangkan newMix adalah salinan terpisah (shallow copy) dari mixSet sehingga mixSet.discard("Red") tidak memengaruhi newMix. Setelah sampleSet.remove("Red"), sampleSet = {"Black", "Yellow"} yang tidak beririsan dengan newMix -> intersection_update mengosongkan sampleSet (dan newSet) menjadi set().',
  },
  {
    id: 'uas-2021-2022-q19',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 19',
    points: 2,
    type: 'single',
    topicId: 'oop-overriding',
    prompt:
      '............... refers to the fact that what an object does in response to a message (a method call) depends on the type or class of the object.',
    options: [
      'a. polymorphism',
      'b. inheritance',
      'c. abstraction',
      'd. generality',
      'e. encapsulation',
    ],
    answer: 0,
    explain:
      'Polymorphism berarti respons suatu objek terhadap pemanggilan method yang sama bergantung pada tipe/class aktual dari objek tersebut.',
  },
  {
    id: 'uas-2021-2022-q20',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 20',
    points: 2,
    type: 'multi',
    topicId: 'oop-attributes',
    prompt:
      'Pilih semua pernyataan yang benar dari program di atas\nCatatan: Memilih jawaban yang salah akan dianggap salah.',
    code: `class Laptop:
    manufaktur = "China"
    def __init__(self, merk, serial_number, product_number="xxx"):
        self.merk = merk
        self.serial_number = serial_number
        self.product_number = product_number

    def __str__(self):
        return "Laptop dengan merk " + self.merk + ", serial number: " + self.serial_number + ", dan nomor produk " + self.product_number + " dibuat dari " + self.manufaktur

laptop_asus = Laptop("ASUS", "ROGXXX")
laptop_hp = Laptop("HP", "OMEN15XXX", "ABCDEF123")
laptop_asus.manufaktur = "USA"
laptop_hp.manufaktur = "Thailand"`,
    options: [
      'a. Manufaktur laptop_asus dan laptop_hp sama-sama Thailand',
      'b. Manufaktur laptop_asus dan laptop_hp sama-sama USA',
      'c. laptop_asus dan laptop_hp mempunyai value instance variable yang sama.',
      'd. Value dari Laptop.manufaktur yaitu China',
      'e. laptop_asus dan laptop_hp merupakan instance yang berbeda dari class Laptop.',
    ],
    answers: [3, 4],
    explain:
      'Assignment pada laptop_asus.manufaktur dan laptop_hp.manufaktur hanya membuat instance attribute masing-masing; Laptop.manufaktur tetap "China" (d), dan keduanya adalah dua instance berbeda dari class Laptop (e).',
  },
  {
    id: 'uas-2021-2022-q21',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 21',
    points: 10,
    type: 'essay',
    topicId: 'oop-encapsulation',
    prompt:
      'Perhatikan kode yang belum sempurna berikut:\nLengkapi kode di atas sehingga jika dieksekusi akan menampilkan output sebagai berikut:\n`total price = 265000`',
    code: `class Book(object):
    def __init__(self, title, price):
        self.__title = title
        self.__price = price

    def get_title(self):
        return _____________ # 1 point

    def get_price(self):
        return _____________ # 1 point

class Cart(object):
    def __init__(self):
        self.__shopping_cart = []

    def add_item(self, item):
        """ menambahkan sebuah item di posisi akhir list shopping cart """
        _______________________ # 3 point

    def total_price(self):
        """ melakukan loop terhadap shopping cart, dan menghitung total harga """
        _______________________ # 5 point

if __name__ == '__main__':
    my_cart = Cart()

    my_cart.add_item(Book("Python", 50000))
    my_cart.add_item(Book("Java", 30000))
    my_cart.add_item(Book("Data Mining", 45000))
    my_cart.add_item(Book("Clean Code", 70000))
    my_cart.add_item(Book("Effective Programming", 70000))

    print("total price = {}".format(my_cart.total_price()))`,
    modelSolution: `class Book(object):
    def __init__(self, title, price):
        self.__title = title
        self.__price = price

    def get_title(self):
        return self.__title

    def get_price(self):
        return self.__price

class Cart(object):
    def __init__(self):
        self.__shopping_cart = []

    def add_item(self, item):
        self.__shopping_cart.append(item)

    def total_price(self):
        total = 0
        for item in self.__shopping_cart:
            total += item.get_price()
        return total`,
    rubric: [
      'get_title mengembalikan self.__title (1 poin)',
      'get_price mengembalikan self.__price (1 poin)',
      'add_item menambahkan item di akhir list dengan self.__shopping_cart.append(item) (3 poin)',
      'total_price melakukan loop terhadap self.__shopping_cart dan menjumlahkan item.get_price() lalu mengembalikan total (5 poin)',
    ],
    explain:
      'Book membungkus atribut private __title dan __price dengan getter. Cart menyimpan daftar Book di __shopping_cart, menambahkan dengan append(), dan menjumlahkan item.get_price() -> 50000+30000+45000+70000+70000 = 265000.',
  },
  {
    id: 'uas-2021-2022-q22',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 22',
    points: 10,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'uas-2021-q22-drawline',
    prompt:
      'Lengkapilah kode berikut agar dapat menghasilkan aplikasi GUI yang menggambar sebuah garis dari dua titik koordinat yang dimasukkan oleh pengguna. Garis tersebut akan muncul, ketika pengguna memasukkan empat angka sebagai dua titik koordinat (x1, y1, x2, y2) kemudian menekan tombol "Enter".\n\nLengkapi kode berikut ini (isi bagian yang kosong):\nTuliskan sintaks untuk melengkapi kode di atas (besar kecil huruf berpengaruh terhadap penilaian)',
    code: `from tkinter import *

#Fungsi untuk menggambar garis dari dua titik
#Fungsi ini akan tereksekusi ketika pengguna menekan "Enter"
def drawLine(event):
    newtitik = ________(1)________
    newtitik = list(map(int, newtitik))
    line.____(2)____(newtitik[0],newtitik[1],newtitik[2],newtitik[3])

root = Tk()

label = Label(root, text="Input titik koordinat")

#Dipastikan input dari pengguna adalah dua titik koordinat "x1,y1,x2,y2"
#sebagai contoh "10,29,38,19"
titik = ____(3)____
entry = Entry(root, textvariable= titik, width=32)
entry.bind('____(4)____', drawLine)

line = Canvas(root, width=200, height=100, bg="white")

label.pack()
entry.pack()
line.pack()

root.____(5)____`,
    blanks: [
      { id: 'b1', label: '(1)', answers: ['titik.get().split(",")', "titik.get().split(',')", 'entry.get().split(",")', "entry.get().split(',')"], displayAnswer: 'titik.get().split(",")' },
      { id: 'b2', label: '(2)', answers: ['create_line'], displayAnswer: 'create_line' },
      { id: 'b3', label: '(3)', answers: ['StringVar()'], displayAnswer: 'StringVar()' },
      { id: 'b4', label: '(4)', answers: ['<Return>'], displayAnswer: '<Return>' },
      { id: 'b5', label: '(5)', answers: ['mainloop()'], displayAnswer: 'mainloop()' },
    ],
    explain:
      '(1) Ambil teks dari StringVar titik lalu pisahkan dengan koma: titik.get().split(","); (2) Gambar garis di Canvas: create_line; (3) Variabel teks Entry: StringVar(); (4) Event tombol Enter: <Return>; (5) Jalankan event loop: mainloop().',
  },
  {
    id: 'uas-2021-2022-q23',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 23',
    points: 10,
    type: 'essay',
    topicId: 'oop-operator-overloading',
    prompt:
      'Mengacu pada class Vector5(list) di Soal 4.\nTugas Anda adalah mengimplementasi operator *, yaitu perkalian titik (dot product) dari dua buah Vector5, dengan mengisi template di bawah ini.\nJika argumen bukan bertipe Vector5, bangkitkan TypeError.',
    code: `    # to be completed
    """ perkalian titik dari dua vektor """
    def __mul__(self, param):
        ...`,
    modelSolution: `    def __mul__(self, param):
        if type(param) == Vector5:
            result = 0
            for i in range(5):
                result += self[i] * param[i]
            return result
        else:
            raise TypeError`,
    rubric: [
      'Mendefinisikan method __mul__(self, param) dengan signature tepat',
      'Memeriksa apakah param bertipe Vector5 (type(param) == Vector5 atau isinstance(param, Vector5)) dan raise TypeError jika bukan',
      'Menghitung dot product sum(self[i] * param[i] for i in range(5)) dan mengembalikan skalar (int/float)',
    ],
    explain:
      'Dot product dua vektor berdimensi 5 adalah jumlah hasil kali elemen bersesuaian (self[0]*param[0] + ... + self[4]*param[4]), yang juga dipakai oleh method norm(): math.sqrt(self * self). Pastikan memeriksa type(param) == Vector5 agar konsisten dengan __add__ dan __sub__.',
  },
  {
    id: 'uas-2021-2022-q24',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 24',
    points: 10,
    type: 'essay',
    topicId: 'oop-class-subclass',
    prompt:
      'Lengkapilah potongan kode class User, Product, dan Admin berikut sesuai penjelasan method:\n1. Method add_product(self, product) pada User: menambahkan objek Product ke dictionary __products dengan key nama produk dan value objek Product.\n2. Method checkout(self) pada User: mencetak seluruh produk di __products dan mengosongkan keranjang __products.\n3. Method change_price(self, product, new_price) pada Admin: mengubah harga product menjadi new_price.\n\nNotes: Tiap barang pasti unik mempunyai nama yang berbeda-beda.\n\nContoh penggunaan dan output yang diharapkan:\n>>> user = User ("rian.fitriansyah", "password")\n>>> laptop = Product("Laptop", 2, 10000000)\n>>> monitor = Product("Monitor", 3, 20000000)\n>>> user.add_product(laptop)\n>>> user.add_product(monitor)\n>>> admin = Admin("admin", "pass_admin")\n>>> admin.change_price(laptop, 15000000)\n>>> user.checkout()\nLaptop sebanyak 2 buah dengan total harga 30000000\nMonitor sebanyak 3 buah dengan total harga 60000000',
    code: `class User:
    def __init__(self, username, password):
        self.__username = username
        self.__password = password
        self.__products = {}

    def add_product(self, product):
        (__1__)

    def checkout(self):
        (__2__)

class Product:
    def __init__(self, name, amount, price):
        self.__name = name
        self.__amount = amount
        self.__price = price

    def get_name(self):
        return self.__name

    def set_price(self, new_price):
        (__3__)

    def __str__(self):
        return self.__name + " sebanyak " + str(self.__amount) + " buah dengan total harga " + str(self.__amount * self.__price)

class Admin(__5__):
    def __init__(self, username, password):
        (__6__)

    def change_price(self, product, new_price):
        (__7__)`,
    modelSolution: `# (__1__) pada User.add_product:
self.__products[product.get_name()] = product

# (__2__) pada User.checkout:
for product in self.__products.values():
    print(product)
self.__products.clear()

# (__3__) pada Product.set_price:
self.__price = new_price

# (__5__) pada definisi class Admin:
User

# (__6__) pada Admin.__init__:
super().__init__(username, password)

# (__7__) pada Admin.change_price:
product.set_price(new_price)`,
    rubric: [
      '(__1__): Menyimpan product ke self.__products[product.get_name()] = product',
      '(__2__): Mencetak tiap produk di self.__products.values() lalu mengosongkan dictionary (clear() atau = {})',
      '(__3__): Mengubah self.__price = new_price',
      '(__5__ & __6__): Admin mewarisi User dan memanggil super().__init__(username, password)',
      '(__7__): Memanggil product.set_price(new_price)',
    ],
    explain:
      'Admin adalah subclass dari User yang mewarisi __init__ via super().__init__(username, password) dan dapat mengubah harga Product melalui setter product.set_price(new_price). User menyimpan Product berdasarkan product.get_name() lalu mencetak dan mengosongkan keranjang saat checkout().',
  },
  {
    id: 'uas-2021-2022-q25',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 25',
    points: 10,
    type: 'fill',
    topicId: 'rekursif',
    prompt:
      'Ubah program iterasi di bawah ini menjadi versi rekursi dengan input parameter s bertipe string. Lengkapi template kode rekursi yang disediakan.\n\nJawaban (JANGAN GUNAKAN SPASI, JAWABAN DENGAN SPASI AKAN DIANGGAP SALAH):',
    code: `# Contoh pemanggilan & output:
print(f("abc"))   # 'b'
print(f("abcd"))  # ''
print(f("abba"))  # 'abba'
print(f("abcda")) # 'aca'

# Kode iterasi:
1  import math
2  def f(s):
3      pnjg = len(s)
4      new_s = ""
5      for i in range(math.ceil(pnjg/2)):
6          if i == pnjg-1-i:
7              new_s = new_s[:i] + s[i] + new_s[i:]
8          elif s[i] == s[pnjg-1-i]:
9              new_s = new_s[:i] + s[i] + s[pnjg-1-i] + new_s[i:]
10     return new_s

# Kode rekursi untuk dilengkapi:
1  def f_rec(s):
2      if not __a__:
3          return s
4      elif len(s) == 1:
5          return __b__
6      else:
7          if s[0] == ___c___:
8              return s[0] + ___d___ + ___e___
9          else:
10             return ___d___`,
    blanks: [
      { id: 'a', label: '__a__', answers: ['s'], displayAnswer: 's' },
      { id: 'b', label: '__b__', answers: ['s', 's[0]'], displayAnswer: 's' },
      { id: 'c', label: '___c___', answers: ['s[-1]', 's[len(s)-1]'], displayAnswer: 's[-1]' },
      { id: 'd', label: '___d___', answers: ['f_rec(s[1:-1])', 'f_rec(s[1:len(s)-1])'], displayAnswer: 'f_rec(s[1:-1])' },
      { id: 'e', label: '___e___', answers: ['s[-1]', 's[0]', 's[len(s)-1]'], displayAnswer: 's[-1]' },
    ],
    explain:
      'Fungsi mempertahankan karakter tengah dan pasangan karakter depan-belakang yang sama. Base case: string kosong (not s) -> ""; panjang 1 -> s. Recursive case: jika s[0] == s[-1] kembalikan s[0] + f_rec(s[1:-1]) + s[-1], selain itu kembalikan f_rec(s[1:-1]).',
  },
  {
    id: 'uas-2021-2022-q26',
    paperId: 'uas-2021-2022',
    numberLabel: 'Soal 26',
    points: 10,
    type: 'fill',
    topicId: 'dictionary',
    prompt:
      'Anda diminta untuk melengkapi kode berikut ini untuk mencari sinonim suatu kata berdasarkan data yang telah dimasukkan.\n\nSetiap baris data terdiri atas pasangan kata yang memiliki arti sama. Tidak ada kata yang memiliki lebih dari satu sinonim.\nPetunjuk menjawab:\n1. Anda dapat menuliskan langsung jawaban pada kotak yang tersedia. Jawaban #1, #2, dan #3, HARAP DITULIS TANPA SPASI karena jawaban Anda akan secara otomatis diperiksa oleh Sistem.\n2. Lengkapi jawaban Anda dengan penjelasan. Jawaban tanpa penjelasan yang relevan akan dinilai 0.\n\nContoh input program:\n3\nHello Hi\nBye Goodbye\nList Array\nGoodbye\n\nContoh output program:\nBye',
    code: `n=int(input())
d={}
for i in range( n ):
    first,second=input().split()
    d[first]= ________  # jawaban #1
    ____________        # jawaban #2
print( ________ )       # jawaban #3`,
    blanks: [
      { id: 'b1', label: 'jawaban #1', answers: ['second'], displayAnswer: 'second' },
      { id: 'b2', label: 'jawaban #2', answers: ['d[second]=first'], displayAnswer: 'd[second]=first' },
      { id: 'b3', label: 'jawaban #3', answers: ['d[input()]'], displayAnswer: 'd[input()]' },
    ],
    explain:
      'Karena pencarian sinonim bisa dua arah (mis. "Bye Goodbye" lalu ditanya "Goodbye" -> "Bye"), simpan dua entri: d[first]=second (#1) dan d[second]=first (#2). Lalu baca kata yang dicari dan cetak sinonimnya dengan d[input()] (#3).',
  },
];
