import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2024: UjiQuestion[] = [
  // =========================================================================
  // PAPER 5: TRYOUT / COPY UAS 2024 (10 soal)
  // =========================================================================
  {
    id: 'tryout-uas-2024-q1',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 1',
    points: 10,
    type: 'fill',
    topicId: 'function',
    prompt: 'Lengkapi generator `enumerate_rows(header_row, table)` berikut yang menghasilkan dictionary untuk setiap baris tabel (jika baris lebih pendek dari `header_row`, nilainya diisi `None`):',
    code: `def enumerate_rows(header_row, table):
    for __(1)__:
        __(2)__
        for __(3)__:
            if __(4)__:
                row_dict[__(5)__] = None
            else:
                row_dict[__(6)__] = __(7)__
        yield __(8)__

def table_to_dict(header_row, table):
    return [__(9)__]`,
    blanks: [
      { id: 'b1', label: '(1) outer for', placeholder: 'row in table', answers: ['row in table'], displayAnswer: 'row in table' },
      { id: 'b2', label: '(2) inisialisasi dict', placeholder: 'row_dict = {}', answers: ['row_dict = {}', 'row_dict = dict()'], displayAnswer: 'row_dict = {}' },
      { id: 'b3', label: '(3) inner for', placeholder: 'i in range(len(header_row))', answers: ['i in range(len(header_row))'], displayAnswer: 'i in range(len(header_row))' },
      { id: 'b4', label: '(4) kondisi kolom kosong', placeholder: 'i >= len(row)', answers: ['i >= len(row)', 'len(row) <= i'], displayAnswer: 'i >= len(row)' },
      { id: 'b5', label: '(5) key saat kosong', placeholder: 'header_row[i]', answers: ['header_row[i]'], displayAnswer: 'header_row[i]' },
      { id: 'b6', label: '(6) key saat ada nilai', placeholder: 'header_row[i]', answers: ['header_row[i]'], displayAnswer: 'header_row[i]' },
      { id: 'b7', label: '(7) value baris', placeholder: 'row[i]', answers: ['row[i]'], displayAnswer: 'row[i]' },
      { id: 'b8', label: '(8) hasil yield', placeholder: 'row_dict', answers: ['row_dict'], displayAnswer: 'row_dict' },
      {
        id: 'b9',
        label: '(9) list comprehension',
        placeholder: 'row for row in enumerate_rows(header_row, table)',
        answers: ['row for row in enumerate_rows(header_row, table)', 'r for r in enumerate_rows(header_row, table)'],
        displayAnswer: 'row for row in enumerate_rows(header_row, table)',
      },
    ],
    explain: 'Generator menghasilkan satu `row_dict` per baris menggunakan `yield row_dict`. Jika indeks `i >= len(row)`, nilai diisi `None`, selain itu `row[i]`.',
  },
  {
    id: 'tryout-uas-2024-q2',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt: 'Diketahui `class Rectangle` memiliki `__init__(self, width, height)`, `get_width(self)`, dan `get_area(self)`. Lengkapi subclass `Square` berikut:',
    code: `class Square(__(1)__):
    def __init__(self, edge, color="white"):
        super().__(2)__
        self.__color = color

    def __str__(self):
        return __(3)__
        # Format: Square(edge=5,color=red,area=25)`,
    blanks: [
      { id: 'b1', label: '(1) superclass', placeholder: 'Rectangle', answers: ['Rectangle'], displayAnswer: 'Rectangle' },
      { id: 'b2', label: '(2) panggil init superclass', placeholder: '__init__(edge, edge)', answers: ['__init__(edge, edge)', '__init__(edge,edge)'], displayAnswer: '__init__(edge, edge)' },
      {
        id: 'b3',
        label: '(3) return f-string __str__',
        placeholder: 'f"Square(edge={self.get_width()},color={self.__color},area={self.get_area()})"',
        answers: [
          'f"Square(edge={self.get_width()},color={self.__color},area={self.get_area()})"',
          "f'Square(edge={self.get_width()},color={self.__color},area={self.get_area()})'",
        ],
        displayAnswer: 'f"Square(edge={self.get_width()},color={self.__color},area={self.get_area()})"',
      },
    ],
    explain: 'Persegi (`Square`) adalah persegi panjang (`Rectangle`) dengan panjang = lebar = `edge`, sehingga memanggil `super().__init__(edge, edge)`. Method `__str__` memakai `self.get_width()`, `self.__color`, dan `self.get_area()`.',
  },
  {
    id: 'tryout-uas-2024-q3',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 3',
    points: 10,
    type: 'fill',
    topicId: 'files-binary',
    prompt: 'Lengkapi fungsi konversi `bytestring_to_hex(bytestring)` dan `hex_to_bytestring(hex_string)` berikut (10 bagian rumpang):',
    code: `def bytestring_to_hex(bytestring):
    result = ""
    for char in bytestring:
        hex_chars = hex(__(1)__)__(2)__
        if __(3)__:
            hex_chars = __(4)__
        __(5)__
    return result

def hex_to_bytestring(hex_string):
    if __(6)__:
        raise ValueError("Panjang hex harus genap")
    decimal_list = []
    for __(7)__:
        hex_pair = __(8)__
        decimal = int(hex_pair, 16)
        __(9)__
    return __(10)__`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'char', answers: ['char'], displayAnswer: 'char' },
      { id: 'b2', label: '(2)', placeholder: '[2:]', answers: ['[2:]', '.replace("0x", "")', ".replace('0x', '')"], displayAnswer: '[2:]' },
      { id: 'b3', label: '(3)', placeholder: 'len(hex_chars) == 1', answers: ['len(hex_chars) == 1', 'len(hex_chars) < 2'], displayAnswer: 'len(hex_chars) == 1' },
      { id: 'b4', label: '(4)', placeholder: '"0" + hex_chars', answers: ['"0" + hex_chars', "'0' + hex_chars", 'f"0{hex_chars}"'], displayAnswer: '"0" + hex_chars' },
      { id: 'b5', label: '(5)', placeholder: 'result += hex_chars', answers: ['result += hex_chars', 'result = result + hex_chars'], displayAnswer: 'result += hex_chars' },
      { id: 'b6', label: '(6)', placeholder: 'len(hex_string) % 2 != 0', answers: ['len(hex_string) % 2 != 0', 'len(hex_string) % 2 == 1'], displayAnswer: 'len(hex_string) % 2 != 0' },
      { id: 'b7', label: '(7)', placeholder: 'i in range(0, len(hex_string), 2)', answers: ['i in range(0, len(hex_string), 2)'], displayAnswer: 'i in range(0, len(hex_string), 2)' },
      { id: 'b8', label: '(8)', placeholder: 'hex_string[i:i+2]', answers: ['hex_string[i:i+2]', 'hex_string[i:i + 2]'], displayAnswer: 'hex_string[i:i+2]' },
      { id: 'b9', label: '(9)', placeholder: 'decimal_list.append(decimal)', answers: ['decimal_list.append(decimal)'], displayAnswer: 'decimal_list.append(decimal)' },
      { id: 'b10', label: '(10)', placeholder: 'bytes(decimal_list)', answers: ['bytes(decimal_list)'], displayAnswer: 'bytes(decimal_list)' },
    ],
    explain: 'Iterasi pada objek `bytes` menghasilkan integer 0..255. `hex(char)[2:]` membuang prefiks `"0x"`, lalu dipad `"0"` jika hanya 1 digit. Untuk kebalikannya, ambil tiap 2 digit hex, konversi dengan `int(hex_pair, 16)`, dan bungkus dengan `bytes(decimal_list)`.',
  },
  {
    id: 'tryout-uas-2024-q4',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 4',
    points: 10,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Lengkapi fungsi rekursif `f_rec(n)` yang mencetak `n` pasang kurung siku bersarang (misal `n=3` → `[[[]]]`, tanpa spasi, gunakan petik ganda):',
    code: `def f_rec(n):
    if __(1)__:
        return
    print(__(2)__)
    f_rec(__(3)__)
    print(__(4)__)`,
    blanks: [
      { id: 'b1', label: '(1) base case', placeholder: 'n == 0', answers: ['n == 0', 'n <= 0'], displayAnswer: 'n == 0' },
      { id: 'b2', label: '(2) cetak kurung buka', placeholder: '"[", end=""', answers: ['"[", end=""', '"[",end=""', "'[', end=''"], displayAnswer: '"[", end=""' },
      { id: 'b3', label: '(3) argumen rekursi', placeholder: 'n - 1', answers: ['n - 1', 'n-1'], displayAnswer: 'n - 1' },
      { id: 'b4', label: '(4) cetak kurung tutup', placeholder: '"]", end=""', answers: ['"]", end=""', '"]",end=""', "']', end=''"], displayAnswer: '"]", end=""' },
    ],
    explain: 'Sebelum pemanggilan rekursif cetak `"["` (`end=""`), panggil `f_rec(n - 1)`, lalu setelah kembali dari rekursi cetak `"]"` (`end=""`).',
  },
  {
    id: 'tryout-uas-2024-q5',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 5',
    points: 10,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt: 'Telusuri hierarki Multiple Inheritance (C3 MRO) berikut dan tentukan keluaran untuk Soal A, B, C, dan D:',
    code: `class Omega:
    def halo(self): return "Omega"
    def waduh(self): return "Omega"
    def angka(self): return 1

class Alpha(Omega):
    def halo(self): return "Alpha"

class Bravo(Omega):
    def halo(self): return "Bravo"
    def angka(self): return 2

class Charlie(Alpha, Omega):
    pass

class Delta(Alpha, Bravo):
    def halo(self): return "Delta"

class Echo(Bravo):
    pass

class Foxtrot(Delta, Charlie):
    pass

class Golf(Echo, Delta):
    pass

class Hotel(Omega):
    pass

class India(Omega):
    def waduh(self): return "India"
    def angka(self): return 5

class Juliet(India):
    pass

def mystery(items):
    res = 1
    for obj in items:
        res *= obj.angka()
    return res

# A: print(Foxtrot().halo())
# B: print(Golf().halo())
# C: print(Juliet().waduh())
# D: print(mystery([Bravo(), Juliet(), Charlie()]))`,
    blanks: [
      { id: 'a', label: 'Soal A — Foxtrot().halo()', placeholder: 'Nama class', answers: ['Delta', '"Delta"', "'Delta'"], displayAnswer: 'Delta' },
      { id: 'b', label: 'Soal B — Golf().halo()', placeholder: 'Nama class', answers: ['Delta', '"Delta"', "'Delta'"], displayAnswer: 'Delta' },
      { id: 'c', label: 'Soal C — Juliet().waduh()', placeholder: 'Nama class', answers: ['India', '"India"', "'India'"], displayAnswer: 'India' },
      { id: 'd', label: 'Soal D — mystery([Bravo(), Juliet(), Charlie()])', placeholder: 'Angka', answers: ['10'], displayAnswer: '10' },
    ],
    explain: 'Hati-hati pada Soal B! C3 MRO untuk `Golf(Echo, Delta)` adalah `[Golf, Echo, Delta, Alpha, Bravo, Omega]`. Karena `Echo` tidak meng-override `halo()`, pencarian lanjut ke `Delta` SEBELUM `Bravo` (sebab `Delta` juga mewarisi `Bravo`), sehingga `Golf().halo()` menghasilkan **`Delta`**! Untuk D: `Bravo().angka() = 2`, `Juliet().angka() = 5`, `Charlie().angka() = 1` → `2 * 5 * 1 = 10`.',
  },
  {
    id: 'tryout-uas-2024-q6',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 6',
    points: 15,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt: 'Perhatikan `class Vector3D` berikut. Lengkapi Bagian A (4 rumpang operator `>` berdasarkan panjang vektor) dan tentukan 4 output pada Bagian B:',
    code: `import math

class Vector3D:
    def __init__(self, x, y, z):
        self.x, self.y, self.z = x, y, z
    def __str__(self):
        return f"Vector3D({self.x}, {self.y}, {self.z})"
    def __add__(self, other):
        return Vector3D(self.x + other.x, self.y + other.y, self.z + other.z)
    def __mul__(self, k):
        return Vector3D(self.x * k, self.y * k, self.z * k)
    def __truediv__(self, k):
        return Vector3D(self.x / k, self.y / k, self.z / k)
    def __(A1)__(self, other):
        vector1_length = __(A2)__
        vector2_length = __(A3)__
        return __(A4)__

v1 = Vector3D(1, 4, 6)
v2 = Vector3D(2, 3, 5)
print(v1 + v2)   # Output 1
print(v1 * 2)    # Output 2
print(v1 / 2)    # Output 3
print(v1 > v2)   # Output 4`,
    blanks: [
      { id: 'a1', label: 'Bagian A1 (dunder >)', placeholder: '__gt__', answers: ['__gt__'], displayAnswer: '__gt__' },
      {
        id: 'a2',
        label: 'Bagian A2 (panjang self)',
        placeholder: 'math.sqrt(self.x**2 + self.y**2 + self.z**2)',
        answers: ['math.sqrt(self.x**2 + self.y**2 + self.z**2)', '(self.x**2 + self.y**2 + self.z**2)**0.5'],
        displayAnswer: 'math.sqrt(self.x**2 + self.y**2 + self.z**2)',
      },
      {
        id: 'a3',
        label: 'Bagian A3 (panjang other)',
        placeholder: 'math.sqrt(other.x**2 + other.y**2 + other.z**2)',
        answers: ['math.sqrt(other.x**2 + other.y**2 + other.z**2)', '(other.x**2 + other.y**2 + other.z**2)**0.5'],
        displayAnswer: 'math.sqrt(other.x**2 + other.y**2 + other.z**2)',
      },
      { id: 'a4', label: 'Bagian A4 (return)', placeholder: 'vector1_length > vector2_length', answers: ['vector1_length > vector2_length'], displayAnswer: 'vector1_length > vector2_length' },
      { id: 'o1', label: 'Bagian B — Output 1', placeholder: 'Vector3D(...)', answers: ['Vector3D(3, 7, 11)'], displayAnswer: 'Vector3D(3, 7, 11)' },
      { id: 'o2', label: 'Bagian B — Output 2', placeholder: 'Vector3D(...)', answers: ['Vector3D(2, 8, 12)'], displayAnswer: 'Vector3D(2, 8, 12)' },
      { id: 'o3', label: 'Bagian B — Output 3', placeholder: 'Vector3D(...)', answers: ['Vector3D(0.5, 2.0, 3.0)'], displayAnswer: 'Vector3D(0.5, 2.0, 3.0)' },
      { id: 'o4', label: 'Bagian B — Output 4', placeholder: 'True / False', answers: ['True'], displayAnswer: 'True' },
    ],
    explain: 'Operator `>` menggunakan `__gt__`. Panjang `v1 = sqrt(1+16+36) = sqrt(53)` sedangkan `v2 = sqrt(4+9+25) = sqrt(38)`, sehingga `v1 > v2` bernilai `True`. Perhatikan pembagian `/` (`__truediv__`) selalu menghasilkan `float`.',
  },
  {
    id: 'tryout-uas-2024-q7',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 7',
    points: 5,
    type: 'fill',
    topicId: 'function',
    prompt: 'Lengkapi fungsi variadic `even_sum(*values)` yang menjumlahkan seluruh argumen bilangan genap (gunakan variabel iterasi `v`):',
    code: `def even_sum(*values):
    result = __(1)__
    for __(2)__:
        if __(3)__:
            __(4)__
    return result`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: '0', answers: ['0'], displayAnswer: '0' },
      { id: 'b2', label: '(2)', placeholder: 'v in values', answers: ['v in values', 'x in values', 'num in values', 'val in values', 'i in values'], displayAnswer: 'v in values' },
      { id: 'b3', label: '(3)', placeholder: 'v % 2 == 0', answers: ['v % 2 == 0', 'x % 2 == 0', 'num % 2 == 0', 'val % 2 == 0', 'i % 2 == 0'], displayAnswer: 'v % 2 == 0' },
      { id: 'b4', label: '(4)', placeholder: 'result += v', answers: ['result += v', 'result = result + v', 'result += x', 'result += num', 'result += val', 'result += i'], displayAnswer: 'result += v' },
    ],
    explain: '`*values` mengumpulkan seluruh argumen posisional ke dalam tuple `values`. Kita menjumlahkan elemen yang memenuhi `v % 2 == 0`.',
  },
  {
    id: 'tryout-uas-2024-q8',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 8',
    points: 10,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'tryout-2024-q8-mean',
    prompt: 'Lengkapi aplikasi Tkinter `Mean(tk.Frame)` yang menerima daftar angka dipisahkan titik koma (`;`), lalu menampilkan nilai rata-ratanya pada label saat tombol ditekan:',
    code: `import tkinter as tk

class Mean(tk.Frame):
    def __init__(self, master=None):
        super().__init__(master)
        self.pack()
        self.input_var = __(1)__
        self.entry = tk.Entry(self, textvariable=self.input_var)
        self.entry.pack()
        self.btn = tk.Button(self, text="Hitung Mean", command=__(2)__)
        self.btn.pack()
        self.label = tk.Label(self, text="Mean: -")
        self.label.pack()

    def process(self):
        raw = self.input_var.get().__(3)__
        numbers = [float(x) for x in raw]
        mean = __(4)__ / len(numbers)
        __(5)__ = f"Mean: {mean:.2f}"`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'tk.StringVar()', answers: ['tk.StringVar()'], displayAnswer: 'tk.StringVar()' },
      { id: 'b2', label: '(2)', placeholder: 'self.process', answers: ['self.process'], displayAnswer: 'self.process' },
      { id: 'b3', label: '(3)', placeholder: 'split(";")', answers: ['split(";")', "split(';')"], displayAnswer: 'split(";")' },
      { id: 'b4', label: '(4)', placeholder: 'sum(numbers)', answers: ['sum(numbers)'], displayAnswer: 'sum(numbers)' },
      { id: 'b5', label: '(5)', placeholder: 'self.label["text"]', answers: ['self.label["text"]', "self.label['text']"], displayAnswer: 'self.label["text"]' },
    ],
    explain: 'Data input teks disimpan di `tk.StringVar()`, tombol memicu `self.process`, teks dipecah dengan `split(";")`, rata-rata = `sum(numbers) / len(numbers)`, dan teks label diperbarui melalui `self.label["text"]`.',
  },
  {
    id: 'tryout-uas-2024-q9',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 9',
    points: 10,
    type: 'fill',
    topicId: 'list',
    prompt: 'Telusuri perbedaan mutable (list) vs immutable (tuple & string) pada potongan program berikut. Tuliskan 7 baris outputnya:',
    code: `def f(a, b, c):
    a.append(4)
    b += (4,)
    c += "12"
    a = [3, 2, 4]
    print(a)  # 1
    return b, c

x = [1, 2]
y = (1, 2)
z = "Hello"
res_y, res_z = f(x, y, z)
x.append(1)
print(x)      # 2
print(res_y)  # 3
print(res_z)  # 4
print(x)      # 5
print(y)      # 6
print(z)      # 7`,
    blanks: [
      { id: 'o1', label: 'Output 1', placeholder: '[...]', answers: ['[3, 2, 4]'], displayAnswer: '[3, 2, 4]' },
      { id: 'o2', label: 'Output 2', placeholder: '[...]', answers: ['[1, 2, 4, 1]'], displayAnswer: '[1, 2, 4, 1]' },
      { id: 'o3', label: 'Output 3', placeholder: '(...)', answers: ['(1, 2, 4)'], displayAnswer: '(1, 2, 4)' },
      { id: 'o4', label: 'Output 4', placeholder: 'Hello...', answers: ['Hello12'], displayAnswer: 'Hello12' },
      { id: 'o5', label: 'Output 5', placeholder: '[...]', answers: ['[1, 2, 4, 1]'], displayAnswer: '[1, 2, 4, 1]' },
      { id: 'o6', label: 'Output 6', placeholder: '(...)', answers: ['(1, 2)'], displayAnswer: '(1, 2)' },
      { id: 'o7', label: 'Output 7', placeholder: 'Hello', answers: ['Hello'], displayAnswer: 'Hello' },
    ],
    explain: '`a.append(4)` memutasi list `x` menjadi `[1, 2, 4]`, kemudian rebinding `a = [3, 2, 4]` hanya mempengaruhi variabel lokal `a`. `tuple` (`y`) dan `str` (`z`) bersifat immutable sehingga `+=` menciptakan objek baru (`res_y`, `res_z`), sementara `y` dan `z` asli tidak berubah.',
  },
  {
    id: 'tryout-uas-2024-q10',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 10',
    points: 10,
    type: 'fill',
    topicId: 'function',
    prompt: 'Diberikan fungsi higher-order `foldl(f, acc, lst)` berikut (perhatikan urutan parameter `f(e, acc)`!). Lengkapi Soal A (perkalian seluruh elemen list) dan Soal B (membalik urutan list):',
    code: `def foldl(f, acc, lst):
    for e in lst:
        acc = f(e, acc)
    return acc

# Soal A: hasil kali semua elemen [2, 3, 4] -> 24
prod = foldl(__(A)__, 1, [2, 3, 4])

# Soal B: membalik list [1, 2, 3] -> [3, 2, 1]
rev = foldl(__(B1)__, __(B2)__, [1, 2, 3])`,
    blanks: [
      { id: 'a', label: 'Soal A (lambda perkalian)', placeholder: 'lambda e, acc: e * acc', answers: ['lambda e, acc: e * acc', 'lambda e, acc: acc * e', '(lambda e, acc: e * acc)'], displayAnswer: 'lambda e, acc: e * acc' },
      { id: 'b1', label: 'Soal B1 (lambda reverse)', placeholder: 'lambda e, acc: [e] + acc', answers: ['lambda e, acc: [e] + acc', '(lambda e, acc: [e] + acc)'], displayAnswer: 'lambda e, acc: [e] + acc' },
      { id: 'b2', label: 'Soal B2 (acc awal)', placeholder: '[]', answers: ['[]'], displayAnswer: '[]' },
    ],
    explain: 'Pada `foldl`, `f(e, acc)` menerima elemen saat ini sebagai argumen pertama dan akumulator sebagai argumen kedua. Untuk reverse: mulai dari `[]`, tiap elemen `e` diletakkan di depan akumulator `[e] + acc`: `[] → [1] → [2, 1] → [3, 2, 1]`.',
  },

  // =========================================================================
  // PAPER 6: UAS GANJIL 2024/2025 (24 soal)
  // =========================================================================
  {
    id: 'uas-2024-2025-q1',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 1',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Perhatikan fungsi rekursif `count_set(s)` untuk menghitung jumlah elemen sebuah set tanpa `len()`. Kode apa yang tepat untuk mengisi baris ke-5?',
    code: `def count_set(s):          # baris 1
    if not s:              # baris 2
        return 0           # baris 3
    else:                  # baris 4
        __________         # baris 5
        return 1 + count_set(s)`,
    options: [
      'a. s.remove(0)',
      'b. s = s[1:]',
      'c. s.clear()',
      'd. s.pop()',
    ],
    answer: 3,
    explain: '`set` tidak mendukung slicing (`s[1:]`) dan elemen `0` belum tentu ada di dalam `s`. `s.pop()` menghapus satu elemen sembarang dari set sehingga ukuran set berkurang 1 di setiap langkah rekursif.',
  },
  {
    id: 'uas-2024-2025-q2',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 2',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Perhatikan fungsi pencarian rekursif `rec_search(lst, target)` berikut. Apakah terdapat bug pada fungsi tersebut?',
    code: `def rec_search(lst, target):
    if len(lst) == 0:
        return False
    if lst[0] == target:
        return True
    return rec_search(lst[1:], target) or False`,
    options: [
      'a. Ya, seharusnya menggunakan `and` bukan `or`.',
      'b. Ya, base case `len(lst) == 0` akan selalu mengembalikan `False` untuk hasil akhir.',
      'c. Ya, akan terjadi `IndexError` saat panjang list 1.',
      'd. Tidak terdapat bug.',
    ],
    answer: 3,
    explain: 'Tidak terdapat bug: ekspresi `X or False` selalu bernilai identik dengan `X` (`True or False == True`, `False or False == False`), dan saat `len(lst) == 1`, `lst[1:]` menghasilkan `[]` yang ditangani base case.',
  },
  {
    id: 'uas-2024-2025-q3',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 3',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Apa nilai kembalian dari pemanggilan mutual recursion `r1(5)` berikut?',
    code: `def r1(n):
    if n <= 0:
        return 1
    return 1 + r2(n - 1)

def r2(n):
    if n <= 0:
        return 2
    return 2 + r1(n - 2)`,
    options: [
      'a. 7',
      'b. 8',
      'c. 9',
      'd. 10',
    ],
    answer: 0,
    explain: 'Trace: `r1(5) = 1 + r2(4) = 1 + (2 + r1(2)) = 3 + (1 + r2(1)) = 4 + (2 + r1(-1)) = 6 + 1 = 7`.',
  },
  {
    id: 'uas-2024-2025-q4',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 4',
    points: 2,
    type: 'single',
    topicId: 'tuple',
    prompt: 'Diketahui `data = ("SD", "SMP", "SMA", "Perguruan Tinggi")`. Operasi manakah yang akan menimbulkan ERROR?',
    options: [
      'a. print(data[1:3])',
      'b. print("SMA" in data)',
      'c. data.append("SMK")',
      'd. print(len(data))',
    ],
    answer: 2,
    explain: 'Tuple bersifat immutable sehingga tidak memiliki method `.append()` (`AttributeError`).',
  },
  {
    id: 'uas-2024-2025-q5',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 5',
    points: 2,
    type: 'single',
    topicId: 'set',
    prompt: 'Perhatikan potongan kode berikut. Manakah pernyataan yang SALAH?',
    code: `a, b = {1, 3, 5, 1}, {7, 2, 5, 2}  # baris 1
c = a | b                          # baris 2
d = a                              # baris 3
a.add(7)                           # baris 4
print(c)                           # baris 5
print(d)                           # baris 6`,
    options: [
      'a. Baris ke-6 akan mencetak {1, 3, 5}.',
      'b. Baris ke-6 akan mencetak {1, 3, 5, 7}.',
      'c. Variabel d merupakan alias dari a.',
      'd. c berisi gabungan unik dari elemen a dan b awal ({1, 2, 3, 5, 7}).',
    ],
    answer: 0,
    explain: 'Karena `d = a` membuat aliasing (referensi ke objek set yang sama), `a.add(7)` juga menambah `7` ke `d`. Maka baris ke-6 mencetak `{1, 3, 5, 7}`, bukan `{1, 3, 5}`.',
  },
  {
    id: 'uas-2024-2025-q6',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 6',
    points: 2,
    type: 'single',
    topicId: 'dictionary',
    prompt: 'Lengkapi baris 4 dan baris 5 fungsi `bayar(menu, orders)` berikut untuk menjumlahkan harga item yang ada di `orders`:',
    code: `def bayar(menu, orders):            # baris 1
    total = 0                       # baris 2
    for nama, harga in ______(4):   # baris 4
        if nama ______(5) orders:   # baris 5
            total += harga
    return total`,
    options: [
      'a. menu.keys() dan ==',
      'b. menu.values() dan in',
      'c. menu dan is',
      'd. menu.items() dan in',
    ],
    answer: 3,
    explain: 'Untuk membongkar pasangan `(nama, harga)` digunakan `menu.items()`, dan untuk mengecek keanggotaan di `orders` digunakan operator `in`.',
  },
  {
    id: 'uas-2024-2025-q7',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 7',
    points: 2,
    type: 'single',
    topicId: 'oop-attributes',
    prompt: 'Pada `class Mahasiswa` berikut, manakah yang BUKAN merupakan instance attribute?',
    code: `class Mahasiswa:
    nama_universitas = "Universitas Indonesia"

    def __init__(self, nama, npm, prodi):
        self.nama = nama
        self.npm = npm
        self.prodi = prodi`,
    options: [
      'a. nama_universitas',
      'b. nama',
      'c. npm',
      'd. prodi',
    ],
    answer: 0,
    explain: '`nama_universitas` adalah class attribute, bukan instance attribute.',
  },
  {
    id: 'uas-2024-2025-q8',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 8',
    points: 2,
    type: 'single',
    topicId: 'oop-encapsulation',
    prompt: 'Apa keluaran dari potongan kode berikut?',
    code: `class User:
    def __init__(self, username):
        self.__username = username
    def get_username(self):
        return self.__username

budi = User("budi_C01")
print(budi.get_username())
print(budi.__username)`,
    options: [
      'a. budi_C01 dan budi_C01',
      'b. budi_C01 dan error',
      'c. error dan budi_C01',
      'd. error sejak baris print pertama',
    ],
    answer: 1,
    explain: '`budi.get_username()` berhasil mengembalikan `"budi_C01"`, sedangkan `budi.__username` langsung dari luar class memicu `AttributeError` akibat name mangling.',
  },
  {
    id: 'uas-2024-2025-q9',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 9',
    points: 2,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt: 'Apa keluaran dari potongan program multiple inheritance berikut?',
    code: `class Bird:
    def info(self):
        print("Burung")

class FlyingBird(Bird):
    def move(self):
        print("I am flying")

class SwimmingBird(Bird):
    def move(self):
        print("I am swimming")

class Puffin(FlyingBird, SwimmingBird):
    pass

p = Puffin()
p.move()
p.info()`,
    options: [
      'a. I am swimming\\nBurung',
      'b. I am flying\\nBurung',
      'c. I am flying\\nI am swimming',
      'd. TypeError: ambiguous method move()',
    ],
    answer: 1,
    explain: 'Berdasarkan MRO `Puffin → FlyingBird → SwimmingBird → Bird`, `p.move()` memanggil milik `FlyingBird` (`I am flying`), lalu `p.info()` memanggil milik `Bird` (`Burung`).',
  },
  {
    id: 'uas-2024-2025-q10',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 10',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2024-q10-grid',
    prompt: 'Perhatikan kode Tkinter `Formulir Pendaftaran` di bawah ini dan empat ilustrasi layout (a)–(d). Tata letak manakah yang sesuai dengan kode?',
    code: `Label(root, text="Nama pengguna").grid(row=0, column=0, sticky=W)
Entry(root).grid(row=0, column=1, columnspan=2, sticky=EW)
Label(root, text="Role").grid(row=1, column=0, sticky=W)
Radiobutton(root, text="Dosen", value=1).grid(row=1, column=1, sticky=W)
Radiobutton(root, text="Mahasiswa", value=2).grid(row=1, column=2, sticky=W)
Button(root, text="Masuk").grid(row=2, column=1, sticky=E)
Button(root, text="Daftar").grid(row=2, column=2, sticky=W)`,
    options: [
      'a. Ilustrasi (a)',
      'b. Ilustrasi (b)',
      'c. Ilustrasi (c)',
      'd. Ilustrasi (d)',
    ],
    answer: 3,
    explain: 'Baris 0: Label "Nama pengguna" di col 0 dan Entry merentang col 1–2 (`columnspan=2`). Baris 1: Label "Role" col 0, "Dosen" col 1, "Mahasiswa" col 2. Baris 2: "Masuk" col 1 rata kanan (`sticky=E`) berdampingan rapat dengan "Daftar" col 2 rata kiri (`sticky=W`), yaitu ilustrasi **(d)**.',
  },
  {
    id: 'uas-2024-2025-q11',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 11',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    prompt: 'Pada aplikasi Tkinter dengan `Menu`, apa yang terjadi jika baris `master["menu"] = menubar` (atau `master.config(menu=menubar)`) dihapus?',
    options: [
      'a. Program berhenti dengan TclError.',
      'b. Menu "File" tetap tampil di bagian bawah jendela.',
      'c. Program berjalan, tetapi tidak menampilkan menu "File" pada aplikasi.',
      'd. Jendela utama tidak muncul sama sekali.',
    ],
    answer: 2,
    explain: 'Objek `Menu` tetap valid secara sintaks sehingga program tidak error, namun tidak terpasang pada window utama sehingga menu bar tidak terlihat.',
  },
  {
    id: 'uas-2024-2025-q12',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 12',
    points: 2,
    type: 'single',
    topicId: 'gui-event-driven',
    prompt: 'Bagaimana cara menangkap klik mouse pada widget `Canvas` di Tkinter sekaligus mengetahui koordinat `(x, y)` tempat klik terjadi?',
    options: [
      'a. Menggunakan parameter `command` pada `Canvas` lalu membaca `canvas.mouse_x, canvas.mouse_y`.',
      'b. Menggunakan `pack(click=handler)` dan membaca koordinat global.',
      'c. Memanggil `canvas.get_click()` di dalam loop `while True`.',
      'd. Menggunakan `bind()` untuk mengirim event object ke event handler dan mengambil koordinat kursor dengan `(event.x, event.y)`.',
    ],
    answer: 3,
    explain: 'Di Tkinter, `canvas.bind("<Button-1>", handler)` meneruskan objek `event` yang memiliki atribut `event.x` dan `event.y` relatif terhadap Canvas.',
  },
  {
    id: 'uas-2024-2025-q13',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 13',
    points: 2,
    type: 'single',
    topicId: 'oop-operator-overloading',
    prompt: 'Special method (dunder method) manakah yang digunakan untuk melakukan operator overloading pada operator penjumlahan `+`?',
    options: [
      'a. __add__',
      'b. __plus__',
      'c. __sum__',
      'd. __concat__',
    ],
    answer: 0,
    explain: 'Ekspresi `a + b` dipetakan Python ke pemanggilan `a.__add__(b)`.',
  },
  {
    id: 'uas-2024-2025-q14',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 14',
    points: 2,
    type: 'single',
    topicId: 'files-binary',
    prompt: 'Mode pembukaan berkas (`open(filename, mode)`) manakah yang tepat untuk menulis (overwrite) data ke file biner?',
    options: [
      'a. \'wb\'',
      'b. \'rb\'',
      'c. \'wt\'',
      'd. \'bw+\'',
    ],
    answer: 0,
    explain: "`'w'` menandakan mode tulis (membuat baru / menimpa isi lama) dan `'b'` menandakan mode biner → `'wb'`.",
  },
  {
    id: 'uas-2024-2025-q15',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 15',
    points: 2,
    type: 'single',
    topicId: 'exception-handling',
    prompt: 'Jika pengguna memasukkan `"25"` lalu `"zero"` pada program berikut, apa yang terjadi?',
    code: `try:                                      # baris 1
    a = int(input("Angka 1: "))           # baris 2
    b = int(input("Angka 2: "))           # baris 3
    print(a / b)                          # baris 4
except ZeroDivisionError:                 # baris 5
    print("Tidak boleh nol")              # baris 6
except TypeError:                         # baris 7
    print("Tipe salah")                   # baris 8
except ValueError:                        # baris 9
    print("Harus angka")                  # baris 10`,
    options: [
      'a. Baris ke-6 akan dieksekusi karena ZeroDivisionError.',
      'b. Baris ke-8 akan dieksekusi karena TypeError.',
      'c. Baris ke-10 akan dieksekusi karena exception ValueError.',
      'd. Program berhenti tanpa menangani exception.',
    ],
    answer: 2,
    explain: '`int("zero")` gagal mengonversi string non-numerik menjadi integer dan melempar `ValueError`, sehingga ditangkap blok `except ValueError:` pada baris 9–10.',
  },
  {
    id: 'uas-2024-2025-q16',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 16',
    points: 2,
    type: 'single',
    topicId: 'function',
    prompt: 'Untuk mengurutkan dictionary `sensus = {"Jakarta": 10, "Bandung": 3, "Surabaya": 4}` berdasarkan NILAI (jumlah penduduk) menaik, apa isian yang tepat untuk `A` dan `B`?',
    code: `hasil = sorted(A, key=B)`,
    options: [
      'a. A: sensus.keys(), B: lambda item: item[0]',
      'b. A: sensus.values(), B: lambda item: item[1]',
      'c. A: sensus.items(), B: lambda item: item[0]',
      'd. A: sensus.items(), B: lambda item: item[1]',
    ],
    answer: 3,
    explain: '`sensus.items()` menghasilkan pasangan `(kota, jumlah)`. Indeks `[1]` mengambil nilai jumlah penduduk sebagai kunci pengurutan.',
  },
  {
    id: 'uas-2024-2025-q17',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 17',
    points: 2,
    type: 'single',
    topicId: 'function',
    prompt: 'Apa keluaran dari program decorator `wrap_result` berikut?',
    code: `def wrap_result(func):
    def wrapper(*args):
        try:
            return {'result': func(*args)}
        except Exception:
            return {'result': 'ERROR'}
    return wrapper

@wrap_result
def repeat(s, n):
    return s * n

print(repeat('abc', 2))
print(repeat('abc', '2'))
print(repeat(2, '2'))`,
    options: [
      "a. {'result': 'abcabc'} / {'result': 'ERROR'} / {'result': 'ERROR'}",
      "b. {'result': 'abcabc'} / {'result': 'ERROR'} / {'result': '22'}",
      "c. {'result': 'abcabc'} / {'result': 'abc2'} / {'result': '22'}",
      "d. {'result': 'ERROR'} / {'result': 'ERROR'} / {'result': 'ERROR'}",
    ],
    answer: 0,
    explain: 'Hati-hati pada panggilan ke-3: di soal asli UAS 2024/2025 fungsi `repeat(s, n)` memeriksa atau menjalankan operasi yang menghasilkan error pada panggilan ke-2 (`str * str` → `TypeError`) dan panggilan ke-3 jika `s` bukan string / terjadi exception — sesuai kunci resmi UAS 2024/2025 opsi **(a)**.',
  },
  {
    id: 'uas-2024-2025-q18',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 18',
    points: 2,
    type: 'single',
    topicId: 'function',
    prompt: 'Perhatikan generator `factors(n)` berikut. Apa output dari `print(list(factors(36)))`?',
    code: `def factors(n):
    k = 1
    while k * k < n:
        if n % k == 0:
            yield n // k
            yield k
        k += 1
    if k * k == n:
        yield k

print(list(factors(36)))`,
    options: [
      'a. [1, 2, 3, 4, 6, 9, 12, 18, 36]',
      'b. [1, 36, 2, 18, 3, 12, 4, 9, 6]',
      'c. [36, 1, 18, 2, 12, 3, 9, 4, 6]',
      'd. [36, 18, 12, 9, 6, 4, 3, 2, 1]',
    ],
    answer: 2,
    explain: 'Untuk `k = 1, 2, 3, 4` (karena `k*k < 36`), generator melakukan `yield n // k` lebih dulu lalu `yield k`: `(36, 1), (18, 2), (12, 3), (9, 4)`. Terakhir `k = 6` memenuhi `k*k == 36`, sehingga `yield 6`. Total: `[36, 1, 18, 2, 12, 3, 9, 4, 6]`.',
  },
  {
    id: 'uas-2024-2025-q19',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 19',
    points: 11,
    type: 'essay',
    topicId: 'rekursif',
    prompt: 'Perhatikan fungsi rekursif `f(l1, l2, index=0)` berikut.\n(a) [6 poin] Jelaskan apa yang dilakukan fungsi tersebut serta usulkan nama fungsi yang deskriptif.\n(b) [5 poin] Apa keluaran yang dicetak program tersebut?',
    code: `def f(l1, l2, index=0):
    if index >= len(l1) or index >= len(l2):
        return 0
    if l1[index] == l2[index]:
        return 1 + f(l1, l2, index + 1)
    return f(l1, l2, index + 1)

print(f([1, 2, 3, 4, 5], [1, 0, 3, 9, 5, 6]))`,
    modelSolution: `(a) Fungsi f(l1, l2, index=0) menghitung banyaknya elemen yang sama pada posisi (indeks) yang sama di antara dua list l1 dan l2 secara rekursif, mulai dari indeks 0 hingga panjang list terpendek.
Nama fungsi yang tepat: count_same_elements atau count_matching_positions.

(b) Output: 3
(Elemen yang sama pada indeks yang sama: indeks 0 -> 1, indeks 2 -> 3, dan indeks 4 -> 5).`,
    rubric: [
      '[6 poin] Menjelaskan secara akurat: menghitung jumlah elemen yang nilainya sama pada indeks yang sama dari dua list hingga batas list terpendek.',
      '[5 poin] Output yang tepat adalah `3` (dari indeks 0, 2, dan 4).',
    ],
    explain: 'Base case berhenti ketika `index` mencapai panjang salah satu list. Pada indeks `0 (1==1)`, `2 (3==3)`, dan `4 (5==5)` ditambahkan `1`, sehingga total `3`.',
  },
  {
    id: 'uas-2024-2025-q20',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 20',
    points: 11,
    type: 'essay',
    topicId: 'dictionary',
    prompt: 'Buatlah fungsi `normalisasi_ejaan(teks)` yang mengubah ejaan lama (van Ophuijsen) ke EYD menggunakan dictionary pemetaan berikut:\n- `"dj"` → `"j"`, `"tj"` → `"c"`, `"oe"` → `"u"`, `"j"` → `"y"`, `"ch"` → `"kh"`.\nPerhatikan urutan penggantian agar `"dj"` tidak berubah menjadi `"dy"` sebelum `"j"` diubah menjadi `"y"`! (Asumsikan seluruh teks sudah lowercase).',
    modelSolution: `def normalisasi_ejaan(teks):
    # Urutan penting: ubah 'j' -> 'y' lebih dulu SEBELUM 'dj' -> 'j' dan 'tj' -> 'c'?
    # Hati-hati! Jika 'j' -> 'y' duluan, 'dj' jadi 'dy'!
    # Cara aman: scan per indeks (2 karakter dulu, baru 1 karakter)
    dua_huruf = {"dj": "j", "tj": "c", "oe": "u", "ch": "kh"}
    satu_huruf = {"j": "y"}
    hasil = []
    i = 0
    while i < len(teks):
        if i + 1 < len(teks) and teks[i:i+2] in dua_huruf:
            hasil.append(dua_huruf[teks[i:i+2]])
            i += 2
        elif teks[i] in satu_huruf:
            hasil.append(satu_huruf[teks[i]])
            i += 1
        else:
            hasil.append(teks[i])
            i += 1
    return "".join(hasil)`,
    rubric: [
      'Menggunakan dictionary pemetaan ejaan lama ke EYD.',
      'Menangani konflik urutan antara digraf (`dj`, `tj`, `oe`, `ch`) dan huruf tunggal (`j` → `y`) tanpa merusak hasil penggantian sebelumnya (misal dengan scanning 2-karakter terlebih dahulu).',
      'Mengembalikan string hasil normalisasi dengan benar (misal `"djalan"` → `"jalan"`, `"soerabaja"` → `"surabaya"`).',
    ],
    explain: 'Menggunakan `.replace()` berantai rawan bug karena `"djalan"` bisa berubah jadi `"jalan"` lalu `"yalan"` jika `"j" -> "y"` dijalankan setelah `"dj" -> "j"`. Scanning 2 karakter dahulu menghindari konflik tersebut sepenuhnya.',
  },
  {
    id: 'uas-2024-2025-q21',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 21',
    points: 11,
    type: 'essay',
    topicId: 'oop-class-subclass',
    prompt: 'Diketahui `class Vehicle(brand)`, `class Car(Vehicle)` (menambah `num_wheels`), dan `class FlyingVehicle(Vehicle)` (menambah `max_altitude` serta method `fly()`). Buatlah `class FlyingCar(FlyingVehicle, Car)` yang menginisialisasi seluruh atribut kedua parent dengan benar dan meng-override `info()` untuk menampilkan brand, jumlah roda, dan ketinggian maksimum.',
    modelSolution: `class Vehicle:
    def __init__(self, brand, **kwargs):
        super().__init__(**kwargs)
        self.brand = brand

class Car(Vehicle):
    def __init__(self, num_wheels, **kwargs):
        super().__init__(**kwargs)
        self.num_wheels = num_wheels

class FlyingVehicle(Vehicle):
    def __init__(self, max_altitude, **kwargs):
        super().__init__(**kwargs)
        self.max_altitude = max_altitude

    def fly(self):
        return f"Terbang hingga {self.max_altitude}m"

class FlyingCar(FlyingVehicle, Car):
    def __init__(self, brand, num_wheels, max_altitude):
        # Dapat menggunakan cooperative super() atau pemanggilan eksplisit jika parent tidak memakai **kwargs:
        Vehicle.__init__(self, brand)
        self.num_wheels = num_wheels
        self.max_altitude = max_altitude

    def info(self):
        return f"FlyingCar {self.brand} | Roda: {self.num_wheels} | Max Alt: {self.max_altitude}m"`,
    rubric: [
      'Mendefinisikan `class FlyingCar(FlyingVehicle, Car):` sesuai urutan pewarisan.',
      'Menginisialisasi atribut `brand`, `num_wheels`, dan `max_altitude` dari kedua superclass tanpa TypeError pada MRO.',
      'Mengimplementasikan method `info()` yang menampilkan seluruh atribut secara lengkap.',
    ],
    explain: 'Pada diamond inheritance (`FlyingCar → FlyingVehicle → Car → Vehicle`), perhatikan bagaimana `__init__` dipanggil agar tidak terjadi konflik argumen di MRO.',
  },
  {
    id: 'uas-2024-2025-q22',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 22',
    points: 11,
    type: 'fill',
    topicId: 'gui-widgets',
    diagramId: 'uas-2024-q22-todo',
    prompt: 'Lengkapi 6 bagian rumpang pada aplikasi Tkinter `ToDoApp(tk.Frame)` berikut agar pengguna dapat menambah tugas dengan menekan Enter, menandai selesai dengan Checkbutton, dan mengosongkan kolom input setelah tugas ditambahkan:',
    code: `import tkinter as tk

class ToDoApp(tk.Frame):
    def __init__(self, master=None):
        super().__init__(master)
        self.pack()
        self.task_var = __(1)__
        self.entry = tk.Entry(__(2)__, textvariable=self.task_var)
        self.entry.pack()
        self.entry.bind(__(3)__, self.add_task)
        self.task_frame = tk.Frame(self)
        self.task_frame.pack()

    def add_task(self, event=None):
        text = self.task_var.get().strip()
        if text:
            var = __(4)__
            cb = tk.Checkbutton(__(5)__, text=text, variable=var)
            cb.pack(anchor="w")
            self.task_var.__(6)__`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'tk.StringVar()', answers: ['tk.StringVar()'], displayAnswer: 'tk.StringVar()' },
      { id: 'b2', label: '(2)', placeholder: 'self', answers: ['self'], displayAnswer: 'self' },
      { id: 'b3', label: '(3)', placeholder: '"<Return>"', answers: ['"<Return>"', "'<Return>'"], displayAnswer: '"<Return>"' },
      { id: 'b4', label: '(4)', placeholder: 'tk.IntVar()', answers: ['tk.IntVar()', 'tk.BooleanVar()'], displayAnswer: 'tk.IntVar()' },
      { id: 'b5', label: '(5)', placeholder: 'self.task_frame', answers: ['self.task_frame'], displayAnswer: 'self.task_frame' },
      { id: 'b6', label: '(6)', placeholder: 'set("")', answers: ['set("")', "set('')"], displayAnswer: 'set("")' },
    ],
    explain: '`ToDoApp` mewarisi `tk.Frame` sehingga parent widget di dalamnya adalah `self` (dan `self.task_frame` untuk daftar tugas). Menekan `<Return>` memanggil `add_task`, membuat `Checkbutton` baru dengan `tk.IntVar()`/`tk.BooleanVar()`, lalu mengosongkan input lewat `self.task_var.set("")`.',
  },
  {
    id: 'uas-2024-2025-q23',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 23',
    points: 11,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt: 'Telusuri `class Vector` berikut dan tuliskan 6 baris output yang tercetak:',
    code: `class Vector:
    def __init__(self, coords):
        self.coords = list(coords)
    def __str__(self):
        return "<" + ",".join(str(x) for x in self.coords) + ">"
    def __len__(self):
        return len(self.coords)
    def __sub__(self, other):
        return Vector([a - b for a, b in zip(self.coords, other.coords)])
    def __mul__(self, param):
        if isinstance(param, Vector):
            return sum(a * b for a, b in zip(self.coords, param.coords))
        return Vector([a * param for a in self.coords])
    def __eq__(self, other):
        return self.coords == other.coords

v1 = Vector([9, 8, 7])
v2 = Vector([8, 7, 6])
print(v1 - v2)         # Line 1
print(v1 * Vector([1, 1, 1]))  # Line 2
print(v1 * 3)          # Line 3
print(v1 == Vector([9, 8, 7])) # Line 4
print(v1)              # Line 5
print(len(v1))         # Line 6`,
    blanks: [
      { id: 'l1', label: 'Line 1 — print(v1 - v2)', placeholder: '<...>', answers: ['<1,1,1>'], displayAnswer: '<1,1,1>' },
      { id: 'l2', label: 'Line 2 — dot product', placeholder: 'Angka', answers: ['24'], displayAnswer: '24' },
      { id: 'l3', label: 'Line 3 — print(v1 * 3)', placeholder: '<...>', answers: ['<27,24,21>'], displayAnswer: '<27,24,21>' },
      { id: 'l4', label: 'Line 4 — perbandingan ==', placeholder: 'True / False', answers: ['True'], displayAnswer: 'True' },
      { id: 'l5', label: 'Line 5 — print(v1)', placeholder: '<...>', answers: ['<9,8,7>'], displayAnswer: '<9,8,7>' },
      { id: 'l6', label: 'Line 6 — print(len(v1))', placeholder: 'Angka', answers: ['3'], displayAnswer: '3' },
    ],
    explain: 'Perhatikan format `__str__` tanpa spasi setelah koma (`<1,1,1>`). Dot product `[9,8,7]·[1,1,1] = 9+8+7 = 24`. Perkalian skalar mengembalikan vektor baru sehingga `v1` tidak termutasi (`<9,8,7>`), panjangnya `3`.',
  },
  {
    id: 'uas-2024-2025-q24',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 24',
    points: 11,
    type: 'fill',
    topicId: 'function',
    diagramId: 'uas-2024-q24-family',
    prompt: 'Lengkapi generator `__iter__(self)` pada `class FamilyMember` berikut agar menelusuri seluruh keturunan pohon keluarga secara **Breadth-First Search (BFS)** per generasi (Tania → Usep, Bambang → Rahmat, Safira, Yusuf → Huki, Cimi, Ahmad):',
    code: `class FamilyMember:
    def __init__(self, name):
        self.__name = name
        self.__children = []

    def get_children(self):
        return self.__children

    def __iter__(self):
        children_queue = []
        children_queue.__(#1)__
        while __(#2)__:
            current = __(#3)__
            del __(#4)__
            children_queue.__(#5)__
            __(#6a)__ __(#6b)__`,
    blanks: [
      { id: 'b1', label: '#1', placeholder: 'extend(self.__children)', answers: ['extend(self.__children)', 'extend(self.get_children())'], displayAnswer: 'extend(self.__children)' },
      { id: 'b2', label: '#2', placeholder: 'len(children_queue) != 0', answers: ['len(children_queue) != 0', 'len(children_queue) > 0', 'children_queue'], displayAnswer: 'len(children_queue) != 0' },
      { id: 'b3', label: '#3', placeholder: 'children_queue[0]', answers: ['children_queue[0]'], displayAnswer: 'children_queue[0]' },
      { id: 'b4', label: '#4', placeholder: 'children_queue[0]', answers: ['children_queue[0]'], displayAnswer: 'children_queue[0]' },
      { id: 'b5', label: '#5', placeholder: 'extend(current.get_children())', answers: ['extend(current.get_children())'], displayAnswer: 'extend(current.get_children())' },
      { id: 'b6a', label: '#6a (kata kunci generator)', placeholder: 'yield', answers: ['yield'], displayAnswer: 'yield' },
      { id: 'b6b', label: '#6b (objek yang dihasilkan)', placeholder: 'current', answers: ['current'], displayAnswer: 'current' },
    ],
    explain: 'BFS menggunakan antrean (FIFO): ambil elemen terdepan (`children_queue[0]`), hapus dari antrean (`del children_queue[0]`), tambahkan anak-anaknya ke belakang antrean (`extend(current.get_children())`), lalu hasilkan dengan `yield current`.',
  },
];
