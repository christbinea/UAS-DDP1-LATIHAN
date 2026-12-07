import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2025: UjiQuestion[] = [
  // =========================================================================
  // PAPER 7: UAS GANJIL 2025/2026 — JUMAT, 19 DES 2025 (26 soal)
  // =========================================================================
  {
    id: 'uas-2025-2026-q1',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 1',
    points: 2.5,
    type: 'single',
    topicId: 'if-else',
    prompt: 'Diketahui `a = -43` dan `b = 10`. Ekspresi manakah yang mencetak `(-5, 7)`?',
    options: [
      'a. (a / b, a % b)',
      'b. (int(a / b), a % b)',
      'c. (a // b, -(a % b))',
      'd. (a // b, a % b)',
    ],
    answer: 3,
    explain: 'Di Python, floor division `//` membulatkan ke bawah menuju negatif tak hingga: `-43 // 10 = -5`, dan modulo `%` memiliki tanda sama dengan pembagi `b`: `-43 - (-5 * 10) = 7`. Jadi `(a // b, a % b) == (-5, 7)`.',
  },
  {
    id: 'uas-2025-2026-q2',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'oop-attributes',
    prompt: 'Lengkapi `class Server` berikut agar semua instance `Server` berbagi satu daftar `active_connections` di tingkat class dan setiap pemanggilan `connect(user_id)` menambah `user_id` ke daftar tersebut:',
    code: `class Server:
    active_connections = __(1)__

    def __init__(self, name):
        self.name = name

    def connect(self, user_id):
        Server.__(2)__`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: '[]', answers: ['[]'], displayAnswer: '[]' },
      {
        id: 'b2',
        label: '(2)',
        placeholder: 'active_connections.append(user_id)',
        answers: ['active_connections.append(user_id)', 'Server.active_connections.append(user_id)'],
        displayAnswer: 'active_connections.append(user_id)',
      },
    ],
    explain: 'Class attribute `active_connections = []` dibagi bersama seluruh instance `Server`. Memanggil `Server.active_connections.append(user_id)` menambah koneksi aktif pada list bersama tersebut.',
  },
  {
    id: 'uas-2025-2026-q3',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 3',
    points: 10,
    type: 'fill',
    topicId: 'files-binary',
    prompt: 'Lengkapi potongan program yang menulis bilangan bulat bertanda 4-byte (big-endian two\'s complement) `-378642069` ke berkas biner `data.bin`, lalu tentukan 4 byte heksadesimal yang tersimpan (`\\x..`):',
    code: `import struct

with open("data.bin", "__(1)__") as f:
    f.write(struct.pack(">i", -378642069))

# Isi 4 byte mentah (hex escape) di dalam data.bin: __(2)__`,
    blanks: [
      { id: 'b1', label: '(1) mode file', placeholder: 'wb', answers: ['wb', '"wb"', "'wb'"], displayAnswer: 'wb' },
      {
        id: 'b2',
        label: '(2) 4 byte big-endian (hex escape)',
        placeholder: '\\xE9\\x6E\\x61\\x6B',
        answers: ['\\xE9\\x6E\\x61\\x6B', '\\xe9\\x6e\\x61\\x6b', '\\xe9nak', "b'\\xe9nak'", 'énak', 'E9 6E 61 6B', 'E96E616B'],
        caseInsensitive: true,
        displayAnswer: '\\xE9\\x6E\\x61\\x6B',
      },
    ],
    explain: 'Two\'s complement 32-bit dari `-378642069`: `2^32 - 378642069 = 3916325227 = 0xE96E616B`. Dalam urutan big-endian (`>i`), 4 byte yang ditulis adalah `\\xE9\\x6E\\x61\\x6B` (dalam latin-1 terbaca `b"\\xe9nak"` / `"énak"`).',
  },
  {
    id: 'uas-2025-2026-q4',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 4',
    points: 2.5,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt: 'Diberikan dua pernyataan tentang OOP di Python:\n(A) Every instance of a subclass is also an instance of its superclass.\n(B) Every instance of a superclass is also an instance of its subclass.\n\nManakah pernyataan yang BENAR?',
    options: [
      'a. Both A and B',
      'b. Only B',
      'c. Only A',
      'd. Neither A nor B',
    ],
    answer: 2,
    explain: 'Relasi pewarisan bersifat *is-a* satu arah: setiap objek subclass adalah instance superclass (`isinstance(sub_obj, Super) == True`), tetapi tidak sebaliknya.',
  },
  {
    id: 'uas-2025-2026-q5',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 5',
    points: 2.5,
    type: 'single',
    topicId: 'string',
    prompt: 'Apakah tipe data dari literal `"1234"` di Python?',
    options: [
      'a. str',
      'b. int',
      'c. float',
      'd. list',
    ],
    answer: 0,
    explain: 'Segala karakter yang diapit tanda kutip (`"..."` atau `\'...\'`) bertipe `str` (string), meskipun isinya digit angka.',
  },
  {
    id: 'uas-2025-2026-q6',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 6',
    points: 2.5,
    type: 'single',
    topicId: 'oop-operator-overloading',
    prompt: 'Di balik layar, ekspresi operator modulo `a % b` dipetakan Python ke pemanggilan special method yang mana?',
    options: [
      'a. a.__rem__(b)',
      'b. a.__modulo__(b)',
      'c. a.__mod__(b)',
      'd. a.__percent__(b)',
    ],
    answer: 2,
    explain: 'Operator `%` dipetakan ke special method `__mod__`, yaitu `a.__mod__(b)`.',
  },
  {
    id: 'uas-2025-2026-q7',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 7',
    points: 2.5,
    type: 'single',
    topicId: 'list',
    diagramId: 'uas-2025-q7-memory',
    prompt: 'Perhatikan urutan assignment berikut:\n`x = 5`\n`y = 18`\n`y = x`\nDiagram model memori (A)–(D) manakah yang tepat menggambarkan kondisi referensi variabel setelah baris terakhir dijalankan?',
    options: [
      'a. Diagram (A)',
      'b. Diagram (B)',
      'c. Diagram (C)',
      'd. Diagram (D)',
    ],
    answer: 0,
    explain: 'Setelah `y = x`, variabel `y` tidak lagi menunjuk ke objek `18`, melainkan menunjuk ke objek `5` yang sama dengan yang dirujuk `x` — sesuai **Diagram (A)**.',
  },
  {
    id: 'uas-2025-2026-q8',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 8',
    points: 5,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt: 'Diketahui `class Rectangle` memiliki method `getWidth()` dan `getArea()` (camelCase). Lengkapi `class Square` berikut:',
    code: `class Square(__(1)__):
    def __init__(self, edge, color="white"):
        super()__(2)__
        self.__color = color

    def __str__(self):
        return __(3)__
        # Format: Square(edge=5,color=blue,area=25)`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'Rectangle', answers: ['Rectangle'], displayAnswer: 'Rectangle' },
      {
        id: 'b2',
        label: '(2)',
        placeholder: '.__init__(edge, edge)',
        answers: ['.__init__(edge, edge)', '.__init__(edge,edge)', '__init__(edge, edge)', '__init__(edge,edge)'],
        displayAnswer: '.__init__(edge, edge)',
      },
      {
        id: 'b3',
        label: '(3)',
        placeholder: 'f"Square(edge={self.getWidth()},color={self.__color},area={self.getArea()})"',
        answers: [
          'f"Square(edge={self.getWidth()},color={self.__color},area={self.getArea()})"',
          "f'Square(edge={self.getWidth()},color={self.__color},area={self.getArea()})'",
        ],
        displayAnswer: 'f"Square(edge={self.getWidth()},color={self.__color},area={self.getArea()})"',
      },
    ],
    explain: 'Perhatikan penamaan method camelCase (`getWidth()` dan `getArea()`), serta panggilan `super().__init__(edge, edge)`.',
  },
  {
    id: 'uas-2025-2026-q9',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 9',
    points: 2.5,
    type: 'single',
    topicId: 'iterasi',
    prompt: 'Apa keluaran dari potongan kode iterator berikut?',
    code: `r = range(6, 100, 5)
ri = iter(r)
print(next(ri))`,
    options: [
      'a. 5',
      'b. 6',
      'c. 11',
      'd. [6, 11, 16, ...]',
    ],
    answer: 1,
    explain: 'Pemanggilan `next(ri)` pertama kali mengambil elemen awal dari `range(6, 100, 5)`, yaitu `6`.',
  },
  {
    id: 'uas-2025-2026-q10',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 10',
    points: 2.5,
    type: 'single',
    topicId: 'function',
    prompt: 'Manakah penulisan ulang fungsi `abc` berikut yang tepat menggunakan `lambda`?',
    code: `def abc(x, y):
    return x ** 2 + y ** 3`,
    options: [
      'a. abc = lambda x, y: x ** 2 + y ** 3',
      'b. abc = lambda (x, y) -> x ** 2 + y ** 3',
      'c. lambda abc(x, y): return x ** 2 + y ** 3',
      'd. abc = def(x, y): x ** 2 + y ** 3',
    ],
    answer: 0,
    explain: 'Sintaks lambda Python adalah `lambda param1, param2: ekspresi` tanpa kata kunci `return`.',
  },
  {
    id: 'uas-2025-2026-q11',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 11',
    points: 2.5,
    type: 'single',
    topicId: 'rekursif',
    prompt: 'Manakah implementasi fungsi rekursif `rf(lst)` yang BENAR untuk menjumlahkan seluruh elemen bertipe `int` di dalam nested list `lst` (mengabaikan elemen non-int/list)?',
    options: [
      'a. if not lst: return 0 | head = rf(lst[0]) if isinstance(lst[0], list) else (lst[0] if isinstance(lst[0], int) else 0) | return head + rf(lst[1:])',
      'b. if not lst: return 1 | return lst[0] + rf(lst[1:])',
      'c. if len(lst) == 1: return lst[0] | return rf(lst[0]) + rf(lst[1:])',
      'd. return sum(lst) + rf(lst[1:])',
    ],
    answer: 0,
    explain: 'Opsi (a) memiliki base case list kosong mengembalikan `0`, masuk secara rekursif jika elemen adalah `list`, menambahkan nilainya jika `int`, dan melanjutkan ke `lst[1:]`.',
  },
  {
    id: 'uas-2025-2026-q12',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 12',
    points: 2.5,
    type: 'single',
    topicId: 'function',
    prompt: 'Dalam pilar Computational Thinking, kemampuan mengidentifikasi kesamaan atau perilaku berulang dari berbagai masalah disebut:',
    options: [
      'a. decomposition',
      'b. abstraction',
      'c. algorithm design',
      'd. pattern recognition',
    ],
    answer: 3,
    explain: '**Pattern recognition** adalah pengenalan pola/kesamaan berulang, sedangkan decomposition memecah masalah dan abstraction menyaring detail yang tidak relevan.',
  },
  {
    id: 'uas-2025-2026-q13',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 13',
    points: 5,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'uas-2025-q13-sumapp',
    prompt: 'Lengkapi aplikasi Tkinter `SumApp` berikut yang menerima beberapa bilangan dipisahkan spasi pada Entry, lalu menampilkan jumlahnya ketika tombol Enter ditekan:',
    code: `import tkinter as tk

class SumApp:
    def __init__(self, master):
        self.entry = __(1)__(master)
        self.entry.pack()
        self.entry.bind(__(2)__, self.compute)
        self.result_lbl = tk.Label(master, text="Jumlah: 0")
        self.result_lbl.pack()

    def compute(self, event):
        nums = [int(x) for x in self.entry.__(3)__().__(4)__()]
        self.result_lbl["text"] = f"Jumlah: {__(5)__(nums)}"`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'tk.Entry', answers: ['tk.Entry'], displayAnswer: 'tk.Entry' },
      { id: 'b2', label: '(2)', placeholder: '"<Return>"', answers: ['"<Return>"', "'<Return>'"], displayAnswer: '"<Return>"' },
      { id: 'b3', label: '(3)', placeholder: 'get', answers: ['get'], displayAnswer: 'get' },
      { id: 'b4', label: '(4)', placeholder: 'split', answers: ['split'], displayAnswer: 'split' },
      { id: 'b5', label: '(5)', placeholder: 'sum', answers: ['sum'], displayAnswer: 'sum' },
    ],
    explain: '`tk.Entry` untuk kolom input, di-bind ke `"<Return>"`, teks diambil dengan `.get()`, dipecah spasi dengan `.split()`, lalu dijumlahkan dengan `sum(nums)`.',
  },
  {
    id: 'uas-2025-2026-q14',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 14',
    points: 2.5,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt: 'Apa keluaran dari potongan kode pewarisan berikut?',
    code: `class A:
    def __init__(self, i=0):
        self.i = i

class B(A):
    def __init__(self, j=0):
        super().__init__(9)
        self.j = j

b = B(25)
print(b.i, b.j)`,
    options: [
      'a. 9 25',
      'b. 0 25',
      'c. 25 9',
      'd. AttributeError',
    ],
    answer: 0,
    explain: '`B(25)` memanggil `super().__init__(9)` yang mengatur `self.i = 9`, lalu `self.j = 25`. Jadi dicetak `9 25`.',
  },
  {
    id: 'uas-2025-2026-q15',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 15',
    points: 2.5,
    type: 'single',
    topicId: 'iterasi',
    prompt: 'Apa keluaran dari potongan kode iterator berikut?',
    code: `ri = iter(range(6, 50, 5))
x = list(ri)[-1]
print(list(ri))`,
    options: [
      'a. [6, 11, 16, 21, 26, 31, 36, 41, 46]',
      'b. []',
      'c. [46]',
      'd. StopIteration',
    ],
    answer: 1,
    explain: 'Iterator hanya dapat ditelusuri satu kali (exhaustible). Pemanggilan `list(ri)` pertama menghabiskan seluruh elemen `ri`, sehingga `list(ri)` kedua mengembalikan list kosong `[]`.',
  },
  {
    id: 'uas-2025-2026-q16',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 16',
    points: 2.5,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt: 'Untuk objek `x = float("3.0")`, tipe manakah yang membuat `isinstance(x, T)` bernilai `True`?\n(A) `str`   (B) `int`   (C) `object`   (D) `float`',
    options: [
      'a. Only D',
      'b. A and D',
      'c. C and D',
      'd. B, C, and D',
    ],
    answer: 2,
    explain: '`float("3.0")` bertipe `float`, dan semua tipe di Python adalah turunan dari `object`. Jadi `isinstance(x, object)` dan `isinstance(x, float)` keduanya `True` (C dan D).',
  },
  {
    id: 'uas-2025-2026-q17',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 17',
    points: 2.5,
    type: 'single',
    topicId: 'if-else',
    prompt: 'Pada fungsi `add_many(*args)` menggunakan Python Structural Pattern Matching (`match-case`), sintaks manakah yang benar untuk mencocokkan elemen bertipe `int` ATAU `float` dan menangkap nilainya ke variabel `x`?',
    options: [
      'a. match elem: case int or float as x:',
      'b. switch elem: case int(x) | float(x):',
      'c. match elem: case int(x) | float(x):',
      'd. match elem: case (int, float) x:',
    ],
    answer: 2,
    explain: 'Pada `match-case` Python 3.10+, pola OR menggunakan operator `|` dan class pattern menangkap nilai melalui `int(x) | float(x)`.',
  },
  {
    id: 'uas-2025-2026-q18',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 18',
    points: 10,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt: 'Lengkapi method `__rmul__(self, param)` (Line 0) pada `class Vector` agar ekspresi `5 * v1` bekerja, lalu tuliskan 5 baris outputnya (Line 1 s.d. Line 5):',
    code: `class Vector:
    def __init__(self, coords):
        self.coords = list(coords)
    def __str__(self):
        return "<" + ",".join(str(x) for x in self.coords) + ">"
    def __len__(self):
        return len(self.coords)
    def __mul__(self, param):
        if isinstance(param, Vector):
            return sum(a * b for a, b in zip(self.coords, param.coords))
        return Vector([a * param for a in self.coords])
    def __rmul__(self, param):
        return __(Line 0)__
    def __eq__(self, other):
        return self.coords == other.coords

v1 = Vector([7, -8, 9])
v2 = Vector([1, 2, 3])
print(v1 * Vector([1, 0, 1]))   # Line 1
print(5 * v1)                   # Line 2
print(v1 == v2)                 # Line 3
print(v1)                       # Line 4
print(len(Vector([1, 2, 3, 4, 5]))) # Line 5`,
    blanks: [
      { id: 'l0', label: 'Line 0 — return pada __rmul__', placeholder: 'self.__mul__(param)', answers: ['self.__mul__(param)', 'self * param'], displayAnswer: 'self.__mul__(param)' },
      { id: 'l1', label: 'Line 1 — dot product', placeholder: '16', answers: ['16'], displayAnswer: '16' },
      { id: 'l2', label: 'Line 2 — print(5 * v1)', placeholder: '<...>', answers: ['<35,-40,45>'], displayAnswer: '<35,-40,45>' },
      { id: 'l3', label: 'Line 3 — print(v1 == v2)', placeholder: 'True / False', answers: ['False'], displayAnswer: 'False' },
      { id: 'l4', label: 'Line 4 — print(v1)', placeholder: '<...>', answers: ['<7,-8,9>'], displayAnswer: '<7,-8,9>' },
      { id: 'l5', label: 'Line 5 — len(...)', placeholder: '5', answers: ['5'], displayAnswer: '5' },
    ],
    explain: 'Reflected multiplication `__rmul__` dipanggil saat operand kiri (`int`) tidak mendukung `int * Vector`, sehingga didelegasikan kembali ke `self.__mul__(param)` (atau `self * param`). `5 * Vector([7, -8, 9])` menghasilkan `<35,-40,45>`, sementara `v1` asli tetap `<7,-8,9>`.',
  },
  {
    id: 'uas-2025-2026-q19',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 19',
    points: 2.5,
    type: 'single',
    topicId: 'exception-handling',
    prompt: 'Jika `dividend = "235"` dan `divisor = "zero"`, exception apa yang muncul saat menjalankan `int(dividend) / int(divisor)`?',
    options: [
      'a. ValueError',
      'b. ZeroDivisionError',
      'c. TypeError',
      'd. NameError',
    ],
    answer: 0,
    explain: '`int("zero")` gagal lebih dulu sebelum pembagian dilakukan, melempar `ValueError`.',
  },
  {
    id: 'uas-2025-2026-q20',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 20',
    points: 2.5,
    type: 'single',
    topicId: 'tuple',
    prompt: 'Apa keluaran dari potongan kode tuple unpacking berikut?',
    code: `a = 25
b = 75
(a, b) = b, a
print(b, a)`,
    options: [
      'a. 75 25',
      'b. 25 25',
      'c. 25 75',
      'd. 75 75',
    ],
    answer: 2,
    explain: 'Setelah swap `(a, b) = b, a`, nilai `a = 75` dan `b = 25`. Perhatikan `print(b, a)` mencetak `b` dulu baru `a`, yaitu `25 75`!',
  },
  {
    id: 'uas-2025-2026-q21',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 21',
    points: 2.5,
    type: 'single',
    topicId: 'oop-overriding',
    prompt: 'Apa keluaran dari potongan kode polymorphism berikut?',
    code: `class Student:
    def getInfo(self):
        return "Student"
    def printStudent(self):
        print(self.getInfo())

class GraduateStudent(Student):
    def getInfo(self):
        return "Graduate Student"

GraduateStudent().printStudent()`,
    options: [
      'a. Student',
      'b. None',
      'c. Graduate Student',
      'd. AttributeError',
    ],
    answer: 2,
    explain: 'Di dalam `Student.printStudent()`, `self` merujuk pada instance `GraduateStudent`, sehingga `self.getInfo()` secara dinamis memanggil override milik `GraduateStudent` → `"Graduate Student"`.',
  },
  {
    id: 'uas-2025-2026-q22',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 22',
    points: 2.5,
    type: 'single',
    topicId: 'if-else',
    prompt: 'Perhatikan fungsi `adds(*args)` dengan `match-case` berikut. Apa nilai kembalian dari `adds(-12, 1, 2.0, 3, "56", 7, -7.5, "-123", 6)`?',
    code: `def adds(*args):
    total = 0
    for elem in args:
        match elem:
            case int(x) if x > 0:
                total += x
            case str(s) if s.lstrip("-").isdigit():
                total += int(s)
            case _:
                pass
    return total`,
    options: [
      'a. -50',
      'b. -55.5',
      'c. 5',
      'd. -62',
    ],
    answer: 0,
    explain: 'Elemen `int` positif: `1 + 3 + 7 + 6 = 17` (`-12` tidak memenuhi `x > 0`, sedangkan `2.0` dan `-7.5` bertipe `float` sehingga dilewati). Elemen `str` numerik: `"56"` (`+56`) dan `"-123"` (`-123`). Total akhir = `17 + 56 - 123 = -50`.',
  },
  {
    id: 'uas-2025-2026-q23',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 23',
    points: 2.5,
    type: 'single',
    topicId: 'function',
    prompt: 'Diberikan `foldl(f, acc, seq)` yang memanggil `acc = f(acc, x)`. Lambda manakah yang mengonversi string oktal `"7253"` menjadi bilangan desimal `3755` lewat `foldl(f, 0, "7253")`?',
    options: [
      'a. lambda acc, x: (acc * 10) + int(x)',
      'b. lambda acc, x: (acc * 8) + int(x)',
      'c. lambda x, acc: (acc * 8) + int(x)',
      'd. lambda acc, x: acc + int(x) * 8',
    ],
    answer: 1,
    explain: 'Skema Horner basis 8: `(((0*8 + 7)*8 + 2)*8 + 5)*8 + 3 = 3755`. Karena `f(acc, x)` menerima `acc` dulu baru `x`, lambda yang benar adalah `lambda acc, x: (acc * 8) + int(x)`.',
  },
  {
    id: 'uas-2025-2026-q24',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 24',
    points: 2.5,
    type: 'single',
    topicId: 'tuple',
    prompt: 'Setelah menjalankan `a, b, c, *d, e, f = "fasilkomUI"`, apakah nilai dari variabel `d`?',
    options: [
      'a. "ilkom"',
      'b. ("i", "l", "k", "o", "m")',
      'c. ["i", "l", "k", "o", "m"]',
      'd. ["s", "i", "l", "k", "o"]',
    ],
    answer: 2,
    explain: '`a="f"`, `b="a"`, `c="s"`, `e="U"`, `f="I"`. Starred unpacking `*d` selalu mengumpulkan sisa elemen di tengah ke dalam sebuah **list**: `["i", "l", "k", "o", "m"]`.',
  },
  {
    id: 'uas-2025-2026-q25',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 25',
    points: 10,
    type: 'essay',
    topicId: 'function',
    prompt: 'Implementasikan class iterator `OddSquareRange(start, end)` yang memiliki `__len__`, `__iter__`, dan `__next__` untuk menghasilkan bilangan dari `start` hingga `end - 1`, di mana bilangan **ganjil dikuadratkan** (`val ** 2`) sedangkan bilangan **genap dibiarkan tetap** (`val`).\n\nContoh: `list(OddSquareRange(1, 6))` → `[1, 2, 9, 4, 25]`.',
    code: `class OddSquareRange:
    def __init__(self, start, end):
        self.start = start
        self.end = end

    def __len__(self):
        # Lengkapi

    def __iter__(self):
        # Lengkapi

    def __next__(self):
        # Lengkapi`,
    modelSolution: `class OddSquareRange:
    def __init__(self, start, end):
        self.start = start
        self.end = end

    def __len__(self):
        return max(0, self.end - self.start)

    def __iter__(self):
        self.cur = self.start
        return self

    def __next__(self):
        if self.cur >= self.end:
            raise StopIteration
        val = self.cur
        self.cur += 1
        return val ** 2 if val % 2 == 1 else val`,
    rubric: [
      '`__len__` mengembalikan `self.end - self.start` (atau `max(0, self.end - self.start)`).',
      '`__iter__` mereset pointer `self.cur = self.start` dan mengembalikan `self`.',
      '`__next__` melempar `StopIteration` saat `self.cur >= self.end`, menaikkan `self.cur += 1`, dan mengembalikan `val ** 2` untuk ganjil atau `val` untuk genap.',
    ],
    explain: 'Protokol iterator Python membutuhkan `__iter__` (mengembalikan objek iterator) dan `__next__` (menghasilkan elemen berikutnya atau melempar `StopIteration` saat habis).',
  },
  {
    id: 'uas-2025-2026-q26',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 26',
    points: 2.5,
    type: 'single',
    topicId: 'files-non-binary',
    prompt: 'Komponen memori komputer manakah yang bersifat **volatile** (datanya hilang ketika aliran listrik dimatikan)?',
    options: [
      'a. SSD (Solid State Drive)',
      'b. Hard Disk Drive (HDD)',
      'c. Flash Drive (USB)',
      'd. main memory (RAM)',
    ],
    answer: 3,
    explain: '**Main memory (RAM)** bersifat volatile, sedangkan media penyimpanan sekunder seperti HDD, SSD, dan USB flash drive bersifat non-volatile.',
  },
];
