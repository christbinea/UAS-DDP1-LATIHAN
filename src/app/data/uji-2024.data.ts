import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2024: UjiQuestion[] = [
  // =========================================================================
  // TRYOUT UAS 2024 — Ujian Akhir Semester (copy) (tryout-uas-2024) — 10 Soal, 100 Poin
  // =========================================================================
  {
    id: 'tryout-uas-2024-q1',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 1',
    points: 10,
    type: 'fill',
    topicId: 'dictionary',
    prompt:
      '[Menguji Sub-CPMK 3, 7, 13] Enumerate Rows as Dictionaries\n\nPak Bambang ingin mengubah data nilai yang ia miliki, yang sebelumnya berupa sebuah list of lists untuk tabel data dan sebuah list untuk nama-nama kolom (header row), menjadi sebuah list of dictionaries.\n\nPak Bambang meminta kalian untuk membuat sebuah fungsi generator, yang akan menghasilkan satu dictionary untuk setiap baris.\n\nSebuah elemen pada dictionary terdiri dari key dan value. Dictionary yang dihasilkan oleh fungsi generator ini memiliki key berupa nama kolom tersebut, dan value berupa data yang ada di kolom dan baris tersebut. Jika panjang suatu baris tidak sesuai dengan jumlah kolom, maka value untuk kolom pada baris tersebut menjadi None.\n\nContoh:\n>>> header_row = ["nama", "npm"]\n>>> table = [["Bambang Sudrajat", 23051],\n             ["Safira Sudrajat"]]\n>>> generator_object = enumerate_rows(header_row, table)\n>>> next(generator_object)\n{\'nama\': \'Bambang Sudrajat\', \'npm\': 23051}\n>>> next(generator_object)\n{\'nama\': \'Safira Sudrajat\', \'npm\': None}\n\nLengkapi kode berikut:',
    code: `def enumerate_rows(header_row, table):
    for ____(1)____ :
        ____(2)____
        for ____(3)____ :
            # HINT: Value untuk kolom tersebut menjadi None
            #       jika panjang baris kurang dari yang seharusnya
            if ____(4)____ :
                row_dict[ ____(5)____ ] = None
            else:
                row_dict[ ____(6)____ ] = ____(7)____
        yield ____(8)____

# HINT: Buat list of dictionary dari hasil generator
print( [ ____(9)____ ] )`,
    blanks: [
      { id: 'b1', label: '(1)', answers: ['row in table'], displayAnswer: 'row in table' },
      { id: 'b2', label: '(2)', answers: ['row_dict = {}', 'row_dict = dict()'], displayAnswer: 'row_dict = {}' },
      {
        id: 'b3',
        label: '(3)',
        answers: [
          'i, col in enumerate(header_row)',
          'i in range(len(header_row))',
          'idx, col in enumerate(header_row)',
          'idx in range(len(header_row))',
        ],
        displayAnswer: 'i in range(len(header_row))',
      },
      {
        id: 'b4',
        label: '(4)',
        answers: ['i >= len(row)', 'len(row) <= i', 'idx >= len(row)', 'len(row) <= idx'],
        displayAnswer: 'i >= len(row)',
      },
      { id: 'b5', label: '(5)', answers: ['header_row[i]', 'col', 'header_row[idx]'], displayAnswer: 'header_row[i]' },
      { id: 'b6', label: '(6)', answers: ['header_row[i]', 'col', 'header_row[idx]'], displayAnswer: 'header_row[i]' },
      { id: 'b7', label: '(7)', answers: ['row[i]', 'row[idx]'], displayAnswer: 'row[i]' },
      { id: 'b8', label: '(8)', answers: ['row_dict'], displayAnswer: 'row_dict' },
      {
        id: 'b9',
        label: '(9)',
        answers: [
          'x for x in enumerate_rows(header_row, table)',
          'row for row in enumerate_rows(header_row, table)',
          'd for d in enumerate_rows(header_row, table)',
          'i for i in enumerate_rows(header_row, table)',
          '*enumerate_rows(header_row, table)',
        ],
        displayAnswer: 'x for x in enumerate_rows(header_row, table)',
      },
    ],
    explain:
      'Untuk tiap row in table, buat row_dict = {}, iterasi kolom dengan i in range(len(header_row)) (atau enumerate(header_row)), cek jika i >= len(row) -> None else row[i], lalu yield row_dict. List of dictionary dibentuk lewat list comprehension [x for x in enumerate_rows(header_row, table)].',
  },
  {
    id: 'tryout-uas-2024-q2',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt:
      '[Menguji Sub-CPMK 9, 10] Square and Rectangle\n\nDiberikan definisi class Rectangle (yaitu Segiempat), lengkapi definisi class Square (yaitu Bujursangkar) sebagai sebuah subclass dari Rectangle, agar output yang dicetak oleh masing-masing fungsi print dalam fungsi main() adalah tepat sesuai dengan komentar.\n\nPerhatikan bahwa a square is a rectangle with "width equals to height"; tidak perlu ada instance variable sisi pada Square. Pergunakan sifat-sifat inheritance. Tidak boleh menambah method atau fungsi atau variable baru.',
    code: `class Rectangle:
    def __init__(self, width = 1, height = 1):
        self.__width = width
        self.__height = height
    def get_width(self):
        return self.__width
    def set_width(self, width):
        self.__width = width
    def get_height(self):
        return self.__height
    def set_height(self, height):
        self.__height = height
    def get_area(self):
        return self.__width * self.__height
    def __str__(self):
        return f"Rectangle(width={self.__width},height={self.__height})"

class Square( ____(1)____ ):
    def __init__(self, edge = 5, color = "white"):
        super().____(2)____
        self.__color = color
    def setEdge(self, edge):
        self.set_width(edge)
        self.set_height(edge)
    def __str__(self):
        return ____(3)____

def main():
    sq1 = Square()

    print(sq1)                      # Square(edge=5,color=white,area=25)

    sq2 = Square(9, 'red')

    print(sq2)                      # Square(edge=9,color=red,area=81)
    print(sq2.getHeight())          # 9

    sq2.setEdge(12)

    print(sq2)                      # Square(edge=12,color=red,area=144)
    print(isinstance(sq2, Rectangle)) # True

if __name__ == "__main__":
    main()`,
    blanks: [
      { id: 'b1', label: '(1) superclass', answers: ['Rectangle'], displayAnswer: 'Rectangle' },
      { id: 'b2', label: '(2) super().__init__', answers: ['__init__(edge, edge)', '__init__(edge,edge)'], displayAnswer: '__init__(edge, edge)' },
      {
        id: 'b3',
        label: '(3) return __str__',
        answers: [
          'f"Square(edge={self.get_width()},color={self.__color},area={self.get_area()})"',
          'f"Square(edge={self.get_height()},color={self.__color},area={self.get_area()})"',
        ],
        displayAnswer: 'f"Square(edge={self.get_width()},color={self.__color},area={self.get_area()})"',
      },
    ],
    explain:
      'Square mewarisi Rectangle, memanggil super().__init__(edge, edge), dan karena __width serta __height bersifat private (name mangled ke _Rectangle__width), __str__ pada Square mengaksesnya melalui getter self.get_width() dan self.get_area().',
  },
  {
    id: 'tryout-uas-2024-q3',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 3',
    points: 10,
    type: 'fill',
    topicId: 'files-binary',
    prompt:
      '[Menguji Sub-CPMK 12] Byte-String to Hex, and Vice Versa!\n\nKak Safira ingin membuat sebuah aplikasi hex editor, yang dapat membaca sebuah binary file dalam bentuk string hexadecimal (base 16). Kak Safira sudah membuat kode GUI-nya dan baca tulis binary file-nya sendiri, hanya saja terlalu panjang jika dituliskan di sini.\n\nKak Safira hanya ingin meminta bantuan Anda untuk melengkapi 2 fungsi, yaitu bytestring_to_hex(bytestring) untuk konversi dari byte-string ke string hexadecimal, dan hex_to_bytestring(hex_string) untuk konversi dari string hexadecimal ke byte-string.\n\nHINT: 1 byte = 8 bit, artinya 1 byte direpresentasikan dalam 2 karakter hexadecimal. String hexadecimal yang dihasilkan tetap dari kiri ke kanan sesuai dengan urutan bytes-nya.\n\nContoh Penggunaan Fungsi:\n>>> print(bytestring_to_hex(b"\\x01A!\\xc0\\xde\\xbe\\xef"))\n014121c0debeef\n>>> print(hex_to_bytestring("014121c0debeef"))\nb\'\\x01A!\\xc0\\xde\\xbe\\xef\'\n\nBantu Kak Safira dengan melengkapi kode berikut (1 poin per isian, ada total 10 isian):',
    code: `def bytestring_to_hex(bytestring):
    result = ""
    for char in bytestring:
        # HINT: hapus prefiks "0x" setelah konversi ke hex
        hex_chars = hex( __(1)__ )__(2)__
        if ____(3)____ : # HINT: 1 byte == 2 karakter hex
            hex_chars = ____(4)____
        ____(5)____
    return result

def hex_to_bytestring(hex_string):
    if ____(6)____ :
        raise ValueError("Panjang hex string harus genap.")
    decimal_list = []
    for ____(7)____ :
        decimal = int( ____(8)____ , 16) # konversi hex ke desimal
        ____(9)____
    return ____(10)____ # konversi list desimal ke byte-string`,
    blanks: [
      { id: 'b1', label: '(1)', answers: ['char'], displayAnswer: 'char' },
      { id: 'b2', label: '(2)', answers: ['[2:]', '.replace("0x","")', '.lstrip("0x")'], displayAnswer: '[2:]' },
      { id: 'b3', label: '(3)', answers: ['len(hex_chars) == 1', 'len(hex_chars) < 2'], displayAnswer: 'len(hex_chars) == 1' },
      { id: 'b4', label: '(4)', answers: ['"0" + hex_chars', "'0' + hex_chars", 'f"0{hex_chars}"'], displayAnswer: '"0" + hex_chars' },
      { id: 'b5', label: '(5)', answers: ['result += hex_chars', 'result = result + hex_chars'], displayAnswer: 'result += hex_chars' },
      { id: 'b6', label: '(6)', answers: ['len(hex_string) % 2 != 0', 'len(hex_string) % 2 == 1'], displayAnswer: 'len(hex_string) % 2 != 0' },
      { id: 'b7', label: '(7)', answers: ['i in range(0, len(hex_string), 2)'], displayAnswer: 'i in range(0, len(hex_string), 2)' },
      { id: 'b8', label: '(8)', answers: ['hex_string[i:i+2]', 'hex_string[i:i + 2]'], displayAnswer: 'hex_string[i:i+2]' },
      { id: 'b9', label: '(9)', answers: ['decimal_list.append(decimal)'], displayAnswer: 'decimal_list.append(decimal)' },
      { id: 'b10', label: '(10)', answers: ['bytes(decimal_list)'], displayAnswer: 'bytes(decimal_list)' },
    ],
    explain:
      'Iterasi byte-string menghasilkan integer 0..255 (char). hex(char)[2:] membuang prefiks "0x"; jika panjangnya 1 tambahkan padding "0" di depan lalu gabung ke result. Untuk arah balik, pastikan panjang genap, iterasi step 2, konversi int(hex_string[i:i+2], 16), kumpulkan di decimal_list, dan kembalikan bytes(decimal_list).',
  },
  {
    id: 'tryout-uas-2024-q4',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 4',
    points: 10,
    type: 'fill',
    topicId: 'rekursif',
    prompt:
      '[Menguji Sub-CPMK 3, 6, 8] Square Bracket Generator\n\nLengkapi program rekursif dan iteratif berikut ini yang melakukan hal yang sama, yakni mencetak kurung siku sebanyak n: kurung buka sebanyak n yang dilanjutkan dengan kurung tutup sebanyak n. Contohnya, pemanggilan baik f_rec(5) dan f_iter(5) akan mencetak:\n\n[[[[[]]]]]\n\nPastikan Anda menggunakan double-quotes untuk string, dan pastikan di jawaban soal nomor ini, Anda tidak menggunakan spasi. Nomor yang sama berarti jawabannya sama (yakni yang nomor 2 dan 4).',
    code: `def f_rec(n):
    if _____1_____:
        pass
    else:
        print(_____2_____)
        f_rec(_____3_____)
        print(_____4_____)

def f_iter(n):
    for i in range(n):
        print(_____2_____)
    for i in range(n):
        print(_____4_____)`,
    blanks: [
      { id: 'b1', label: '1.', answers: ['n==0', 'n<=0'], displayAnswer: 'n==0' },
      { id: 'b2', label: '2.', answers: ['"[",end=""', "'[',end=''"], displayAnswer: '"[",end=""' },
      { id: 'b3', label: '3.', answers: ['n-1'], displayAnswer: 'n-1' },
      { id: 'b4', label: '4.', answers: ['"]",end=""', "']',end=''"], displayAnswer: '"]",end=""' },
    ],
    explain:
      'Base case: n==0 (pass). Sebelum panggilan rekursif cetak "[" tanpa newline ("[",end=""), panggil f_rec(n-1), dan sesudah panggilan rekursif cetak "]" tanpa newline ("]",end="").',
  },
  {
    id: 'tryout-uas-2024-q5',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 5',
    points: 10,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt:
      '[Menguji Sub-CPMK 9, 10] Inheritance Simulation\n\nPerhatikan kode berikut (baris 1–58) lalu tentukan output untuk Soal A (2 poin), Soal B (2 poin), Soal C (2 poin), dan Soal D (4 poin)!',
    code: `1  class Omega():
2      def __init__(self):
3          self.a = 6
4
5  class Alpha(Omega):
6      def __init__(self):
7          super().__init__()
8          self.a = 1
9
10     def halo(self):
11         print("Alpha")
12
13 class Bravo(Omega):
14     def __init__(self):
15         super().__init__()
16         self.a = 2
17
18     def halo(self):
19         print("Bravo")
20
21 class Charlie(Alpha, Omega):
22     pass
23
24 class Delta(Alpha, Bravo):
25     def __init__(self):
26         super().__init__()
27         self.a = 3
28
29     def halo(self):
30         print("Delta")
31
32 class Echo(Bravo):
33     pass
34
35 # Perhatikan urutan Deltanya!
36 class Foxtrot(Delta, Charlie):
37     pass
38
39 class Golf(Echo , Delta):
40     pass
41
42 class Hotel(Omega):
43     def waduh(self):
44         super().__init__()
45         self.a = 4
46         print("Hotel")
47
48 class India(Omega):
49     def __init__(self):
50         self.a = 5
51         # Perhatikan bahwa initnya telat
52         Hotel().__init__()
53
54     def waduh(self):
55         print("India")
56
57 class Juliet(India):
58     pass

# Soal A (2 poin):
f = Foxtrot()
f.halo()

# Soal B (2 poin):
g = Golf()
g.halo()

# Soal C (2 poin):
j = Juliet()
j.waduh()

# Soal D (4 poin):
from typing import List

def mystery(result:List[Omega]): # HINT: result argument accepts List of Omega
    total = 1
    for R in result:
        total *= R.a
    return total

print(mystery([Bravo(), Juliet(), Charlie()]))`,
    blanks: [
      { id: 'a', label: 'Soal A (2 poin) — f.halo()', placeholder: 'Output Soal A', answers: ['Delta', '"Delta"', "'Delta'"], displayAnswer: 'Delta' },
      { id: 'b', label: 'Soal B (2 poin) — g.halo()', placeholder: 'Output Soal B', answers: ['Delta', '"Delta"', "'Delta'"], displayAnswer: 'Delta' },
      { id: 'c', label: 'Soal C (2 poin) — j.waduh()', placeholder: 'Output Soal C', answers: ['India', '"India"', "'India'"], displayAnswer: 'India' },
      { id: 'd', label: 'Soal D (4 poin) — mystery(...)', placeholder: 'Angka', answers: ['10'], displayAnswer: '10' },
    ],
    explain:
      'A: MRO Foxtrot = [Foxtrot, Delta, Charlie, Alpha, Bravo, Omega] -> Delta. B: MRO Golf(Echo, Delta) = [Golf, Echo, Delta, Alpha, Bravo, Omega] (C3 linearization mendahulukan Delta sebelum Bravo karena Bravo muncul setelah Delta!) -> Delta. C: Juliet mewarisi India -> India. D: Bravo().a = 2, Juliet().a = 5 (Hotel().__init__() membuat objek baru sehingga tidak mengubah self.a), Charlie().a = 1 -> 1 * 2 * 5 * 1 = 10.',
  },
  {
    id: 'tryout-uas-2024-q6',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 6',
    points: 15,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt:
      '[Menguji Sub-CPMK 9, 10] 3D Vector\n\nPerhatikan definisi class Vector3D yang merupakan implementasi dari vektor 3 dimensi berikut. Kemudian perhatikan penjelasan di bawah untuk membantu mengisi bagian yang kosong.\n\nBAGIAN A\nSebuah objek Vector3D dikatakan lebih besar (>) dari objek Vector3D yang kedua, apabila panjang dari Vector3D pertama lebih besar dari objek Vector3D yang kedua. Formula panjang Vector3D dalam ruang Euclidean: √(x² + y² + z²).\nDengan penjelasan tersebut, lengkapi kode di atas (nomor 1 hingga 4) agar kita bisa membandingkan apakah suatu objek Vector3D lebih besar (>) dari objek Vector3D lainnya. Anda bisa menggunakan math.sqrt untuk akar kuadrat (square root).\n\nBAGIAN B\nApa output dari potongan kode di atas (Output 1 - 4)?',
    code: `import math
class Vector3D:
    def __init__(self, x, y, z):
        self.x = x
        self.y = y
        self.z = z
    def __str__(self):
        return f"Vector3D({self.x}, {self.y}, {self.z})"
    def __add__(self, other):
        return Vector3D(self.x+other.x, self.y+other.y, self.z+other.z)
    def __mul__(self, scalar):
        return Vector3D(self.x*scalar, self.y*scalar, self.z*scalar)
    def __truediv__(self, scalar):
        return Vector3D(self.x / scalar, self.y / scalar, self.z / scalar)
    def ________1________(self, other):
        vector1_length = ____________2______________
        vector2_length = ____________3______________
        return ____________4______________

vector1 = Vector3D(1, 4, 6)
vector2 = Vector3D(2, 3, 5)
scalar = 2

print(vector1 + vector2) # Output 1
print(vector1 * scalar)  # Output 2
print(vector1 / scalar)  # Output 3
print(vector1 > vector2) # Output 4`,
    blanks: [
      { id: 'a1', label: 'Bagian A — 1.', answers: ['__gt__'], displayAnswer: '__gt__' },
      {
        id: 'a2',
        label: 'Bagian A — 2.',
        answers: [
          'math.sqrt(self.x**2 + self.y**2 + self.z**2)',
          'math.sqrt(self.x*self.x + self.y*self.y + self.z*self.z)',
        ],
        displayAnswer: 'math.sqrt(self.x**2 + self.y**2 + self.z**2)',
      },
      {
        id: 'a3',
        label: 'Bagian A — 3.',
        answers: [
          'math.sqrt(other.x**2 + other.y**2 + other.z**2)',
          'math.sqrt(other.x*other.x + other.y*other.y + other.z*other.z)',
        ],
        displayAnswer: 'math.sqrt(other.x**2 + other.y**2 + other.z**2)',
      },
      { id: 'a4', label: 'Bagian A — 4.', answers: ['vector1_length > vector2_length'], displayAnswer: 'vector1_length > vector2_length' },
      { id: 'o1', label: 'Bagian B — Output 1', placeholder: 'Vector3D(...)', answers: ['Vector3D(3, 7, 11)'], displayAnswer: 'Vector3D(3, 7, 11)' },
      { id: 'o2', label: 'Bagian B — Output 2', placeholder: 'Vector3D(...)', answers: ['Vector3D(2, 8, 12)'], displayAnswer: 'Vector3D(2, 8, 12)' },
      { id: 'o3', label: 'Bagian B — Output 3', placeholder: 'Vector3D(...)', answers: ['Vector3D(0.5, 2.0, 3.0)'], displayAnswer: 'Vector3D(0.5, 2.0, 3.0)' },
      { id: 'o4', label: 'Bagian B — Output 4', placeholder: 'True / False', answers: ['True'], displayAnswer: 'True' },
    ],
    explain:
      'Operator > memakai __gt__(self, other). Panjang vector1 = √(1+16+36) = √53, panjang vector2 = √(4+9+25) = √38, sehingga vector1 > vector2 bernilai True. Perhatikan __truediv__ (/) selalu menghasilkan float: (0.5, 2.0, 3.0).',
  },
  {
    id: 'tryout-uas-2024-q7',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 7',
    points: 5,
    type: 'fill',
    topicId: 'function',
    prompt:
      '[Menguji sub-CPMK 13] Even Sum Function\n\nDefinisikan fungsi even_sum(*values) yang menggunakan multiple positional arguments, dan kemudian menjumlahkan angka genap dari argumen yang diberikan.\n\nBerikut contoh penggunaannya:\n>>> even_sum()\n0\n>>> even_sum(1)\n0\n>>> even_sum(1, 2, 4)\n6\n>>> even_sum(1, 2, 3, 4, 5, 6, 8)\n20\n\nJawablah dengan melengkapi potongan kode berikut:',
    code: `def even_sum(*values):
    result = ____(1)____
    for ____(2)____ :
        if ____(3)____ :
            ____(4)____
    return result`,
    blanks: [
      { id: 'b1', label: '(1)', answers: ['0'], displayAnswer: '0' },
      { id: 'b2', label: '(2)', answers: ['v in values', 'x in values', 'num in values', 'val in values', 'i in values', 'value in values'], displayAnswer: 'v in values' },
      { id: 'b3', label: '(3)', answers: ['v % 2 == 0', 'x % 2 == 0', 'num % 2 == 0', 'val % 2 == 0', 'i % 2 == 0', 'value % 2 == 0'], displayAnswer: 'v % 2 == 0' },
      { id: 'b4', label: '(4)', answers: ['result += v', 'result = result + v', 'result += x', 'result += num', 'result += val', 'result += i', 'result += value'], displayAnswer: 'result += v' },
    ],
    explain:
      '*values mengumpulkan seluruh argumen posisional ke dalam tuple values. Inisialisasi result = 0, iterasi tiap angka, cek v % 2 == 0, lalu tambahkan ke result.',
  },
  {
    id: 'tryout-uas-2024-q8',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 8',
    points: 10,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'tryout-2024-q8-mean',
    prompt:
      '[Menguji Sub-CPMK 9, 10, 11] Mean of Numbers (GUI)\n\nBuatlah sebuah GUI yang menerima daftar angka integer positif yang dipisahkan oleh semi-colon (;), dan kemudian menghitung rataan serta menampilkan hasil rataan pada label judul ketika tombol Enter ditekan. Ingat bahwa input tidak boleh kosong; minimal terdapat satu buah angka.\n\nBerikut adalah kode yang harus dilengkapi:',
    code: `import tkinter as tk
class Mean(tk.Frame):
    def __init__(self, master = None):
        super().__init__(master)
        self.pack()
        self.label = tk.Label(self, \\
            text = "Masukkan daftar angka dipisah ; (tidak boleh kosong)")
        self.label.pack()
        self.input = ___________(1)___________
        self.field_number = tk.Entry(self, \\
                              textvariable = self.input, \\
                              width = 80)
        self.field_number.pack()
        self.master.bind("<Return>", __________(2)___________)

    def process(self, event):
        input_string = self.input.get()
        numbers = [int(num) for num in input_string._______(3)________]
        mean = _______(4)_________ / len(numbers)
        _________(5)________ = f"Mean {str(mean)}"

myapp = Mean()
myapp.master.geometry("300x50")
myapp.master.mainloop()`,
    blanks: [
      { id: 'b1', label: '1.', answers: ['tk.StringVar()'], displayAnswer: 'tk.StringVar()' },
      { id: 'b2', label: '2.', answers: ['self.process'], displayAnswer: 'self.process' },
      { id: 'b3', label: '3.', answers: ['split(";")', "split(';')"], displayAnswer: 'split(";")' },
      { id: 'b4', label: '4.', answers: ['sum(numbers)'], displayAnswer: 'sum(numbers)' },
      { id: 'b5', label: '5.', answers: ['self.label["text"]', "self.label['text']"], displayAnswer: 'self.label["text"]' },
    ],
    explain:
      '(1) tk.StringVar() untuk textvariable Entry; (2) self.process sebagai event handler <Return>; (3) split(";") memisahkan angka dengan titik koma; (4) sum(numbers) menghitung total; (5) self.label["text"] memperbarui teks label.',
  },
  {
    id: 'tryout-uas-2024-q9',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 9',
    points: 10,
    type: 'fill',
    topicId: 'list',
    prompt:
      '[Menguji Sub-CPMK 2, 6, 7] Mutable vs Immutable\n\nPerhatikan kode program Python di bawah ini. Terdapat 7 baris yang dicetak. Apa saja yang dicetak baris demi baris (urutan harus tepat serta pastikan penulisan sama persis dengan bagaimana Python mencetak)!',
    code: `def f(my_list, my_tuple, my_string, my_list2):
    my_list.append(4)
    my_list = [3, 2]
    my_list.append(4)
    print(my_list)  # Nomor 1
    my_list2.append(1)
    print(my_list2) # Nomor 2
    my_tuple += (4,)
    print(my_tuple) # Nomor 3
    my_string += "12"
    print(my_string) # Nomor 4

a_list = [1, 2]
a_tuple = (1, 2)
a_string = "Hello"

f(a_list, a_tuple, a_string, a_list)

print(a_list)   # Nomor 5
print(a_tuple)  # Nomor 6
print(a_string) # Nomor 7`,
    blanks: [
      { id: 'o1', label: '1.', placeholder: '[...]', answers: ['[3, 2, 4]'], displayAnswer: '[3, 2, 4]' },
      { id: 'o2', label: '2.', placeholder: '[...]', answers: ['[1, 2, 4, 1]'], displayAnswer: '[1, 2, 4, 1]' },
      { id: 'o3', label: '3.', placeholder: '(...)', answers: ['(1, 2, 4)'], displayAnswer: '(1, 2, 4)' },
      { id: 'o4', label: '4.', answers: ['Hello12'], displayAnswer: 'Hello12' },
      { id: 'o5', label: '5.', placeholder: '[...]', answers: ['[1, 2, 4, 1]'], displayAnswer: '[1, 2, 4, 1]' },
      { id: 'o6', label: '6.', placeholder: '(...)', answers: ['(1, 2)'], displayAnswer: '(1, 2)' },
      { id: 'o7', label: '7.', answers: ['Hello'], displayAnswer: 'Hello' },
    ],
    explain:
      'my_list.append(4) memutasi a_list menjadi [1, 2, 4]. Lalu my_list = [3, 2] melakukan rebinding lokal -> append(4) -> [3, 2, 4] (#1). my_list2 masih menunjuk a_list -> append(1) -> [1, 2, 4, 1] (#2 & #5). Tuple dan string bersifat immutable sehingga += membuat objek baru secara lokal (#3: (1, 2, 4), #4: Hello12) tanpa mengubah a_tuple (#6: (1, 2)) maupun a_string (#7: Hello).',
  },
  {
    id: 'tryout-uas-2024-q10',
    paperId: 'tryout-uas-2024',
    numberLabel: 'Soal 10',
    points: 10,
    type: 'fill',
    topicId: 'function',
    prompt:
      '[Menguji Sub-CPMK 13] Higher Order Function: Fold\n\nPerhatikan definisi sebuah Higher Order Function foldl berikut yang melakukan proses akumulasi elemen-elemen pada sebuah list dimulai dari elemen paling kiri. Fungsi foldl terdiri dari 3 buah argumen:\n- f: sebuah fungsi yang terdiri dari 2 argumen; diisi dengan ekspresi lambda\n- acc: sebuah nilai awal dalam proses akumulasi, biasanya 0, 1, "", atau []\n- lst: sebuah list\n\nSebagai contoh, kita dapat menggunakan foldl untuk melakukan akumulasi penjumlahan semua elemen pada list of integers [4, 5, 6, 3, 8, 9] seperti berikut:\n>>> foldl((lambda e, acc: e + acc), 0, [4, 5, 6, 3, 8, 9])\n35\nPada contoh di atas, argument f diisi dengan ekspresi lambda (lambda e, acc: e + acc)\n\nSoal A (6 Poin)\nDefinisikan ekspresi lambda untuk mengisi argumen f sehingga foldl melakukan akumulasi perkalian semua elemen pada list of integers [1, 2, 3, 4, 5] berikut:\n>>> foldl( ____A____ , 1, [1, 2, 3, 4, 5])\n120\n\nSoal B (4 Poin)\nDefinisikan ekspresi lambda untuk mengisi argumen f dan juga isi acc sehingga foldl melakukan pembalikan (reverse) list of integers [1, 2, 3, 4, 5] berikut:\n>>> foldl( ____B1____ , ____B2____ , [1, 2, 3, 4, 5])\n[5, 4, 3, 2, 1]',
    code: `def foldl(f, acc, lst):
    for e in lst:
        acc = f(e, acc)
    return acc`,
    blanks: [
      {
        id: 'a',
        label: 'Soal A (6 poin) — lambda perkalian',
        answers: ['lambda e, acc: e * acc', 'lambda e, acc: acc * e', '(lambda e, acc: e * acc)', '(lambda e, acc: acc * e)'],
        displayAnswer: '(lambda e, acc: e * acc)',
      },
      {
        id: 'b1',
        label: 'Soal B (4 poin) — lambda reverse',
        answers: ['lambda e, acc: [e] + acc', '(lambda e, acc: [e] + acc)'],
        displayAnswer: '(lambda e, acc: [e] + acc)',
      },
      { id: 'b2', label: 'Soal B — nilai awal acc', answers: ['[]'], displayAnswer: '[]' },
    ],
    explain:
      'Untuk perkalian gunakan (lambda e, acc: e * acc). Untuk membalik list mulai dari acc = [], letakkan elemen baru e di depan acc pada tiap langkah: [e] + acc -> [1] -> [2, 1] -> ... -> [5, 4, 3, 2, 1].',
  },

  // =========================================================================
  // UAS DDP1 — Semester Ganjil 2024/2025 (uas-2024-2025) — 24 Soal, 102 Poin
  // =========================================================================
  {
    id: 'uas-2024-2025-q1',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 1',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt:
      'Kode berikut menghitung banyaknya elemen (count) pada suatu set.\nLengkapi kode di atas untuk baris ke-5!',
    code: `1  def count_set(s):
2      if not len(s):
3          return 0
4      else:
5          _______________________ # TODO: lengkapi baris ini
6          return 1 + count_set(s)
7
8  print(count_set(set())) # 0
9  print(count_set({3,9,1})) # 3
10 print(count_set({3,9,1,1,1})) # 3
11 print(count_set({e for e in range(100)})) # 100`,
    options: ['a. s.add()', 'b. s.clear()', 'c. s += 1', 'd. s.pop()'],
    answer: 3,
    explain:
      's.pop() mengeluarkan 1 elemen acak dari set s sehingga ukurannya berkurang 1 menuju base case set kosong (not len(s)).',
  },
  {
    id: 'uas-2024-2025-q2',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 2',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt:
      'Fungsi rec_search pada kode berikut digunakan untuk mengecek apakah target (bertipe int) muncul dalam suatu list of int.\nApakah kode berikut mengandung bug (yang menyebabkan logic error)? Jika ya, di baris mana?',
    code: `1  def rec_search(lst, target):
2
3      if len(lst) == 0:
4          return False
5      elif lst[0] == target:
6          return True or False
7      else:
8          return rec_search(lst[1:len(lst)], target)
9
10 # contoh penggunaan yang diharapkan
11 my_list = [4, 2, 7, 1, 9]
12 target = 7
13 print(rec_search(my_list, 7)) # True
14 print(rec_search(my_list, 3)) # False`,
    options: [
      'a. Baris ke-6',
      'b. Baris ke-5',
      'c. Baris ke-8',
      'd. Tidak terdapat bug',
    ],
    answer: 3,
    explain:
      'True or False selalu mengevaluasi menjadi True, dan lst[1:len(lst)] identik dengan lst[1:]. Tidak terdapat bug.',
  },
  {
    id: 'uas-2024-2025-q3',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 3',
    points: 2,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Apa keluaran dari kode program berikut?',
    code: `1  def r1(m):
2      if m < 0:
3          return 1
4      return 1 + r2(m-1)
5
6  def r2(x):
7      if x < 0:
8          return 2
9      return 2 + r1(x-2)
10
11 print(r1(5)) # apa keluarannya?`,
    options: ['a. 7', 'b. 12', 'c. 11', 'd. 9'],
    answer: 0,
    explain:
      'Mutual recursion: r1(5) = 1 + r2(4) = 1 + (2 + r1(2)) = 3 + (1 + r2(1)) = 4 + (2 + r1(-1)) = 6 + 1 = 7.',
  },
  {
    id: 'uas-2024-2025-q4',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 4',
    points: 2,
    type: 'single',
    topicId: 'tuple',
    prompt:
      'Jika diketahui:\n`data = ("SD","SMP","SMA","Perguruan Tinggi")`\nOperasi mana yang akan mengeluarkan error jika dieksekusi?',
    options: [
      'a. data + ("SMK",)',
      'b. data[:2]',
      'c. data.append("SMK")',
      'd. len(data)',
    ],
    answer: 2,
    explain:
      'Tuple bersifat immutable sehingga tidak memiliki method append(); data.append("SMK") memunculkan AttributeError.',
  },
  {
    id: 'uas-2024-2025-q5',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 5',
    points: 2,
    type: 'single',
    topicId: 'set',
    prompt:
      'Perhatikan potongan kode berikut:\nMana yang salah di antara pernyataan-pernyatan berikut?',
    code: `1  a, b = {1, 3, 5, 1}, {7, 2, 5, 2}
2  c = a.intersection(b)
3  d = a
4  a.add(7)
5
6  print(a)
7  print(b)
8  print(c)
9  print(d)`,
    options: [
      'a. Baris ke-6 akan mencetak {1, 3, 5}',
      'b. Baris ke-8 akan mencetak {5}',
      'c. Baris ke-9 akan mencetak {1, 3, 5, 7}',
      'd. Baris ke-7 akan mencetak {2, 5, 7}',
    ],
    answer: 0,
    explain:
      'Setelah a.add(7), a (dan aliasnya d) berisi {1, 3, 5, 7}, sehingga pernyataan (a) bahwa baris ke-6 mencetak {1, 3, 5} adalah salah.',
  },
  {
    id: 'uas-2024-2025-q6',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 6',
    points: 2,
    type: 'single',
    topicId: 'dictionary',
    prompt:
      'Perhatikan potongan kode berikut. Fungsi bayar mengembalikan total yang harus dibayar untuk menu yang diorder.\nPasangan kode yang tepat untuk melengkapi baris ke-4 dan ke-5 adalah?',
    code: `1  def bayar(menu, orders):
2      total = 0
3      for order in orders:
4          for nama, harga in _________________:
5              if order _____________ nama:
6                  total += harga
7      return total
8
9  menu = {'ayam mentega' : 18, 'sop jamur': 16, 'ayam kremes': 18, \\
10         'ikan goreng': 15, 'jus': 9}
11 orders = ['sop jamur', 'jus']
12
13 print(bayar(menu, orders))`,
    options: [
      'a. menu.values() dan ==',
      'b. menu.keys() dan in',
      'c. menu dan ==',
      'd. menu.items() dan in',
    ],
    answer: 3,
    explain:
      'Unpacking dua variabel (nama, harga) membutuhkan menu.items(), dan operator in (juga ==) mencocokkan string order dengan nama menu.',
  },
  {
    id: 'uas-2024-2025-q7',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 7',
    points: 2,
    type: 'single',
    topicId: 'oop-attributes',
    prompt:
      'Perhatikan potongan kode class Mahasiswa berikut:\nPada class Mahasiswa berikut, mana yang bukan termasuk instance attribute?',
    code: `1  class Mahasiswa:
2      nama_universitas = 'Universitas Indonesia'
3
4      def __init__(self, nama, NPM, tanggal_lahir):
5          self.nama = nama
6          self.NPM = NPM
7          self.tanggal_lahir = tanggal_lahir`,
    options: [
      'a. nama_universitas',
      'b. nama',
      'c. tanggal_lahir',
      'd. NPM',
    ],
    answer: 0,
    explain:
      'nama_universitas didefinisikan di level class (class attribute), bukan pada self di dalam __init__.',
  },
  {
    id: 'uas-2024-2025-q8',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 8',
    points: 2,
    type: 'single',
    topicId: 'oop-encapsulation',
    prompt:
      'Perhatikan potongan kode class User (pengguna) berikut:\nJika baris ke-15 dan ke-16 dijalankan, maka keluaran yang akan dihasilkan berupa:',
    code: `1  class User:
2      def __init__(self):
3          self.__username = ''
4          self.__registration_date = ''
5          self.display_name = ''
6
7      def get_username(self):
8          return self.__username
9
10     def set_username(self, uname):
11         self.__username = uname
12
13 budi = User()
14 budi.set_username("budi_C01")
15 print(budi.get_username())
16 print(budi.__username)`,
    options: [
      'a. error dan budi_C01',
      'b. budi_C01 dan error',
      'c. error dan error',
      'd. budi_C01 dan budi_C01',
    ],
    answer: 1,
    explain:
      'Baris 15 memanggil getter get_username() yang mengembalikan "budi_C01". Baris 16 mengakses budi.__username langsung dari luar class -> AttributeError karena name mangling (_User__username).',
  },
  {
    id: 'uas-2024-2025-q9',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 9',
    points: 2,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt:
      'Berikut ini merupakan potongan kode dari beberapa class:\nJika baris ke-19 dan ke-20 dijalankan, maka keluaran yang akan dihasilkan berupa:',
    code: `1  class Bird:
2      def __init__(self, name="Burung", feather_color="white"):
3          self.name = name
4          self.feather_color = feather_color
5
6  class SwimmingBird(Bird):
7      def __str__(self):
8          return "plak plak plak"
9
10 class FlyingBird(Bird):
11     def __str__(self):
12         return "I am flying"
13
14 class Puffin(FlyingBird, SwimmingBird):
15     pass
16
17
18 p = Puffin()
19 print(p)
20 print(p.name)`,
    options: [
      'a. plak plak plak\nI am flying\nBurung',
      'b. I am flying\nBurung',
      'c. None\nerror',
      'd. I am flying\nerror',
    ],
    answer: 1,
    explain:
      'MRO Puffin(FlyingBird, SwimmingBird) adalah [Puffin, FlyingBird, SwimmingBird, Bird, object]. __str__ diambil dari FlyingBird ("I am flying"), dan __init__ diwarisi dari Bird sehingga p.name = "Burung".',
  },
  {
    id: 'uas-2024-2025-q10',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 10',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    diagramId: 'uas-2024-q10-grid',
    prompt:
      'Berikut ini merupakan potongan kode untuk membuat tampilan antarmuka dengan menu di dalam aplikasi:\nManakah tampilan grafis di bawah ini yang merupakan keluaran dari potongan kode tersebut?',
    code: `1  root = tkinter.Tk()
2
3  username_label = tkinter.Label(root, text="Nama pengguna:")
4  username_label.grid(row=0, column=0, padx=10, sticky="W")
5
6  username_entry = tkinter.Entry(root, width=30)
7  username_entry.grid(row=0, column=1, columnspan=2, padx=10)
8
9  role_label = tkinter.Label(root, text="Role:")
10 role_label.grid(row=1, column=0, padx=10, sticky="W")
11
12 role_mahasiswa = tkinter.Radiobutton(root, text="Mahasiswa")
13 role_mahasiswa.grid(row=1, column=2, padx=10, sticky="W")
14
15 role_dosen = tkinter.Radiobutton(root, text="Dosen")
16 role_dosen.grid(row=1, column=1, padx=10, sticky="W")
17
18 signin_button = tkinter.Button(root, text="Daftar")
19 signin_button.grid(row=2, column=2, padx=10, pady=10,sticky="W")
20
21 login_button = tkinter.Button(root, text="Masuk")
22 login_button.grid(row=2, column=1, padx=10, pady=10,sticky="E")
23
24 root.mainloop()`,
    options: [
      'a. Gambar (a): Role di baris atas, Nama pengguna di bawah',
      'b. Gambar (b): Mahasiswa di kiri, Dosen di kanan; Daftar di kiri, Masuk di kanan',
      'c. Gambar (c): Masuk di kiri (rata W), Daftar di kanan (rata E)',
      'd. Gambar (d): Nama pengguna baris 0, Role (Dosen col=1, Mahasiswa col=2) baris 1, Masuk (col=1 sticky=E) & Daftar (col=2 sticky=W) rapat di tengah',
    ],
    answer: 3,
    explain:
      'Baris 0: Label "Nama pengguna:" (col=0) dan Entry (col=1, columnspan=2). Baris 1: "Role:" (col=0), "Dosen" (col=1), "Mahasiswa" (col=2). Baris 2: "Masuk" di col=1 sticky="E" (rapat kanan) dan "Daftar" di col=2 sticky="W" (rapat kiri), sehingga kedua tombol berdekatan di tengah -> (d).',
  },
  {
    id: 'uas-2024-2025-q11',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 11',
    points: 2,
    type: 'single',
    topicId: 'gui-widgets',
    prompt:
      'Berikut ini merupakan potongan kode untuk membuat tampilan antarmuka dengan menu di dalam aplikasi:\nApa yang terjadi jika kode pada baris ke-3 dihapus?',
    code: `1  master = tkinter.Tk()
2  menubar = tkinter.Menu(master)
3  master["menu"] = menubar
4
5  file_menu = tkinter.Menu(menubar, tearoff=0)
6  file_menu.add_command(label="Simpan File")
7  file_menu.add_separator()
8  file_menu.add_command(label="Keluar", command=master.destroy)
9  menubar.add_cascade(label="File", menu=file_menu)
10
11 master.mainloop()`,
    options: [
      'a. Program berjalan, tetapi menu "File" tidak menampilkan apa-apa saat diklik.',
      'b. Program tidak dapat berjalan karena error.',
      'c. Program berjalan, tetapi tidak menampilkan menu "File" pada aplikasi.',
      'd. Tidak ada yang berubah dan program akan berjalan tanpa ada kendala.',
    ],
    answer: 2,
    explain:
      'Tanpa master["menu"] = menubar (atau master.config(menu=menubar)), objek menubar tidak dipasang ke root window sehingga program berjalan normal tetapi menu "File" tidak tampil.',
  },
  {
    id: 'uas-2024-2025-q12',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 12',
    points: 2,
    type: 'single',
    topicId: 'gui-event-driven',
    prompt:
      'Untuk menangani peristiwa saat mouse diklik pada Canvas dalam kelas Tkinter, mana cara yang benar untuk mengakses posisi kursor?',
    options: [
      'a. Menggunakan parameter command untuk mengirim event object ke event handler dan mengambil koordinat kursor dengan event.get_coordinates().',
      'b. Menggunakan variabel global untuk menyimpan posisi kursor.',
      'c. Menggunakan Canvas.get_position() untuk mendapatkan posisi kursor.',
      'd. Menggunakan bind() untuk mengirim event object ke event handler dan mengambil koordinat kursor dengan (event.x, event.y).',
    ],
    answer: 3,
    explain:
      'Canvas menggunakan bind("<Button-1>", handler) yang mengirimkan objek event berisi koordinat klik (event.x, event.y).',
  },
  {
    id: 'uas-2024-2025-q13',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 13',
    points: 2,
    type: 'single',
    topicId: 'oop-operator-overloading',
    prompt:
      'Agar objek-objek dari suatu class C bisa dilakukan operasi dengan operator +, class C harus mengimplementasikan method dengan nama:',
    options: ['a. __add__', 'b. add', 'c. __add', 'd. +'],
    answer: 0,
    explain:
      'Operator penjumlahan (+) di Python dipetakan ke special/dunder method __add__.',
  },
  {
    id: 'uas-2024-2025-q14',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 14',
    points: 2,
    type: 'single',
    topicId: 'files-binary',
    prompt:
      'Untuk menulis data binary ke suatu file, kita harus buka file tersebut dengan mode:',
    options: ["a. 'wb'", "b. 'db'", "c. 'wdb'", "d. 'wd'"],
    answer: 0,
    explain:
      "Mode 'w' berarti write dan 'b' berarti binary -> 'wb'.",
  },
  {
    id: 'uas-2024-2025-q15',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 15',
    points: 2,
    type: 'single',
    topicId: 'exception-handling',
    prompt:
      'Perhatikan fragmen program berikut:\nApabila user memberikan input 25 untuk dividend dan zero untuk divisor, apa yang terjadi?',
    code: `1  try:
2      dividend = float(input("Provide a dividend to divide:"))
3      divisor = float(input("Provide a divisor to divide by:"))
4      result = dividend/divisor
5      print(f"{dividend:2.2f} divided by {divisor:2.2f} yields \\
6            {result:2.2f}")
7  except ZeroDivisionError:
8      print("Divide by 0 error")
9  except ValueError:
10     print("Value error, could not convert to a float")`,
    options: [
      'a. Tidak ada exception yang perlu di-handle.',
      'b. Program akan keluar karena exception InputError.',
      'c. Baris ke-10 akan dieksekusi karena exception ValueError.',
      'd. Baris ke-8 akan dieksekusi karena exception ZeroDivisionError.',
    ],
    answer: 2,
    explain:
      'Input "zero" adalah teks huruf, bukan angka 0. Saat float("zero") dijalankan di baris ke-3, Python membangkitkan ValueError sehingga baris ke-10 dieksekusi.',
  },
  {
    id: 'uas-2024-2025-q16',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 16',
    points: 2,
    type: 'single',
    topicId: 'dictionary',
    prompt:
      'Pak Bambang memiliki data penduduk sebagai berikut:\n`sensus = {\'Jaksel\': 450, \'Jakbar\': 300, \'Jakut\': 500}`\n\nPak Bambang ingin mengurutkan data tersebut berdasarkan jumlah penduduk, dari yang paling sedikit ke yang paling banyak (ascending). Contoh hasil urutannya adalah sebagai berikut:\n`{\'Jakbar\': 300, \'Jaksel\': 450, \'Jakut\': 500}`\n\nLengkapi eksekusi fungsi sorted() berikut agar urutan data yang dihasilkan sesuai:\n`result = dict(sorted(______A_____, key=__________B__________))`\n\nHint: Secara umum, fungsi sorted() memiliki 3 argumen, yaitu:\n1. List yang akan diurutkan;\n2. argumen opsional key untuk menentukan urutan sorting; dan\n3. argumen boolean opsional reverse untuk menentukan urutan ascending atau descending.',
    options: [
      'a. A: sensus.items()  |  B: lambda item: sensus[item]',
      'b. A: sensus  |  B: lambda item: item[1]',
      'c. A: sensus  |  B: lambda item: sensus[item]',
      'd. A: sensus.items()  |  B: lambda item: item[1]',
    ],
    answer: 3,
    explain:
      'dict(...) membutuhkan iterable pasangan (key, value), yaitu sensus.items(). Setiap item adalah tuple (kota, jumlah), sehingga urutan berdasarkan jumlah penduduk adalah lambda item: item[1].',
  },
  {
    id: 'uas-2024-2025-q17',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 17',
    points: 2,
    type: 'single',
    topicId: 'function',
    prompt:
      'Perhatikan kode program yang memanfaatkan fungsi decorator berikut:\nApa keluaran dari perintah di baris ke-17 sampai ke-19 pada kode berikut?',
    code: `1  def wrap_result(func):
2      def internal(*args, **kwargs):
3          try:
4              return {"result": str(func(*args, **kwargs))}
5          except Exception as e:
6              return {"result": "ERROR"}
7      return internal
8
9  @wrap_result
10 def penjumlahan(a, b):
11     return a + b
12
13 def perkalian(a, b):
14     return a * b
15 perkalian = wrap_result(perkalian)
16
17 print(penjumlahan("abc", "abc"))
18 print(penjumlahan("abc", 3))
19 print(perkalian("abc", "abc"))`,
    options: [
      "a. {'result': 'abcabc'}\n{'result': 'ERROR'}\n{'result': 'ERROR'}",
      'b. abcabc\nTypeError (exception di fungsi penjumlahan tidak di-catch, program keluar di baris 18)',
      "c. {'result': 'abcabc'}\n{'result': 'ERROR'}\nTypeError (variabel perkalian bukan fungsi, program keluar di baris 19)",
      "d. {'result': 'abcabc'}\n{'result': 'ERROR'}\nTypeError (exception di fungsi perkalian tidak di-catch, program keluar di baris 19)",
    ],
    answer: 0,
    explain:
      'Baik @wrap_result maupun perkalian = wrap_result(perkalian) sama-sama membungkus fungsi dengan internal() yang menangkap Exception. Baris 17: "abc"+"abc" = "abcabc". Baris 18: "abc"+3 -> TypeError tertangkap -> ERROR. Baris 19: "abc"*"abc" -> TypeError tertangkap -> ERROR.',
  },
  {
    id: 'uas-2024-2025-q18',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 18',
    points: 2,
    type: 'single',
    topicId: 'iterasi',
    prompt:
      'Perhatikan kode program yang memanfaatkan fungsi decorator berikut:\nBerdasarkan kode program tersebut, apa output dari list comprehension berikut?\n\n`print([x for x in factors(36)])`',
    code: `1  import math
2
3  def factors(number):
4      for divisor in range(1, math.floor(math.sqrt(number)) + 1):
5          if number % divisor == 0:
6              yield number // divisor
7              if divisor != (number // divisor):
8                  yield divisor`,
    options: [
      'a. [6, 9, 4, 3, 12, 2, 18, 1, 36]',
      'b. [1, 36, 2, 18, 3, 12, 4, 9, 6]',
      'c. [36, 1, 18, 2, 12, 3, 9, 4, 6]',
      'd. [6, 4, 9, 12, 3, 18, 2, 36, 1]',
    ],
    answer: 2,
    explain:
      'Generator factors(36) mengiterasi divisor 1..6: divisor=1 -> yield 36, 1; divisor=2 -> yield 18, 2; divisor=3 -> yield 12, 3; divisor=4 -> yield 9, 4; divisor=5 -> skip; divisor=6 -> yield 6 (tidak dobel karena 6 == 36//6). Hasil: [36, 1, 18, 2, 12, 3, 9, 4, 6]. (Catatan: naskah PDF menyebut "decorator" meski kode menggunakan generator yield).',
  },
  {
    id: 'uas-2024-2025-q19',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 19',
    points: 11,
    type: 'essay',
    topicId: 'rekursif',
    prompt:
      'Jelaskan apa yang dilakukan oleh kode rekursif berikut ini? [6 poin] Apa outputnya? [5 poin]',
    code: `1  def f(l1, l2, index=0): # jelaskan apa yang dilakukan?
2
3      if index == len(l1) or index == len(l2):
4          return 0
5      if l1[index] == l2[index]:
6          return 1 + f(l1, l2, index + 1)
7      else:
8          return f(l1, l2, index + 1)
9
10 # contoh penggunaan
11 l1 = [1, 2, 3, 4, 5]
12 l2 = [1, 2, 0, 4, 6, 7, 9]
13 print(f(l1, l2)) # apa outputnya?`,
    modelSolution:
      'Penjelasan (6 poin):\ncount_same_elements: menghitung jumlah elemen yang sama pada indeks yang sama dari dua list l1 dan l2.\n\nKeluaran untuk kode tsb (5 poin): 3 (cocok pada indeks 0 -> 1, indeks 1 -> 2, dan indeks 3 -> 4).',
    rubric: [
      'Penjelasan (6 poin): Menyebutkan secara spesifik bahwa fungsi menghitung jumlah elemen yang sama pada indeks yang sama dari dua list l1 dan l2 (bukan hanya "elemen yang sama dari dua list" yang hanya bernilai 3 poin)',
      'Output (5 poin): Menjawab tepat 3',
    ],
    explain:
      'Perhatikan rubrik resmi PDF: menyebutkan "menghitung jumlah elemen yang sama pada indeks yang sama dari dua list l1 dan l2" mendapat 6/6 poin, sedangkan kalimat yang ambigu hanya 3/6 poin. Outputnya 3 (indeks 0, 1, dan 3).',
  },
  {
    id: 'uas-2024-2025-q20',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 20',
    points: 11,
    type: 'essay',
    topicId: 'dictionary',
    prompt:
      'Ejaan Bahasa Indonesia mengalami beberapa kali perubahan. Pedoman ejaan pertama kali diterbitkan tahun 1901 dan disebut dengan Ejaan van Ophuisjen. Ejaan tersebut kemudian berubah hingga tahun 1972 terbit Ejaan yang Disempurnakan (EYD).\n\nModifikasi fungsi normalisasi_ejaan(teks) untuk melakukan normalisasi teks Bahasa Indonesia dari ejaan van Ophuisjen ke EYD. Dipastikan argumen untuk teks adalah string huruf kecil. Kamus ejaan lama ke ejaan baru adalah sebagai berikut:\n`ejaan_lama_ke_baru = {"tj": "c", "dj": "j", "j": "y", "nj": "ny", "ch": "kh", "sj": "sy", "oe": "u"}`\n\nBerikut adalah contoh penggunaan untuk mengubah teks proklamasi ke EYD:\n>>> normalisasi_ejaan(\'kami bangsa indonesia dengan ini menjatakan\')\n\'kami bangsa indonesia dengan ini menyatakan\'\n>>> normalisasi_ejaan(\'hal-hal jang mengenai pemindahan kekoeasaan\')\n\'hal-hal yang mengenai pemindahan kekuasaan\'\n>>> normalisasi_ejaan(\'diselenggarakan dengan tjara saksama\')\n\'diselenggarakan dengan cara saksama\'\n>>> normalisasi_ejaan(\'dan dalam tempo jang sesingkat-singkatnja\')\n\'dan dalam tempo yang sesingkat-singkatnya\'\n\nHINT:\n- Anda dapat menggunakan method .replace() untuk mengganti setiap kemunculan substring tertentu dengan substring pengganti yang diberikan. Sebagai contoh: "one".replace("on","o") akan mengembalikan \'oe\'.\n- Anda juga dapat menggunakan method " ".join(lst) untuk menggabungkan list lst dengan spasi menjadi suatu string.',
    code: `def normalisasi_ejaan(teks):
    # JANGAN HAPUS KODE INI!
    ejaan_lama_ke_baru = {
        "tj": "c",
        "dj": "j",
        "ch": "c",
        "nj": "ny",
        "sj": "sy",
        "j": "y",
        "oe": "u"
    }

    kata_list = teks.split()
    hasil = []

    # TODO: Lengkapi fungsi ini sehingga bisa menghasilkan keluaran yang benar`,
    modelSolution: `def normalisasi_ejaan(teks):
    # Kamus perubahan ejaan lama ke ejaan yang disempurnakan
    ejaan_lama_ke_baru = {
        "tj": "c",
        "dj": "j",
        "ch": "c",
        "nj": "ny",
        "sj": "sy",
        "j": "y",
        "oe": "u"
    }

    # Pecah teks menjadi kata-kata
    kata_list = teks.split()
    hasil = []

    # Proses tiap kata
    for kata in kata_list:
        for ejaan_lama, ejaan_baru in ejaan_lama_ke_baru.items():
            # Ganti ejaan lama dengan ejaan baru
            if ejaan_lama in kata:
                kata = kata.replace(ejaan_lama, ejaan_baru)
                break
        hasil.append(kata)

    # Gabungkan kembali kata-kata yang telah dinormalisasi
    teks_normal = " ".join(hasil)
    return teks_normal`,
    rubric: [
      '2 poin: Iterasi pada kata di dalam list (for kata in kata_list)',
      '3 poin: Iterasi pada dictionary (for ejaan_lama, ejaan_baru in ejaan_lama_ke_baru.items())',
      '4 poin: Pengubahan substring dengan reassign kata = kata.replace(ejaan_lama, ejaan_baru) (ingat string bersifat immutable!)',
      '2 poin: Penggabungan kata-kata dengan " ".join(hasil) dan return hasilnya',
    ],
    explain:
      'Jebakan klasik: string di Python immutable sehingga kata.replace(...) harus di-reassign (kata = kata.replace(...)). Perhatikan juga urutan key di kamus: "dj", "tj", "nj", "sj" dicek sebelum "j" (dan memakai break sesuai kunci PDF agar hasil "dj"->"j" tidak langsung terubah lagi menjadi "y").',
  },
  {
    id: 'uas-2024-2025-q21',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 21',
    points: 11,
    type: 'essay',
    topicId: 'oop-class-subclass',
    prompt:
      'Lengkapi kode Python berikut sesuai dengan ketentuan yang diberikan.\nTerdapat suatu class mobil terbang yang dapat melakukan:\n- penambahan kecepatan: ketika dilakukan penambahan kecepatan, maka kecepatan kendaraan akan bertambah sebesar 10 satuan kecepatan\n- pengereman: ketika dilakukan pengereman, maka kecepatan kendaraan akan berkurang sebesar 15 satuan kecepatan\n- terbang: ketika terbang, maka kecepatan akan menaik sebanyak 2 kali lipat, posisi latitude dan longitude disesuaikan dengan koordinat mobil yang diberikan, dan program akan menampilkan keluaran di layar terminal berupa "Kendaraan sedang terbang"\n\nAdapun terdapat beberapa objek yang memiliki sifat hampir mirip dengan mobil terbang yang kemudian dibuat dalam class Car dan FlyingVehicle seperti berikut.\nBuatlah class FlyingCar yang mewarisi kedua class di atas.\n\nContoh output:\n>>> c = FlyingCar(color=\'red\',longitude=1,latitude=1,speed=0)\n>>> c.speedUp()              # speed += 10 -> speed: 10\n>>> c.speedUp()              # speed += 10 -> speed: 20\n>>> print(c.speed)\n20\n>>> c.fly(2,3)               # speed *= 2 -> speed:40, longi = 2, lat = 3\nKendaraan sedang terbang\n>>> print(c.longi)\n2\n>>> c.brake()                # speed -= 15 -> speed:25\n>>> print(c.speed)\n25\n>>> c.speedUp()              # speed += 10 -> speed:35\n>>> print(c.speed)\n35',
    code: `class Car:
    def __init__(self, color, speed):
        self.color = color
        self.speed = speed

    def speedUp(self):
        self.speed += 5

    def brake(self):
        self.speed -= 5

class FlyingVehicle:
    def __init__(self, color, longitude, latitude, speed):
        self.color = color
        self.longi = longitude
        self.lat = latitude
        self.speed = speed

    def brake(self):
        self.speed -= 15

    def fly(self):
        print("Kendaraan sedang terbang")

class FlyingCar(...): # TODO: Lengkapi parent class-nya
    # TODO: Lengkapi kode Anda di sini`,
    modelSolution: `class FlyingCar(FlyingVehicle, Car):
    def speedUp(self):
        self.speed += 10

    def fly(self, longitude, latitude):
        self.speed *= 2
        self.longi = longitude
        self.lat = latitude
        print("Kendaraan sedang terbang")`,
    rubric: [
      'Aspek 1 (+3 poin): Urutan inheritance (MRO) tepat yaitu class FlyingCar(FlyingVehicle, Car) agar brake() dan __init__() diwarisi dari FlyingVehicle',
      'Aspek 2 (+2 poin): Tidak membuat __init__ baru (mewarisi FlyingVehicle) atau memanggil super().__init__(color, longitude, latitude, speed)',
      'Aspek 3 (+3 poin): Override speedUp(self) dengan self.speed += 10',
      'Aspek 4 (+3 poin): Override fly(self, longitude, latitude) dengan self.speed *= 2, self.longi = longitude, self.lat = latitude, dan print("Kendaraan sedang terbang")',
    ],
    explain:
      'Urutan pewarisan (FlyingVehicle, Car) sangat penting! Karena FlyingVehicle ditempatkan pertama, FlyingCar otomatis mewarisi __init__(color, longitude, latitude, speed) dan brake() (-= 15) dari FlyingVehicle. Kita cukup meng-override speedUp() (+= 10) dan fly(longitude, latitude) (perhatikan nama atributnya self.longi dan self.lat!).',
  },
  {
    id: 'uas-2024-2025-q22',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 22',
    points: 11,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'uas-2024-q22-todo',
    prompt:
      'Seorang mahasiswa kreatif memiliki inisiatif untuk membuat aplikasi To-Do List yang dapat mengelola tugasnya sehari-hari dengan menggunakan Tkinter. Aplikasi tersebut memiliki tampilan antarmuka seperti gambar berikut ini.\n\nAplikasi ini memiliki beberapa kegunaan:\n1. Pengguna bisa menambahkan tugas dengan menulis nama tugas pada kolom masukan yang disediakan dan menekan tombol "Enter" pada keyboard.\n2. Tugas yang ditulis akan ditambahkan pada bagian bawah aplikasi (di dalam kotak dengan pinggiran hitam). Ketika tugas selesai ditambahkan, kolom masukan menjadi kosong.\n3. Pengguna dapat mencentang tugas yang sudah diselesaikan.\n\nLengkapi potongan kode di bawah ini agar aplikasi dapat berjalan sesuai dengan kegunaannya!',
    code: `import tkinter as tk
class ToDoApp(tk.Frame):
    def __init__(self, master = None):
        super().__init__(master)
        self.pack()

        # Widget untuk kolom masukan nama tugas
        self.task_input = ____(1)____  # 2 poin
        self.task_entry = tk.Entry(self, \\
                                   textvariable=self.task_input, \\
                                   width=25)
        self.task_entry.pack(pady=5, padx=30)

        # Label instruksi
        self.instruction_label = tk.Label(self, \\
                                          text="Tekan <ENTER> untuk menambahkan To-Do", \\
                                          font=("Arial", 7))
        self.instruction_label.pack()

        # Container untuk menaruh daftar tugas
        self.task_frame = tk.Frame( ____(2)____ , \\  # 1 poin
                                    relief="solid", borderwidth=1)
        self.task_frame.pack(pady=10)
        self.master.bind( ____(3)____ , self.add_task) # 2 poin

    def add_task(self, event=None):
        # Menambahkan To-Do list checklist
        check_var = ____(4)____  # 2 poin
        check_button = tk.Checkbutton( ____(5)____ , \\  # 2 poin
            text=self.task_input.get(), \\
            variable=check_var)
        check_button.pack()

        # Menghapus kolom masukan
        self.task_input.____(6)____  # 2 poin

app = ToDoApp()
app.master.title("To-Do List App")
app.master.mainloop()`,
    blanks: [
      { id: 'b1', label: '(1) # 2 poin', answers: ['tk.StringVar()'], displayAnswer: 'tk.StringVar()' },
      { id: 'b2', label: '(2) # 1 poin', answers: ['self'], displayAnswer: 'self' },
      { id: 'b3', label: '(3) # 2 poin', answers: ["'<Return>'", '"<Return>"'], displayAnswer: "'<Return>'" },
      { id: 'b4', label: '(4) # 2 poin', answers: ['tk.IntVar()', 'tk.BooleanVar()'], displayAnswer: 'tk.IntVar()' },
      { id: 'b5', label: '(5) # 2 poin', answers: ['self.task_frame'], displayAnswer: 'self.task_frame' },
      { id: 'b6', label: '(6) # 2 poin', answers: ['set("")', "set('')"], displayAnswer: 'set("")' },
    ],
    explain:
      '(1) tk.StringVar() menyimpan teks Entry; (2) self sebagai parent task_frame; (3) \'<Return>\' (harus pakai tanda kutip!) untuk event Enter; (4) tk.IntVar() atau tk.BooleanVar() untuk state Checkbutton; (5) self.task_frame sebagai parent Checkbutton; (6) set("") untuk mengosongkan StringVar (bukan delete() karena delete milik Entry/Text, bukan StringVar!).',
  },
  {
    id: 'uas-2024-2025-q23',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 23',
    points: 11,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt: 'Tuliskan output yang dicetak oleh program di atas:',
    code: `import math

class Vector(object):
    def __init__(self, param1 = 1, param2 = 1, param3 = 1):
        self.x = param1
        self.y = param2
        self.z = param3

    def __len__(self):
        return int(math.sqrt(self*self))

    def __mul__(self, other):
        if type(other) == Vector:
            return self.x * other.x + self.y * other.y + self.z * other.z
        elif type(other) == int:
            return Vector(other*self.x, other*self.y, other*self.z)
        else:
            return self

    def __str__(self):
        return f'<{self.x},{self.y},{self.z}>'

    def __rmul__(self, param):
        return self.__mul__(param)

v1 = Vector()
v2 = Vector(9,8,7)

result = v2*v1

print(v1)                           # Line 1 (1 poin)
print(result)                       # Line 2 (2 poin)
print(v2*3)                         # Line 3 (2 poin)
print(isinstance(7*v1,Vector))      # Line 4 (2 poin)
print(v2*'Fasilkom')                # Line 5 (2 poin)
print(len(Vector(1,2,2)))           # Line 6 (2 poin)`,
    blanks: [
      { id: 'l1', label: 'Line 1 (1 poin)', answers: ['<1,1,1>'], displayAnswer: '<1,1,1>' },
      { id: 'l2', label: 'Line 2 (2 poin)', answers: ['24'], displayAnswer: '24' },
      { id: 'l3', label: 'Line 3 (2 poin)', answers: ['<27,24,21>'], displayAnswer: '<27,24,21>' },
      { id: 'l4', label: 'Line 4 (2 poin)', answers: ['True'], displayAnswer: 'True' },
      { id: 'l5', label: 'Line 5 (2 poin)', answers: ['<9,8,7>'], displayAnswer: '<9,8,7>' },
      { id: 'l6', label: 'Line 6 (2 poin)', answers: ['3'], displayAnswer: '3' },
    ],
    explain:
      'Line 1: <1,1,1>. Line 2: 9*1 + 8*1 + 7*1 = 24. Line 3: <27,24,21>. Line 4: 7*v1 memanggil v1.__rmul__(7) -> Vector(7,7,7) -> True. Line 5: \'Fasilkom\' bukan Vector/int -> return self -> <9,8,7>. Line 6: int(sqrt(1+4+4)) = 3.',
  },
  {
    id: 'uas-2024-2025-q24',
    paperId: 'uas-2024-2025',
    numberLabel: 'Soal 24',
    points: 11,
    type: 'fill',
    topicId: 'iterasi',
    diagramId: 'uas-2024-q24-family',
    prompt:
      'Pak Bambang telah membuat sebuah class FamilyMember, yang memiliki atribut nama dan daftar anggota (anak-anaknya).\nAnda diminta untuk melengkapi method __iter__(self), sehingga jika suatu FamilyMember menjadi objek iterasi for loop, iterasi dilakukan dari kiri ke kanan untuk anggota-anggota di suatu generasi, kemudian berlanjut ke anggota di generasi berikutnya.\n\nHINT: Diagram di atas mensimulasikan urutan anggota yang ditampilkan di setiap iterasinya, ketika Tania menjadi objek iterasi for loop.\n\nIterasi sebuah FamilyMember memerlukan sebuah list untuk menyimpan anggota yang akan ditampilkan. Pada contoh ini, list tersebut akan diisi pertama kali oleh anak-anak Tania (yaitu Usep dan Bambang), kemudian loop mulai berjalan. Pada setiap iterasi loop akan dilakukan:\n- Elemen pertama dari list akan diambil untuk ditampilkan dan dihapus dari list.\n- Anak-anak dari elemen pertama tersebut (misal: anak dari Usep yaitu Rahmat), akan ditambahkan semua di ujung (akhir dari) list.\n- Kemudian, proses loop berlanjut ke iterasi berikutnya, mengulang dari prosedur no. 1\n\nLoop ini akan berhenti jika isi dari list sudah habis.\n\nLengkapi implementasi class FamilyMember berikut:',
    code: `class FamilyMember:
    def __init__(self, name):
        self.__name = name
        self.__children = []

    def add_child(self, child):
        self.__children.append(child)

    def get_children(self):
        return self.__children

    def get_name(self):
        return self.__name

    def __iter__(self):
        children_queue = []
        children_queue.____(#1)____                # 2 poin  (#1)
        while ____(#2)____ :                       # 1 poin  (#2)
            current = ____(#3)____                 # 2 poin  (#3)
            del ____(#4)____                       # 2 poin  (#4)
            children_queue.____(#5)____            # 2 poin  (#5)
            ____(#6)____ ____(#7)____              # 1+1 poin (#6 #7)`,
    blanks: [
      { id: 'b1', label: '(#1) 2 poin', answers: ['extend(self.__children)', 'extend(self.get_children())'], displayAnswer: 'extend(self.__children)' },
      { id: 'b2', label: '(#2) 1 poin', answers: ['len(children_queue) != 0', 'len(children_queue) > 0', 'children_queue'], displayAnswer: 'len(children_queue) != 0' },
      { id: 'b3', label: '(#3) 2 poin', answers: ['children_queue[0]'], displayAnswer: 'children_queue[0]' },
      { id: 'b4', label: '(#4) 2 poin', answers: ['children_queue[0]'], displayAnswer: 'children_queue[0]' },
      { id: 'b5', label: '(#5) 2 poin', answers: ['extend(current.get_children())'], displayAnswer: 'extend(current.get_children())' },
      { id: 'b6', label: '(#6) 1 poin', answers: ['yield'], displayAnswer: 'yield' },
      { id: 'b7', label: '(#7) 1 poin', answers: ['current'], displayAnswer: 'current' },
    ],
    explain:
      'Ini adalah traversal BFS menggunakan queue berbasis list: (#1) extend(self.__children), (#2) len(children_queue) != 0, (#3) children_queue[0], (#4) del children_queue[0] (bukan del current — del current hanya menghapus variabel lokal, bukan menghapus elemen dari antrean!), (#5) extend(current.get_children()), (#6) yield, (#7) current.',
  },
];
