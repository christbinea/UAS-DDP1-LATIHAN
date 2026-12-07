import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2017_2021: UjiQuestion[] = [
  // =========================================================================
  // PAPER 1: UAS SUSULAN DES 2017 (9 soal)
  // =========================================================================
  {
    id: 'uas-2017-des-q1',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 1',
    points: 5,
    type: 'fill',
    topicId: 'exception-handling',
    prompt: 'Apa keluaran dari potongan kode Python berikut?',
    code: `x = 20
y = 10
try:
    x += int("7")
except (ValueError, NameError):
    y += 10
    x = x + y
else:
    x += 30
finally:
    y += x
    print(x)
    print(y)`,
    blanks: [
      { id: 'b1', label: 'Baris 1 — print(x)', placeholder: 'Contoh: 57', answers: ['57'], displayAnswer: '57' },
      { id: 'b2', label: 'Baris 2 — print(y)', placeholder: 'Contoh: 67', answers: ['67'], displayAnswer: '67' },
    ],
    explain: '`int("7")` berhasil (tidak error), sehingga `x = 20 + 7 = 27`. Karena tidak ada exception, blok `else` dijalankan: `x = 27 + 30 = 57`. Lalu blok `finally` selalu dijalankan: `y = 10 + 57 = 67`. Output: `57` dan `67`.',
  },
  {
    id: 'uas-2017-des-q2',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'files-non-binary',
    prompt: 'Misalkan terdapat berkas teks `fasilkom.txt` yang hanya berisi satu baris teks:\n`fakultas ilmu komputer ui`\nApa keluaran dari potongan program berikut?',
    code: `with open("fasilkom.txt", "r") as x:
    x.seek(5)
    x.read(5)
    print(x.tell())
    x.seek(15)
    print(x.read(2))`,
    blanks: [
      { id: 'b1', label: 'Baris 1 — print(x.tell())', placeholder: 'Posisi kursor', answers: ['10'], displayAnswer: '10' },
      { id: 'b2', label: 'Baris 2 — print(x.read(2))', placeholder: '2 karakter', answers: ['om', '"om"', "'om'"], displayAnswer: 'om' },
    ],
    explain: '`x.seek(5)` menempatkan pointer di indeks 5 (`"t"`). `x.read(5)` membaca 5 karakter (`"tas i"`), sehingga `x.tell()` mengembalikan `10`. Lalu `x.seek(15)` menggeser pointer ke indeks 15 (`"o"` pada `"komputer"`), dan `x.read(2)` membaca `"om"`.',
  },
  {
    id: 'uas-2017-des-q3',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 3',
    points: 5,
    type: 'fill',
    topicId: 'dictionary',
    prompt: 'Apa keluaran dari potongan kode dictionary comprehension berikut?',
    code: `print({x: len(x) for x in "uas ddp kesatu dan ddp kedua".split() if len(x) < 4})`,
    blanks: [
      {
        id: 'b1',
        label: 'Output',
        placeholder: "{'uas': 3, ...}",
        answers: ["{'uas': 3, 'ddp': 3, 'dan': 3}", '{"uas": 3, "ddp": 3, "dan": 3}'],
        displayAnswer: "{'uas': 3, 'ddp': 3, 'dan': 3}",
      },
    ],
    explain: '`.split()` menghasilkan `["uas", "ddp", "kesatu", "dan", "ddp", "kedua"]`. Yang panjangnya `< 4` adalah `"uas"`, `"ddp"`, `"dan"`, `"ddp"`. Karena key dictionary unik, `"ddp"` hanya muncul sekali dengan urutan penyisipan pertama: `{\'uas\': 3, \'ddp\': 3, \'dan\': 3}`.',
  },
  {
    id: 'uas-2017-des-q4',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 4',
    points: 5,
    type: 'fill',
    topicId: 'if-else',
    prompt: 'Tuliskan representasi angka desimal `50` dalam sistem bilangan berikut:',
    blanks: [
      { id: 'a', label: '(a) Biner (basis 2)', placeholder: 'Contoh: 110010', answers: ['110010', '0b110010'], caseInsensitive: true, displayAnswer: '110010' },
      { id: 'b', label: '(b) Hexadecimal (basis 16)', placeholder: 'Contoh: 32', answers: ['32', '0x32'], caseInsensitive: true, displayAnswer: '32' },
    ],
    explain: '`50 = 32 + 16 + 2 = 2^5 + 2^4 + 2^1` sehingga binernya `110010`. Untuk heksadesimal: `50 = 3 * 16 + 2`, sehingga hasilnya `32` (`0x32`).',
  },
  {
    id: 'uas-2017-des-q5',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 5',
    points: 10,
    type: 'fill',
    topicId: 'set',
    prompt: 'Apa keluaran dari potongan kode operasi set berikut?',
    code: `def fun(x, y):
    x = y
    y = {5, 2, 3}
    return x.symmetric_difference(y)

a, b = {1, 3, 2, 3}, {4, 2, 3, 4}
z = fun(a, b)
print(a)
print(b)
print(z)`,
    blanks: [
      { id: 'b1', label: 'Baris 1 — print(a)', placeholder: '{...}', answers: ['{1, 2, 3}'], isSet: true, displayAnswer: '{1, 2, 3}' },
      { id: 'b2', label: 'Baris 2 — print(b)', placeholder: '{...}', answers: ['{2, 3, 4}'], isSet: true, displayAnswer: '{2, 3, 4}' },
      { id: 'b3', label: 'Baris 3 — print(z)', placeholder: '{...}', answers: ['{4, 5}'], isSet: true, displayAnswer: '{4, 5}' },
    ],
    explain: 'Set otomatis menghapus duplikat: `a = {1, 2, 3}` dan `b = {2, 3, 4}`. Di dalam `fun(x, y)`, rebinding `x = y` dan `y = {5, 2, 3}` hanya mengubah variabel lokal, tidak memutasi `a` maupun `b`. `x.symmetric_difference(y)` = `{2, 3, 4} ^ {5, 2, 3} = {4, 5}`.',
  },
  {
    id: 'uas-2017-des-q6',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 6',
    points: 10,
    type: 'fill',
    topicId: 'oop-overriding',
    prompt: 'Apa keluaran dari kode pewarisan class berikut?',
    code: `class Gadget:
    def __init__(self, merek, tipe):
        self.merek = merek
        self.tipe = tipe
    def __str__(self):
        return 'Gadget {} dengan tipe {}'.format(self.merek, self.tipe)

class Handphone(Gadget):
    def __init__(self, merek, tipe, os):
        super().__init__(merek, tipe)
        self.os = os
    def __str__(self):
        return super().__str__() + ': Handphone {} dengan os {}'.format(self.merek, self.os)

class Tablet(Gadget):
    def __init__(self, merek, tipe, ukuran):
        super().__init__(merek, tipe)
        self.ukuran = ukuran
    def __str__(self):
        return 'Tablet berukuran {} inch'.format(self.ukuran)

tb = Tablet("Super", "3", "12")
print(tb)
hp = Handphone("Space", "2", "Door")
print(hp)`,
    blanks: [
      { id: 'b1', label: 'Baris 1 — print(tb)', placeholder: 'Output Tablet...', answers: ['Tablet berukuran 12 inch'], displayAnswer: 'Tablet berukuran 12 inch' },
      {
        id: 'b2',
        label: 'Baris 2 — print(hp)',
        placeholder: 'Output Handphone...',
        answers: ['Gadget Space dengan tipe 2: Handphone Space dengan os Door'],
        displayAnswer: 'Gadget Space dengan tipe 2: Handphone Space dengan os Door',
      },
    ],
    explain: '`Tablet.__str__` meng-override sepenuhnya tanpa `super().__str__()`, mencetak `Tablet berukuran 12 inch`. `Handphone.__str__` memanggil `super().__str__()` terlebih dahulu lalu menggabungkan `: Handphone Space dengan os Door`.',
  },
  {
    id: 'uas-2017-des-q7',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 7',
    points: 20,
    type: 'essay',
    topicId: 'rekursif',
    prompt: 'Buatlah sebuah fungsi rekursif `rata_rata(alist)` yang menerima sebuah list bersarang (nested list) berisi bilangan bulat dan mengembalikan nilai rata-rata seluruh bilangan di dalamnya.\n\nKetentuan:\n- Dilarang menggunakan perulangan (`for` atau `while`).\n- Dilarang menggunakan fungsi built-in `sum()` maupun method `.count()`.\n- List dijamin minimal memiliki 1 bilangan bulat.\n\nContoh:\n- `rata_rata([1, [2, 3, [4]]])` → `2.5`\n- `rata_rata([[10, 20], 30])` → `20.0`',
    modelSolution: `def _total_dan_jumlah(alist):
    if not alist:
        return (0, 0)
    head = alist[0]
    if isinstance(head, list):
        t1, c1 = _total_dan_jumlah(head)
    else:
        t1, c1 = head, 1
    t2, c2 = _total_dan_jumlah(alist[1:])
    return (t1 + t2, c1 + c2)

def rata_rata(alist):
    total, count = _total_dan_jumlah(alist)
    return total / count`,
    rubric: [
      'Tidak menggunakan loop (for/while) maupun sum()/count().',
      'Menangani base case list kosong dengan benar.',
      'Mendeteksi elemen bertipe list (`isinstance(head, list)`) untuk melakukan rekursi ke dalam sub-list.',
      'Menghitung akumulasi total nilai DAN jumlah elemen secara rekursif, lalu membagi `total / count`.',
    ],
    explain: 'Karena rata-rata membutuhkan total sekaligus banyaknya bilangan (dan rata-rata sub-list tidak bisa langsung dirata-ratakan begitu saja), cara paling bersih adalah fungsi bantu rekursif yang mengembalikan pasangan `(total, count)`.',
  },
  {
    id: 'uas-2017-des-q8',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 8',
    points: 15,
    type: 'essay',
    topicId: 'dictionary',
    prompt: 'Perhatikan potongan kode fungsi `f(x)` di bawah ini (dengan `x` adalah sebuah dictionary). Jelaskan secara ringkas dan tepat apa yang dilakukan oleh fungsi tersebut!',
    code: `def f(x):
    y = set()
    for v, w in x.items():
        if w in y:
            return True
        else:
            y.add(w)
    return False`,
    modelSolution: `Fungsi f(x) memeriksa apakah dictionary x memiliki nilai (value) yang duplikat (minimal dua key berbeda yang memiliki value sama).
- Jika ditemukan value yang sudah pernah muncul sebelumnya di set y, fungsi langsung mengembalikan True.
- Jika seluruh pasangan key-value selesai diperiksa dan semua value bersifat unik, fungsi mengembalikan False.`,
    rubric: [
      'Menyebutkan bahwa `v, w` adalah pasangan `(key, value)` dari dictionary `x`.',
      'Menjelaskan peran `y = set()` sebagai penyimpan value yang sudah pernah ditemui.',
      'Menyimpulkan tujuan fungsi: mengembalikan `True` jika ada value duplikat di dictionary `x`, dan `False` jika semua value unik.',
    ],
    explain: 'Meski nama variabelnya `v, w`, dalam `x.items()` elemen pertama `v` adalah key dan `w` adalah value. Fungsi ini mendeteksi keberadaan duplikasi value pada dictionary.',
  },
  {
    id: 'uas-2017-des-q9',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 9',
    points: 20,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Telusuri program Fibonacci biasa (`fib`) dan Fibonacci dengan memoization (`ffib`) berikut, lalu tuliskan seluruh 9 baris keluarannya secara berurutan:',
    code: `def fib(n):
    global numcalls
    numcalls += 1
    if n <= 1:
        return n
    return fib(n-1) + fib(n-2)

def ffib(n, memo={}):
    global numcalls
    numcalls += 1
    if n <= 1:
        return n
    try:
        return memo[n]
    except KeyError:
        memo[n] = ffib(n-1, memo) + ffib(n-2, memo)
        print(memo)
        return memo[n]

numcalls = 0
print("fib(6):", fib(6))
print("called fib", numcalls, "times")
numcalls = 0
print("ffib(6):", ffib(6))
print("called ffib", numcalls, "times")`,
    blanks: [
      { id: 'l1', label: 'Baris 1', placeholder: 'fib(6): ...', answers: ['fib(6): 8'], displayAnswer: 'fib(6): 8' },
      { id: 'l2', label: 'Baris 2', placeholder: 'called fib ... times', answers: ['called fib 25 times'], displayAnswer: 'called fib 25 times' },
      { id: 'l3', label: 'Baris 3', placeholder: '{2: 1}', answers: ['{2: 1}'], displayAnswer: '{2: 1}' },
      { id: 'l4', label: 'Baris 4', placeholder: '{2: 1, ...}', answers: ['{2: 1, 3: 2}'], displayAnswer: '{2: 1, 3: 2}' },
      { id: 'l5', label: 'Baris 5', placeholder: '{2: 1, ...}', answers: ['{2: 1, 3: 2, 4: 3}'], displayAnswer: '{2: 1, 3: 2, 4: 3}' },
      { id: 'l6', label: 'Baris 6', placeholder: '{2: 1, ...}', answers: ['{2: 1, 3: 2, 4: 3, 5: 5}'], displayAnswer: '{2: 1, 3: 2, 4: 3, 5: 5}' },
      { id: 'l7', label: 'Baris 7', placeholder: '{2: 1, ...}', answers: ['{2: 1, 3: 2, 4: 3, 5: 5, 6: 8}'], displayAnswer: '{2: 1, 3: 2, 4: 3, 5: 5, 6: 8}' },
      { id: 'l8', label: 'Baris 8', placeholder: 'ffib(6): ...', answers: ['ffib(6): 8'], displayAnswer: 'ffib(6): 8' },
      { id: 'l9', label: 'Baris 9', placeholder: 'called ffib ... times', answers: ['called ffib 11 times'], displayAnswer: 'called ffib 11 times' },
    ],
    explain: 'Untuk `fib(6)`, total panggilan = `2*fib(7) - 1 = 2*13 - 1 = 25` kali. Pada `ffib(6)`, rekursi turun ke kiri dulu (`6→5→4→3→2→1,0`) sehingga `memo` terisi berturut-turut untuk key `2, 3, 4, 5, 6`, dengan total panggilan hanya `2*6 - 1 = 11` kali.',
  },

  // =========================================================================
  // PAPER 2: UAS SUSULAN MEI 2018 (7 soal)
  // =========================================================================
  {
    id: 'uas-2018-mei-q1',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 1',
    points: 10,
    type: 'fill',
    topicId: 'exception-handling',
    prompt: 'Apa keluaran dari potongan kode Python berikut?',
    code: `x = 20
y = 15
try:
    x = str("abc") * 3
    y += 2
    x += "z"
except ZeroDivisionError:
    y += 5
except NameError:
    y += 10
except:
    x += 1
else:
    x = 7
finally:
    x += y
    print(x)
    print(y)`,
    blanks: [
      { id: 'b1', label: 'Baris 1 — print(x)', placeholder: 'Nilai x', answers: ['24'], displayAnswer: '24' },
      { id: 'b2', label: 'Baris 2 — print(y)', placeholder: 'Nilai y', answers: ['17'], displayAnswer: '17' },
    ],
    explain: 'Semua baris di blok `try` valid (`x = "abcabcabcz"`, `y = 17`). Karena tidak ada exception, blok `else` dijalankan dan menimpa `x = 7`. Lalu `finally` menghitung `x += y` → `x = 7 + 17 = 24`, dan mencetak `24` lalu `17`.',
  },
  {
    id: 'uas-2018-mei-q2',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'files-non-binary',
    prompt: 'Misalkan berkas `belanjaan.txt` berisi satu baris teks:\n`saos;ayam,tomat;susu,beras,micin`\nApa isi berkas `keluaran.txt` setelah program berikut selesai dijalankan?',
    code: `in_file = open("belanjaan.txt", "r")
out_file = open("keluaran.txt", "w")
x = in_file.readline()
out_file.write('""'.join(x.split(",")[0:len(x):2]))
in_file.close()
out_file.close()`,
    blanks: [
      {
        id: 'b1',
        label: 'Isi berkas keluaran.txt',
        placeholder: 'Hasil string yang ditulis',
        answers: ['saos;ayam""beras'],
        displayAnswer: 'saos;ayam""beras',
      },
    ],
    explain: '`x.split(",")` menghasilkan `["saos;ayam", "tomat;susu", "beras", "micin"]`. Slicing `[0:len(x):2]` mengambil elemen indeks `0` dan `2`, yaitu `["saos;ayam", "beras"]`. Digabung dengan pemisah `""` menghasilkan `saos;ayam""beras`.',
  },
  {
    id: 'uas-2018-mei-q3',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 3',
    points: 10,
    type: 'fill',
    topicId: 'if-else',
    prompt: 'Apa keluaran dari potongan kode percabangan berikut?',
    code: `x = 5
y = 7
z = 10
if x + y > z and z - y > x:
    print(1)
elif z - x == y - 2 or x * 2 < z:
    print(2)
elif y > x:
    print(3)
else:
    print(4)`,
    blanks: [
      { id: 'b1', label: 'Output', placeholder: 'Angka output', answers: ['2'], displayAnswer: '2' },
    ],
    explain: 'Kondisi 1: `12 > 10` (True) and `3 > 5` (False) → False. Kondisi 2: `10 - 5 == 7 - 2` → `5 == 5` (True) or ... → True! Maka dicetak `2` dan `elif` di bawahnya dilewati.',
  },
  {
    id: 'uas-2018-mei-q4',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 4',
    points: 10,
    type: 'fill',
    topicId: 'set',
    prompt: 'Apa keluaran dari potongan kode set comprehension dan dictionary berikut?',
    code: `x = {int(y) for y in "551225"}
y = {}
for z in x:
    y[z] = z ** 2
for w in y.keys():
    print(w * y[w])`,
    blanks: [
      { id: 'b1', label: 'Baris 1', placeholder: 'pangkat 3 elemen ke-1', answers: ['1'], displayAnswer: '1' },
      { id: 'b2', label: 'Baris 2', placeholder: 'pangkat 3 elemen ke-2', answers: ['8'], displayAnswer: '8' },
      { id: 'b3', label: 'Baris 3', placeholder: 'pangkat 3 elemen ke-3', answers: ['125'], displayAnswer: '125' },
    ],
    explain: 'Set `x` berisi bilangan unik `{1, 2, 5}`. Lalu `y = {1: 1, 2: 4, 5: 25}`. Pada loop terakhir dicetak `w * y[w] = w^3`, yaitu `1`, `8`, dan `125` (pada CPython, integer kecil pada set diiterasi berurutan `1, 2, 5`).',
  },
  {
    id: 'uas-2018-mei-q5',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 5',
    points: 10,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt: 'Apa keluaran dari potongan kode OOP berikut?',
    code: `class Robot:
    def __init__(self, isevil):
        self.isevil = isevil
    def shoot(self):
        if self.isevil:
            print("Destroy!")
        else:
            print("Stun!")

class GoodRobot(Robot):
    def __init__(self):
        super().__init__(True)

x = Robot(True)
x.shoot()
y = GoodRobot()
y.shoot()`,
    blanks: [
      { id: 'b1', label: 'Baris 1 — x.shoot()', placeholder: 'Output 1', answers: ['Destroy!'], displayAnswer: 'Destroy!' },
      { id: 'b2', label: 'Baris 2 — y.shoot()', placeholder: 'Output 2', answers: ['Destroy!'], displayAnswer: 'Destroy!' },
    ],
    explain: 'Jebakan pada `GoodRobot.__init__`: meskipun namanya `GoodRobot`, ia memanggil `super().__init__(True)` sehingga `self.isevil` bernilai `True`. Keduanya mencetak `Destroy!`.',
  },
  {
    id: 'uas-2018-mei-q6',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 6',
    points: 10,
    type: 'essay',
    topicId: 'gui-widgets',
    diagramId: 'uas-2018-q6-okno',
    prompt: 'Lengkapilah `class GUI` berikut menggunakan Tkinter agar menampilkan jendela dengan dua tombol horizontal berdampingan bertuliskan `OK` dan `No` seperti pada ilustrasi:',
    code: `from tkinter import *

class GUI:
    def __init__(self, master):
        # Lengkapi kode di sini
        ...

root = Tk()
gui = GUI(root)
root.mainloop()`,
    modelSolution: `class GUI:
    def __init__(self, master):
        self.master = master
        self.btn_ok = Button(master, text="OK")
        self.btn_no = Button(master, text="No")
        self.btn_ok.pack(side=LEFT, expand=True, fill=BOTH)
        self.btn_no.pack(side=LEFT, expand=True, fill=BOTH)
        # Alternatif menggunakan grid:
        # self.btn_ok.grid(row=0, column=0, sticky=NSEW)
        # self.btn_no.grid(row=0, column=1, sticky=NSEW)`,
    rubric: [
      'Membuat dua objek `Button` dengan `text="OK"` dan `text="No"` pada `master`.',
      'Mengatur tata letak horizontal berdampingan menggunakan `pack(side=LEFT)` atau `grid(row=0, column=0)` & `grid(row=0, column=1)`.',
      'Opsional: menambahkan `expand=True, fill=BOTH` agar tombol mengisi penuh lebar jendela.',
    ],
    explain: 'Secara default `.pack()` menumpuk widget ke bawah (`side=TOP`). Untuk meletakkan `OK` dan `No` berdampingan secara horizontal, gunakan `side=LEFT` atau `grid(row=0, column=0/1)`.',
  },
  {
    id: 'uas-2018-mei-q7',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 7',
    points: 20,
    type: 'essay',
    topicId: 'rekursif',
    prompt: 'Buatlah sebuah fungsi rekursif `sum_even(lst)` yang menerima sebuah list tidak bersarang (non-nested list) berisi bilangan bulat (boleh kosong) dan mengembalikan jumlah semua bilangan genap di dalam list tersebut.\n\nKetentuan: Dilarang menggunakan loop (`for`/`while`) maupun fungsi built-in `sum`, `count`, `min`, `max`.',
    modelSolution: `def sum_even(lst):
    if len(lst) == 0:
        return 0
    if lst[0] % 2 == 0:
        return lst[0] + sum_even(lst[1:])
    return sum_even(lst[1:])`,
    rubric: [
      'Base case: `if not lst:` atau `if len(lst) == 0:` mengembalikan `0`.',
      'Memeriksa elemen pertama genap dengan `lst[0] % 2 == 0`.',
      'Recursive step memperkecil masalah dengan slicing `lst[1:]` tanpa loop/sum.',
    ],
    explain: 'Setiap pemanggilan memeriksa `lst[0]`: jika genap, tambahkan ke hasil rekursi sisa list `sum_even(lst[1:])`; jika ganjil, langsung kembalikan `sum_even(lst[1:])`.',
  },

  // =========================================================================
  // PAPER 3: UAS GANJIL 2020/2021 (19 soal)
  // =========================================================================
  {
    id: 'uas-2020-2021-q1',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 1',
    points: 3,
    type: 'multi',
    topicId: 'oop-class-subclass',
    prompt: 'Perhatikan potongan program berikut. Pilih SEMUA pernyataan yang BENAR!',
    code: `class Binatang:
    pass

class Burung(Binatang):
    pass

class Elang(Burung):
    pass

elang1 = Elang()
burung1 = Burung()`,
    options: [
      'a. type(elang1) dapat digunakan untuk mengetahui bahwa elang1 adalah instance dari class Elang.',
      'b. elang1.__class__() akan mengembalikan class Elang itu sendiri.',
      'c. elang1.__bases__ mengembalikan tuple berisi superclass dari Elang.',
      'd. Binatang tidak memiliki superclass sama sekali di Python 3.',
      'e. issubclass(Burung, Elang) bernilai True.',
    ],
    answers: [0],
    explain: 'Hanya pernyataan (a) yang benar. (b) salah karena `elang1.__class__()` memanggil konstruktor dan membuat instance baru dari `Elang` (bukan mengembalikan objek class); (c) salah karena `__bases__` adalah atribut class (`Elang.__bases__`), bukan instance; (d) salah karena semua class mewarisi `object`; (e) salah karena `Elang` adalah subclass dari `Burung`, bukan sebaliknya.',
  },
  {
    id: 'uas-2020-2021-q2',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 2',
    points: 3,
    type: 'single',
    topicId: 'oop-attributes',
    prompt: 'Apa keluaran dari potongan kode Python berikut?',
    code: `class KelasSaya:
    a = 0

a1 = KelasSaya()
a2 = KelasSaya()
a3 = KelasSaya()

a1.a = 10
KelasSaya.a = 100
a1.a = a1.a + a2.a

print(a1.a)
print(a2.a)
print(a3.a)`,
    options: [
      'a. 110 / 100 / 100',
      'b. 10 / 100 / 100',
      'c. 110 / 0 / 0',
      'd. 200 / 100 / 100',
      'e. Error',
    ],
    answer: 0,
    explain: '`a1.a = 10` membuat instance attribute `a` khusus pada `a1`. Saat `KelasSaya.a = 100`, `a2.a` dan `a3.a` (yang belum punya instance attribute `a`) merujuk ke class attribute `100`. Maka `a1.a = 10 + 100 = 110`, sementara `a2.a = 100` dan `a3.a = 100`.',
  },
  {
    id: 'uas-2020-2021-q3',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 3',
    points: 3,
    type: 'single',
    topicId: 'oop-encapsulation',
    prompt: 'Apa keluaran yang dihasilkan oleh potongan kode berikut?',
    code: `class Mystic:
    def __init__(self, a, b):
        self._a = a
        self.__b = b
    def process(self):
        return self.__b - self._a
    def geta(self):
        return self._a
    def getb(self):
        return self.__b

m1 = Mystic(3, 4)
print(m1.process())
print(m1.geta())
print(m1.getb())
print(m1._a)
print(m1.__b)`,
    options: [
      'a. 1 / 3 / 4 / 3 / 4',
      'b. 1 / 3 / 4 / 3 / Error',
      'c. 1 / 3 / 4 / Error / Error',
      'd. -1 / 3 / 4 / 3 / Error',
      'e. 1 / Error / Error / 3 / 4',
      'f. Error sejak baris pertama',
    ],
    answer: 1,
    explain: '`m1.process()` → `4 - 3 = 1`; `m1.geta()` → `3`; `m1.getb()` → `4`; `m1._a` tetap bisa diakses langsung → `3`; tetapi `m1.__b` mengalami name mangling (`_Mystic__b`) sehingga menimbulkan `AttributeError`.',
  },
  {
    id: 'uas-2020-2021-q4',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 4',
    points: 8,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt: 'Lengkapi 6 bagian rumpang (`#1` s.d. `#6`) pada `class Line` berikut agar menghitung panjang garis, penjumlahan 2 garis (`+`), dan kesamaan panjang (`==`):',
    code: `class Line:
    def __init__(self, x1, y1, x2, y2):
        self.x1 = x1
        self.y1 = y1
        self.x2 = x2
        self.y2 = y2

    def get_length(self):
        return ((self.x2 #1 ) ** 2 + (self.y2 #2 ) ** 2) ** 0.5

    def #3 (self, line2):
        # Menghasilkan garis baru dari titik awal self ke titik akhir line2
        return #4

    def #5 (self, line2):
        # True jika panjang kedua garis sama
        return #6`,
    blanks: [
      { id: 'b1', label: '#1', placeholder: '- self.x1', answers: ['- self.x1', '-self.x1'], displayAnswer: '- self.x1' },
      { id: 'b2', label: '#2', placeholder: '- self.y1', answers: ['- self.y1', '-self.y1'], displayAnswer: '- self.y1' },
      { id: 'b3', label: '#3 (operator +)', placeholder: '__add__', answers: ['__add__'], displayAnswer: '__add__' },
      {
        id: 'b4',
        label: '#4 (return Line baru)',
        placeholder: 'Line(self.x1, ...)',
        answers: ['Line(self.x1, self.y1, line2.x2, line2.y2)'],
        displayAnswer: 'Line(self.x1, self.y1, line2.x2, line2.y2)',
      },
      { id: 'b5', label: '#5 (operator ==)', placeholder: '__eq__', answers: ['__eq__'], displayAnswer: '__eq__' },
      {
        id: 'b6',
        label: '#6 (perbandingan panjang)',
        placeholder: 'self.get_length() == ...',
        answers: ['self.get_length() == line2.get_length()', 'line2.get_length() == self.get_length()'],
        displayAnswer: 'self.get_length() == line2.get_length()',
      },
    ],
    explain: 'Rumus jarak Euclidean: `((x2 - x1)**2 + (y2 - y1)**2)**0.5`. Operator `+` di-overload dengan `__add__` dan `==` dengan `__eq__`.',
  },
  {
    id: 'uas-2020-2021-q5',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 5',
    points: 8,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt: 'Lengkapi `class SpecialList` berikut agar mendukung operator `//` (floor division) dan `%` (modulo) terhadap bilangan `n`, hanya memproses elemen `int` yang ada di `self.special`:',
    code: `class SpecialList:
    def __init__(self, special):
        self.special = special

    def #1 (self, n):
        result = []
        if #3 (n, int):
            for i in self.special:
                if #5 :
                    result.append( #2 )
            return #6
        return #4

    def #7 (self, n):
        result = []
        if #9 (n, int):
            for i in self.special:
                if #11 :
                    result.append( #8 )
            return #12
        return #10`,
    blanks: [
      { id: 'b1', label: '#1 (dunder //)', placeholder: '__floordiv__', answers: ['__floordiv__'], displayAnswer: '__floordiv__' },
      { id: 'b2', label: '#2 (operasi //)', placeholder: 'i // n', answers: ['i // n', 'i//n'], displayAnswer: 'i // n' },
      { id: 'b3', label: '#3 (cek tipe)', placeholder: 'isinstance', answers: ['isinstance'], displayAnswer: 'isinstance' },
      { id: 'b4', label: '#4 (jika bukan int)', placeholder: 'None', answers: ['None'], displayAnswer: 'None' },
      { id: 'b5', label: '#5 (kondisi elemen)', placeholder: 'i in self.special', answers: ['i in self.special', 'isinstance(i, int)'], displayAnswer: 'i in self.special' },
      { id: 'b6', label: '#6 (return objek)', placeholder: 'SpecialList(result)', answers: ['SpecialList(result)'], displayAnswer: 'SpecialList(result)' },
      { id: 'b7', label: '#7 (dunder %)', placeholder: '__mod__', answers: ['__mod__'], displayAnswer: '__mod__' },
      { id: 'b8', label: '#8 (operasi %)', placeholder: 'i % n', answers: ['i % n', 'i%n'], displayAnswer: 'i % n' },
      { id: 'b9', label: '#9 (cek tipe)', placeholder: 'isinstance', answers: ['isinstance'], displayAnswer: 'isinstance' },
      { id: 'b10', label: '#10 (jika bukan int)', placeholder: 'None', answers: ['None'], displayAnswer: 'None' },
      { id: 'b11', label: '#11 (kondisi elemen)', placeholder: 'i in self.special', answers: ['i in self.special', 'isinstance(i, int)'], displayAnswer: 'i in self.special' },
      { id: 'b12', label: '#12 (return objek)', placeholder: 'SpecialList(result)', answers: ['SpecialList(result)'], displayAnswer: 'SpecialList(result)' },
    ],
    explain: 'Operator `//` dipetakan ke `__floordiv__` dan `%` ke `__mod__`. Keduanya memeriksa tipe `n` menggunakan `isinstance(n, int)`, memproses tiap elemen, dan mengembalikan instance baru `SpecialList(result)` atau `None`.',
  },
  {
    id: 'uas-2020-2021-q6',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 6',
    points: 3,
    type: 'multi',
    topicId: 'dictionary',
    prompt: 'Manakah potongan kode di bawah ini yang akan mengalami ERROR saat dijalankan?',
    options: [
      'A. var = [1, 2, 3, 4, 1]',
      'B. var = {1, 2, 3, 4, 1}',
      'C. var = 1, 2, 3, 4, 1',
      'D. var = {{1}: 1, {2}: 2, {3}: 3}',
      'E. var = {1: {1}, 2: {2}, 3: {3}}',
    ],
    answers: [3],
    explain: 'Hanya **D** yang error (`TypeError: unhashable type: \'set\'`), karena `set` bersifat mutable sehingga tidak boleh menjadi key dictionary. Pada E, `set` menjadi value (bukan key) sehingga valid.',
  },
  {
    id: 'uas-2020-2021-q7',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 7',
    points: 10,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Lengkapi fungsi pencarian biner rekursif `abracadabra(lst, n)` (menerima list terurut `lst` dan target `n`) dengan menuliskan kode Romawi (`I`–`XII`) atau ekspresinya dari tabel Pilihan Jawaban:',
    code: `def abracadabra(lst, n):
    if __1__:
        return False
    if len(lst) == 1:
        __2__
    index_of_some_el = __3__
    if n < lst[index_of_some_el]:
        __4__
    else:
        __5__`,
    referenceTable: [
      { label: 'I', value: 'return abracadabra(lst[index_of_some_el:], n)' },
      { label: 'II', value: 'return abracadabra(lst[:index_of_some_el], n)' },
      { label: 'III', value: 'len(lst) // 2' },
      { label: 'IV', value: 'len(lst) / 2' },
      { label: 'V', value: 'return lst[0] == n' },
      { label: 'VI', value: 'return True' },
      { label: 'VII', value: 'return False' },
      { label: 'VIII', value: 'len(lst) == 2' },
      { label: 'IX', value: 'index_of_some_el - 1' },
      { label: 'X', value: 'return abracadabra(lst[1:], n)' },
      { label: 'XI', value: 'len(lst) > 0' },
      { label: 'XII', value: 'not(len(lst))' },
    ],
    blanks: [
      { id: 'b1', label: '__1__', placeholder: 'XII', answers: ['XII', 'not(len(lst))', 'not len(lst)', 'len(lst) == 0'], caseInsensitive: true, displayAnswer: 'XII (not(len(lst)))' },
      { id: 'b2', label: '__2__', placeholder: 'V', answers: ['V', 'return lst[0] == n'], caseInsensitive: true, displayAnswer: 'V (return lst[0] == n)' },
      { id: 'b3', label: '__3__', placeholder: 'III', answers: ['III', 'len(lst) // 2', 'len(lst)//2'], caseInsensitive: true, displayAnswer: 'III (len(lst) // 2)' },
      { id: 'b4', label: '__4__', placeholder: 'II', answers: ['II', 'return abracadabra(lst[:index_of_some_el], n)'], caseInsensitive: true, displayAnswer: 'II (return abracadabra(lst[:index_of_some_el], n))' },
      { id: 'b5', label: '__5__', placeholder: 'I', answers: ['I', 'return abracadabra(lst[index_of_some_el:], n)'], caseInsensitive: true, displayAnswer: 'I (return abracadabra(lst[index_of_some_el:], n))' },
    ],
    explain: 'Base case 1: list kosong (`XII: not(len(lst))`) → `False`. Base case 2: 1 elemen → cek `lst[0] == n` (`V`). Indeks tengah = `len(lst) // 2` (`III`). Jika `n < tengah`, cari separuh kiri (`II`), selain itu cari separuh kanan termasuk elemen tengah (`I`).',
  },
  {
    id: 'uas-2020-2021-q8',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 8',
    points: 6,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Lengkapi fungsi rekursif `alien_lang(some_str)` yang mengubah setiap huruf `c` menjadi `cgc` secara divide-and-conquer (contoh `"ab"` → `"agabgb"`). Isilah dengan kode Romawi atau ekspresinya:',
    code: `def alien_lang(some_str):
    if len(some_str) == 0:
        return ""
    if __1__:
        return __2__
    return __3__`,
    referenceTable: [
      { label: 'I', value: 'len(some_str) == 0' },
      { label: 'II', value: 'some_str + "g"' },
      { label: 'III', value: 'len(some_str) < 2' },
      { label: 'IV', value: 'len(some_str) == 1' },
      { label: 'V', value: "f'{some_str}g{some_str}'" },
      { label: 'VI', value: "f'{some_str}{some_str}'" },
      { label: 'XI', value: 'alien_lang(some_str[:len(some_str)//2]) + alien_lang(some_str[len(some_str)//2:])' },
      { label: 'XII', value: 'alien_lang(some_str[1:]) + some_str[0]' },
    ],
    blanks: [
      { id: 'b1', label: '__1__', placeholder: 'IV', answers: ['IV', 'len(some_str) == 1'], caseInsensitive: true, displayAnswer: 'IV (len(some_str) == 1)' },
      { id: 'b2', label: '__2__', placeholder: 'V', answers: ['V', "f'{some_str}g{some_str}'", 'f"{some_str}g{some_str}"'], caseInsensitive: true, displayAnswer: "V (f'{some_str}g{some_str}')" },
      {
        id: 'b3',
        label: '__3__',
        placeholder: 'XI',
        answers: ['XI', 'alien_lang(some_str[:len(some_str)//2]) + alien_lang(some_str[len(some_str)//2:])'],
        caseInsensitive: true,
        displayAnswer: 'XI (alien_lang(some_str[:len(some_str)//2]) + alien_lang(some_str[len(some_str)//2:]))',
      },
    ],
    explain: 'Base case panjang 1 (`IV`) mengembalikan `f\'{some_str}g{some_str}\'` (`V`). Untuk string lebih panjang, pecah dua di tengah dan gabungkan hasil rekursifnya (`XI`).',
  },
  {
    id: 'uas-2020-2021-q9',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 9',
    points: 3,
    type: 'single',
    topicId: 'set',
    prompt: 'Diberikan fungsi `mutation(something)` berikut. Pemanggilan dengan argumen manakah yang akan menimbulkan ERROR?',
    code: `def mutation(something):
    something = something[1]`,
    options: [
      'A. mutation((1, 2, 3, 4))',
      'B. mutation({1, 2, 3})',
      'C. mutation({1: 1, 2: 2, 3: 3})',
      'D. mutation([1, 2, 3, 4])',
    ],
    answer: 1,
    explain: '`set` tidak memiliki urutan indeks, sehingga `something[1]` pada `{1, 2, 3}` melempar `TypeError: \'set\' object is not subscriptable`. Pada C, `something[1]` mengakses key `1` pada dictionary (valid).',
  },
  {
    id: 'uas-2020-2021-q10',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 10',
    points: 3,
    type: 'multi',
    topicId: 'rekursif',
    prompt: 'Perhatikan potongan program rekursif berikut. Pilih SEMUA pernyataan yang BENAR!',
    code: `def simsalabim(a, b):
    print('Dijalankan')
    if not(a) or not(b):
        return a + b
    else:
        return simsalabim(b % a, a)

print(simsalabim(24, 16))`,
    options: [
      'A. Rekursi berhenti apabila salah satu parameter a atau b bernilai 0.',
      "B. String 'Dijalankan' dicetak sebanyak 4 kali.",
      "C. String 'Dijalankan' dicetak sebanyak 3 kali.",
      'D. Program akan mencetak angka 4 di baris terakhir.',
      'E. Program akan mencetak angka 8 di baris terakhir.',
    ],
    answers: [0, 1, 4],
    explain: "Trace `simsalabim(24, 16)`: (1) `a=24, b=16` → `simsalabim(16, 24)`; (2) `a=16, b=24` → `simsalabim(8, 16)`; (3) `a=8, b=16` → `simsalabim(0, 8)`; (4) `a=0, b=8` → base case (`not(0)` True), return `0 + 8 = 8`. Total `'Dijalankan'` tercetak **4 kali** dan hasil akhir **8** (FPB/GCD).",
  },
  {
    id: 'uas-2020-2021-q11',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 11',
    points: 3,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Lengkapi fungsi rekursif `f(n, lst)` dan `f_rec(n, x)` berikut yang memeriksa apakah angka `n` ada di dalam nested list `lst`:',
    code: `def f(n, lst):
    if len(lst) == 0:
        return __(1)__
    return f_rec(n, lst[0]) or f(n, lst[1:])

def f_rec(n, x):
    if isinstance(x, list):
        if len(x) == 0:
            return __(2)__
        return f_rec(n, x[0]) or f_rec(n, x[1:])
    return __(3)__`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'Boolean', answers: ['False'], displayAnswer: 'False' },
      { id: 'b2', label: '(2)', placeholder: 'Boolean', answers: ['False'], displayAnswer: 'False' },
      { id: 'b3', label: '(3)', placeholder: 'Perbandingan n dan x', answers: ['n == x', 'x == n'], displayAnswer: 'n == x' },
    ],
    explain: 'List kosong tidak mungkin mengandung `n` sehingga mengembalikan `False` pada (1) dan (2). Saat `x` bukan list (elemen skalar), periksa apakah `n == x`.',
  },
  {
    id: 'uas-2020-2021-q12',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 12',
    points: 7,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Lengkapi fungsi rekursif satu baris `jumlah_sama(n, lst)` yang mengembalikan `True` apabila jumlah seluruh elemen `lst` sama dengan `n` (dan `False` jika tidak):',
    code: `def jumlah_sama(n, lst):
    return n == 0 if not __(1)__ else jumlah_sama(__(2)__, __(3)__)`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'lst', answers: ['lst', 'len(lst)'], displayAnswer: 'lst' },
      { id: 'b2', label: '(2)', placeholder: 'sisa n', answers: ['n - lst[0]', 'n-lst[0]'], displayAnswer: 'n - lst[0]' },
      { id: 'b3', label: '(3)', placeholder: 'sisa list', answers: ['lst[1:]'], displayAnswer: 'lst[1:]' },
    ],
    explain: 'Setiap langkah mengurangi `n` dengan `lst[0]` dan meneruskan `lst[1:]`. Ketika `lst` kosong (`not lst`), jumlah sama dengan `n` awal jika dan hanya jika sisa `n == 0`.',
  },
  {
    id: 'uas-2020-2021-q13',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 13',
    points: 7,
    type: 'fill',
    topicId: 'gui-widgets',
    diagramId: 'uas-2020-q13-randgui',
    prompt: 'Lengkapi program Tkinter `RandGUI` berikut yang menampilkan label angka awal `"0"` dan tombol `"Acak!"` untuk membangkitkan bilangan bulat acak 1 s.d. 100 dengan latar acak:',
    code: `import tkinter as tk
import random as acak

class RandGUI:
    def __init__(self, master):
        self.master = master
        self.lbl = tk.Label(master, __(1)__, font=("Arial", 24))
        self.lbl.pack()
        self.btn = tk.Button(master, text="Acak!", __(2)__)
        self.btn.pack()

    def gen_rand(self):
        colors = ["red", "green", "blue", "yellow"]
        self.lbl[__(3)__] = acak.choice(colors)
        self.lbl["text"] = __(4)__`,
    blanks: [
      { id: 'b1', label: '(1) teks awal label', placeholder: 'text="0"', answers: ['text="0"', "text='0'", 'text=0'], displayAnswer: 'text="0"' },
      { id: 'b2', label: '(2) handler tombol', placeholder: 'command=self.gen_rand', answers: ['command=self.gen_rand'], displayAnswer: 'command=self.gen_rand' },
      { id: 'b3', label: '(3) atribut warna latar', placeholder: '"bg"', answers: ['"bg"', "'bg'", 'bg', '"background"', "'background'"], displayAnswer: '"bg"' },
      { id: 'b4', label: '(4) angka acak 1..100', placeholder: 'acak.randint(1, 100)', answers: ['acak.randint(1, 100)', 'str(acak.randint(1, 100))'], displayAnswer: 'acak.randint(1, 100)' },
    ],
    explain: 'Modul `random` diimpor dengan alias `acak`, sehingga angka acak 1..100 inklusif menggunakan `acak.randint(1, 100)`. Callback tombol menggunakan `command=self.gen_rand` (tanpa tanda kurung `()`).',
  },
  {
    id: 'uas-2020-2021-q14',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 14',
    points: 8,
    type: 'fill',
    topicId: 'gui-widgets',
    diagramId: 'uas-2020-q14-calcgui',
    prompt: 'Lengkapi aplikasi kalkulator sederhana `CalcGUI` dengan layout `grid` (dua Entry bilangan bulat, tombol `+`, `-`, `*`, `//`, dan label hasil yang merentang 4 baris di sebelah kanan):',
    code: `from tkinter import *

class CalcGUI:
    def __init__(self, master):
        self.e1_var = __(1)__
        self.e2_var = IntVar()
        Entry(master, textvariable=self.e1_var).grid(row=0, column=0)
        Entry(master, textvariable=self.e2_var).grid(row=0, column=1)
        self.lbl_res = Label(master, text="0")
        self.lbl_res.grid(row=1, column=1, __(2)__)
        Button(master, text="+", command=self.add).grid(row=1, column=0)
        Button(master, text="-", command=self.sub).grid(__(4)__, column=0)
        Button(master, text="*", __(3)__).grid(row=3, column=0)
        Button(master, text="//", command=self.div).grid(__(5)__, column=0)

    def div(self):
        self.lbl_res["text"] = __(6)__`,
    blanks: [
      { id: 'b1', label: '(1)', placeholder: 'IntVar()', answers: ['IntVar()'], displayAnswer: 'IntVar()' },
      { id: 'b2', label: '(2)', placeholder: 'rowspan=4', answers: ['rowspan=4'], displayAnswer: 'rowspan=4' },
      { id: 'b3', label: '(3)', placeholder: 'command=self.mult', answers: ['command=self.mult', 'command=self.mul'], displayAnswer: 'command=self.mult' },
      { id: 'b4', label: '(4)', placeholder: 'row=2', answers: ['row=2'], displayAnswer: 'row=2' },
      { id: 'b5', label: '(5)', placeholder: 'row=4', answers: ['row=4'], displayAnswer: 'row=4' },
      {
        id: 'b6',
        label: '(6)',
        placeholder: 'self.e1_var.get() // self.e2_var.get()',
        answers: ['self.e1_var.get() // self.e2_var.get()', 'self.e1_var.get()//self.e2_var.get()'],
        displayAnswer: 'self.e1_var.get() // self.e2_var.get()',
      },
    ],
    explain: 'Keempat tombol menempati baris `1, 2, 3, 4` di `column=0`, sedangkan `lbl_res` di `column=1` merentang 4 baris (`rowspan=4`). Operasi `//` mengambil nilai dari `self.e1_var.get() // self.e2_var.get()`.',
  },
  {
    id: 'uas-2020-2021-q15',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 15',
    points: 5,
    type: 'fill',
    topicId: 'set',
    prompt: 'Telusuri program operasi set berikut dan tentukan keluaran pada `#jawaban __1__`, `#jawaban __2__`, dan `#jawaban __3__` (boleh tuliskan huruf pilihan A–F atau nilai outputnya):',
    code: `def func(satu, dua):
    dua.symmetric_difference_update(satu)
    satu = {1}
    return satu.issubset(dua)

a = {1, 2, 3, 4}
b = {2, 3, 4, 12}
c = func(a, b)
print(a)  # jawaban __1__
print(b)  # jawaban __2__
print(c)  # jawaban __3__`,
    referenceTable: [
      { label: 'A', value: '{1, 2, 3, 4}' },
      { label: 'B', value: '{1}' },
      { label: 'C', value: '{1, 12}' },
      { label: 'D', value: '{2, 3, 4, 12}' },
      { label: 'E', value: 'True' },
      { label: 'F', value: 'False' },
    ],
    blanks: [
      { id: 'b1', label: 'jawaban __1__ — print(a)', placeholder: 'A atau {1, 2, 3, 4}', answers: ['A', '{1, 2, 3, 4}'], isSet: false, caseInsensitive: true, displayAnswer: 'A ({1, 2, 3, 4})' },
      { id: 'b2', label: 'jawaban __2__ — print(b)', placeholder: 'C atau {1, 12}', answers: ['C', '{1, 12}', '{12, 1}'], caseInsensitive: true, displayAnswer: 'C ({1, 12})' },
      { id: 'b3', label: 'jawaban __3__ — print(c)', placeholder: 'E atau True', answers: ['E', 'True'], caseInsensitive: true, displayAnswer: 'E (True)' },
    ],
    explain: '`dua.symmetric_difference_update(satu)` memutasi `b` secara in-place menjadi `{1, 12}`. Baris `satu = {1}` hanya rebinding lokal sehingga `a` tetap `{1, 2, 3, 4}`. Karena `{1}` adalah subset dari `{1, 12}`, `c` bernilai `True`.',
  },
  {
    id: 'uas-2020-2021-q16',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 16',
    points: 5,
    type: 'fill',
    topicId: 'dictionary',
    prompt: 'Perhatikan fungsi `puzzle(teks)` berikut. (I) Apa keluaran yang dicetak? (II) Jelaskan singkat cara kerjanya pada bagian pembahasan.',
    code: `def puzzle(teks):
    d = {}
    for w in teks.split():
        d[w] = d.get(w, 0) + 1
    best = ""
    best_count = -1
    for k in sorted(d.keys()):
        if d[k] > best_count:
            best_count = d[k]
            best = k
    return best

print(puzzle("apple orange banana banana orange pineapple apricot"))`,
    blanks: [
      { id: 'b1', label: 'Output print(puzzle(...))', placeholder: 'Nama buah', answers: ['banana', '"banana"', "'banana'"], displayAnswer: 'banana' },
    ],
    explain: 'Frekuensi kata: `banana: 2`, `orange: 2`, sisanya `1`. Karena iterasi dilakukan atas `sorted(d.keys())` secara alfabetis dan syaratnya `>` (strictly greater), `"banana"` (muncul sebelum `"orange"` secara alfabet) terpilih dan tidak digantikan oleh `"orange"`.',
  },
  {
    id: 'uas-2020-2021-q17',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 17',
    points: 5,
    type: 'multi',
    topicId: 'oop-class-subclass',
    prompt: 'Perhatikan kode pewarisan berikut. Ketika `d = Empat()` dieksekusi, konstruktor (`__init__`) milik class mana saja yang DIPANGGIL?',
    code: `class Satu:
    def __init__(self):
        print("Satu")

class Dua(Satu):
    def __init__(self):
        super().__init__()
        print("Dua")

class Tiga(Dua):
    def __init__(self):
        Satu()
        print("Tiga")

class Empat(Tiga):
    def __init__(self):
        super().__init__()
        print("Empat")

d = Empat()`,
    options: [
      'a. Empat.__init__',
      'b. Tiga.__init__',
      'c. Dua.__init__',
      'd. Satu.__init__',
    ],
    answers: [0, 1, 3],
    explain: '`Empat()` memanggil `super().__init__()` yaitu `Tiga.__init__`. Di dalam `Tiga.__init__`, alih-alih memanggil `super().__init__()` (`Dua`), kode memanggil `Satu()` secara langsung. Jadi `Dua.__init__` TIDAK pernah terpanggil!',
  },
  {
    id: 'uas-2020-2021-q18',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 18',
    points: 7,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt: 'Lengkapi `class Point` dan fungsi `distance(p1, p2)` berikut agar operator pengurangan `-` antar dua titik bekerja dan jarak dapat dihitung:',
    code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def [1] (self, other):
        return Point([2], [3])

def distance(p1, p2):
    varr = p1 [4] p2
    return (([5]) ** 2 + ([6]) ** 2) ** 0.5`,
    blanks: [
      { id: 'b1', label: '[1]', placeholder: '__sub__', answers: ['__sub__'], displayAnswer: '__sub__' },
      { id: 'b2', label: '[2]', placeholder: 'self.x - other.x', answers: ['self.x - other.x'], displayAnswer: 'self.x - other.x' },
      { id: 'b3', label: '[3]', placeholder: 'self.y - other.y', answers: ['self.y - other.y'], displayAnswer: 'self.y - other.y' },
      { id: 'b4', label: '[4]', placeholder: '-', answers: ['-'], displayAnswer: '-' },
      { id: 'b5', label: '[5]', placeholder: 'varr.x', answers: ['varr.x'], displayAnswer: 'varr.x' },
      { id: 'b6', label: '[6]', placeholder: 'varr.y', answers: ['varr.y'], displayAnswer: 'varr.y' },
    ],
    explain: 'Operator `-` dipetakan ke `__sub__`, yang mengembalikan `Point(self.x - other.x, self.y - other.y)`. Di `distance`, `varr = p1 - p2` menyimpan selisih `(dx, dy)` pada `varr.x` dan `varr.y`.',
  },
  {
    id: 'uas-2020-2021-q19',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 19',
    points: 3,
    type: 'multi',
    topicId: 'list',
    prompt: 'Apa keluaran dari potongan program berikut? (Pilih jawaban yang benar)',
    code: `a = [1, 2]
def halo(b):
    b = [3, 4]

halo(a)
print(a)`,
    options: [
      'a. [1, 2]',
      'b. [3, 4]',
    ],
    answers: [0],
    explain: 'Di dalam `halo(b)`, perintah `b = [3, 4]` melakukan rebinding parameter lokal `b` ke objek list baru, bukan memutasi objek list yang dirujuk `a`. Oleh karena itu `a` tetap `[1, 2]`.',
  },
];
