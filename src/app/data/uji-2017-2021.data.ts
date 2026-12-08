import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2017_2021: UjiQuestion[] = [
  // =========================================================================
  // UAS DDP1 — Desember 2017 (uas-2017-des) — 9 Soal, 100 Poin
  // =========================================================================
  {
    id: 'uas-2017-des-q1',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 1',
    points: 5,
    type: 'fill',
    topicId: 'exception-handling',
    prompt: 'Apa yang dicetak program ini di layar?',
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
      { id: 'b1', label: 'Baris 1 (print(x))', answers: ['57'], displayAnswer: '57' },
      { id: 'b2', label: 'Baris 2 (print(y))', answers: ['67'], displayAnswer: '67' },
    ],
    explain:
      'int("7") berhasil (tanpa exception), sehingga x menjadi 27. Blok else berjalan -> x += 30 -> x = 57. Blok finally selalu berjalan -> y = 10 + 57 = 67, mencetak 57. Setelah try, print(y) mencetak 67.',
  },
  {
    id: 'uas-2017-des-q2',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'files-non-binary',
    prompt:
      'File "fasilkom.txt" berisi teks sebagai berikut:\n`fakultas ilmu komputer ui`\nApa yang dicetak program berikut?',
    code: `with open("fasilkom.txt", "r") as x:
    x.seek(5)
    x.read(5)
    print(x.tell())
    x.seek(15)
    print(x.read(2))`,
    blanks: [
      { id: 'b1', label: 'Baris 1 (print(x.tell()))', answers: ['10'], displayAnswer: '10' },
      { id: 'b2', label: 'Baris 2 (print(x.read(2)))', answers: ['om'], displayAnswer: 'om' },
    ],
    explain:
      'x.seek(5) memindahkan pointer ke indeks 5, lalu x.read(5) membaca 5 karakter (indeks 5..9) sehingga pointer berada di posisi 10 -> x.tell() mencetak 10. Pada indeks 15..16 dari "fakultas ilmu komputer ui" (0:f..13: ,14:k,15:o,16:m) x.read(2) mencetak "om".',
  },
  {
    id: 'uas-2017-des-q3',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 3',
    points: 5,
    type: 'fill',
    topicId: 'dictionary',
    prompt: 'Apa yang dicetak program berikut?',
    code: `print({x:len(x) for x in "uas ddp kesatu dan ddp kedua".split() if len(x)<4})`,
    blanks: [
      {
        id: 'b1',
        label: 'Output',
        answers: ["{'uas': 3, 'ddp': 3, 'dan': 3}", '{"uas": 3, "ddp": 3, "dan": 3}'],
        displayAnswer: "{'uas': 3, 'ddp': 3, 'dan': 3}",
      },
    ],
    explain:
      'Kata hasil split() yang panjangnya < 4 adalah "uas", "ddp", "dan", "ddp". Karena key dictionary unik, "ddp" hanya muncul sekali sehingga hasilnya {\'uas\': 3, \'ddp\': 3, \'dan\': 3}.',
  },
  {
    id: 'uas-2017-des-q4',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 4',
    points: 5,
    type: 'fill',
    topicId: 'files-binary',
    prompt:
      'Untuk angka desimal 50, berapakah angka tersebut dalam representasi (a) biner; dan (b) hexadecimal?',
    blanks: [
      {
        id: 'a',
        label: '(a) Biner',
        placeholder: 'cth: 110010',
        answers: ['110010', '0b110010'],
        displayAnswer: '110010',
      },
      {
        id: 'b',
        label: '(b) Hexadecimal',
        placeholder: 'cth: 32',
        answers: ['32', '0x32'],
        caseInsensitive: true,
        displayAnswer: '32',
      },
    ],
    explain:
      '50 = 32 + 16 + 2 = 2^5 + 2^4 + 2^1 = 110010₂. Dalam basis 16: 50 = 3×16 + 2 = 32₁₆.',
  },
  {
    id: 'uas-2017-des-q5',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 5',
    points: 10,
    type: 'fill',
    topicId: 'set',
    prompt: 'Apa yang dicetak program berikut di layar?',
    code: `def fun(x,y):
    x = y
    y = {5,2,3}
    return x.symmetric_difference(y)

a, b = {1,3,2,3}, {4,2,3,4}
z = fun(a,b)

print(a)
print(b)
print(z)`,
    blanks: [
      { id: 'a', label: 'print(a)', answers: ['{1, 2, 3}'], isSet: true, displayAnswer: '{1, 2, 3}' },
      { id: 'b', label: 'print(b)', answers: ['{2, 3, 4}'], isSet: true, displayAnswer: '{2, 3, 4}' },
      { id: 'z', label: 'print(z)', answers: ['{4, 5}'], isSet: true, displayAnswer: '{4, 5}' },
    ],
    explain:
      'Set menghilangkan duplikat: a = {1, 2, 3}, b = {2, 3, 4}. Di dalam fun(), x = y dan y = {5, 2, 3} hanya me-rebind variabel lokal sehingga a dan b tidak berubah. symmetric_difference({2,3,4}, {2,3,5}) menghasilkan {4, 5}.',
  },
  {
    id: 'uas-2017-des-q6',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 6',
    points: 10,
    type: 'fill',
    topicId: 'oop-overriding',
    prompt: 'Apa yang dicetak program ini di layar?',
    code: `class Gadget(object):
    def __init__(self, merek, tipe=1):
        self.merek = merek
        self.tipe = tipe
    def __str__(self):
        return 'Gadget {} dengan tipe {}'.format(self.merek, self.tipe)

class Handphone(Gadget):
    def __init__(self, merek, tipe=1, os='Door'):
        super().__init__(merek, tipe)
        self.os = os
    def __str__(self):
        return super().__str__() + \\
            ': Handphone {} dengan os {}'.format(self.merek, self.os)

class Tablet(Gadget):
    def __init__(self, merek, tipe=1, ukuran=10):
        super().__init__(merek, tipe)
        self.ukuran = ukuran
    def __str__(self):
        return 'Tablet berukuran {} inch'.format(self.ukuran)

if __name__ == '__main__':
    tab = Tablet('Bintang', ukuran=12)
    hp = Handphone('Space', 2)
    print(tab)
    print(hp)`,
    blanks: [
      {
        id: 'b1',
        label: 'print(tab)',
        answers: ['Tablet berukuran 12 inch'],
        displayAnswer: 'Tablet berukuran 12 inch',
      },
      {
        id: 'b2',
        label: 'print(hp)',
        answers: ['Gadget Space dengan tipe 2: Handphone Space dengan os Door'],
        displayAnswer: 'Gadget Space dengan tipe 2: Handphone Space dengan os Door',
      },
    ],
    explain:
      'Tablet meng-override __str__ tanpa memanggil super().__str__(). Handphone memanggil super().__str__() lalu menyambungnya dengan ": Handphone Space dengan os Door".',
  },
  {
    id: 'uas-2017-des-q7',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 7',
    points: 20,
    type: 'essay',
    topicId: 'rekursif',
    prompt:
      'Buatlah fungsi rekursif untuk mencari rata-rata (mean) dari nested list integer. Fungsi tersebut bernama `rata_rata(alist)` dengan spesifikasi sebagai berikut:\n- Argumen: `alist` adalah sebuah list integer yang mungkin bersifat nested. Diasumsikan `alist` beserta semua nested list di dalamnya tidak ada yang kosong dan hanya berisi integer.\n- Return: sebuah float yang merupakan nilai rata-rata dari semua integer di dalam `alist` dan semua nested list di dalamnya.\n- Keterangan: Diperbolehkan membuat fungsi-fungsi pembantu (helper).\n- Batasan: **Tidak boleh** menggunakan `for` loop, `while` loop, dan fungsi bawaan (built-in) `sum` ataupun `count`.\n\nContoh penggunaan:',
    code: `>>> rata_rata([1,[2,3,[4]]])
2.5
>>> rata_rata([[[1]],[[2],[3],[4]]])
2.5

# Definisi fungsi untuk Soal 7:
def rata_rata(alist):`,
    modelSolution: `def jumlah_dan_banyak(alist):
    if not alist:
        return (0, 0)
    head = alist[0]
    tail_sum, tail_cnt = jumlah_dan_banyak(alist[1:])
    if isinstance(head, list):
        head_sum, head_cnt = jumlah_dan_banyak(head)
        return (head_sum + tail_sum, head_cnt + tail_cnt)
    return (head + tail_sum, 1 + tail_cnt)

def rata_rata(alist):
    total, banyak = jumlah_dan_banyak(alist)
    return total / banyak`,
    rubric: [
      'Tidak menggunakan for/while loop, sum(), maupun count()',
      'Menangani nested list dengan kedalaman sembarang menggunakan isinstance(..., list) / type(...) == list',
      'Mengakumulasi total nilai dan total jumlah elemen dengan tepat (atau lewat 2 helper terpisah)',
      'Mengembalikan float hasil pembagian total / banyak (2.5 untuk kedua contoh)',
    ],
    explain:
      'Karena rata-rata bukan operasi asosiatif terhadap sub-list, gunakan fungsi helper rekursif yang mengembalikan (total, count) atau dua helper terpisah (total_elemen dan hitung_elemen), lalu bagi total / count.',
  },
  {
    id: 'uas-2017-des-q8',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 8',
    points: 15,
    type: 'essay',
    topicId: 'dictionary',
    prompt: 'Apa yang dilakukan oleh fungsi berikut?',
    code: `def f(x):
    y = set()
    for v, w in x.items():
        if w in y:
            return True
        else:
            y.add(w)
    return False`,
    modelSolution:
      'Fungsi f(x) menerima sebuah dictionary x dan mengecek apakah terdapat duplikasi pada value-value di dalam dictionary x (minimal dua key yang memiliki value yang sama). Mengembalikan True jika ada value yang duplikat, dan False jika semua value unik.',
    rubric: [
      'Menyebutkan input x adalah dictionary (karena memanggil x.items())',
      'Menjelaskan bahwa w merepresentasikan value dari pasangan (key, value) dan y menyimpan value yang sudah pernah ditemui',
      'Menyimpulkan return True jika ada value yang muncul lebih dari sekali (duplikat), dan False jika semua value berbeda/unik',
    ],
    explain:
      'Loop for v, w in x.items() mengiterasi setiap (key, value). Set y mencatat setiap value w yang sudah dilihat. Begitu ada w yang sudah ada di y, fungsi langsung mengembalikan True; jika selesai tanpa duplikat, mengembalikan False.',
  },
  {
    id: 'uas-2017-des-q9',
    paperId: 'uas-2017-des',
    numberLabel: 'Soal 9',
    points: 20,
    type: 'fill',
    topicId: 'rekursif',
    prompt: 'Apa yang dicetak program ini di layar?',
    code: `fib_call_count = []
def fib(n):
    fib_call_count.append(1)
    if n == 0 or n == 1:
        return n
    else:
        return fib(n-1) + fib(n-2)

ffib_call_count = []
def ffib(n, memo={}):
    ffib_call_count.append(1)
    if n == 0 or n == 1:
        return n
    try:
        return memo[n]
    except KeyError: # exception terjadi jika key n tidak ditemukan di memo
        result = ffib(n-1, memo) + ffib(n-2, memo)
        memo[n] = result
        print(memo) # cetak isi memo
    return result

k = 6
print("fib({}): {}".format(k,fib(k)))
print("called fib", len(fib_call_count), "times")
print("ffib({}): {}".format(k,ffib(k)))
print("called ffib", len(ffib_call_count), "times")`,
    blanks: [
      { id: 'b1', label: 'Baris 1', answers: ['fib(6): 8'], displayAnswer: 'fib(6): 8' },
      { id: 'b2', label: 'Baris 2', answers: ['called fib 25 times'], displayAnswer: 'called fib 25 times' },
      { id: 'b3', label: 'Baris 3 (memo 1)', answers: ['{2: 1}'], displayAnswer: '{2: 1}' },
      { id: 'b4', label: 'Baris 4 (memo 2)', answers: ['{2: 1, 3: 2}'], displayAnswer: '{2: 1, 3: 2}' },
      { id: 'b5', label: 'Baris 5 (memo 3)', answers: ['{2: 1, 3: 2, 4: 3}'], displayAnswer: '{2: 1, 3: 2, 4: 3}' },
      { id: 'b6', label: 'Baris 6 (memo 4)', answers: ['{2: 1, 3: 2, 4: 3, 5: 5}'], displayAnswer: '{2: 1, 3: 2, 4: 3, 5: 5}' },
      { id: 'b7', label: 'Baris 7 (memo 5)', answers: ['{2: 1, 3: 2, 4: 3, 5: 5, 6: 8}'], displayAnswer: '{2: 1, 3: 2, 4: 3, 5: 5, 6: 8}' },
      { id: 'b8', label: 'Baris 8', answers: ['ffib(6): 8'], displayAnswer: 'ffib(6): 8' },
      { id: 'b9', label: 'Baris 9', answers: ['called ffib 11 times'], displayAnswer: 'called ffib 11 times' },
    ],
    explain:
      'Tanpa memoization, jumlah pemanggilan fib(n) memenuhi C(n) = 1 + C(n-1) + C(n-2) dengan C(0)=C(1)=1 -> C(2)=3, C(3)=5, C(4)=9, C(5)=15, C(6)=25. Dengan memoization, ffib(6) memanggil cabang kiri hingga n=2..1..0 lalu membaca memo untuk cabang kanan: total 2×6 − 1 = 11 pemanggilan, dan memo dicetak bertahap untuk key 2, 3, 4, 5, 6.',
  },

  // =========================================================================
  // UAS DDP1 — Mei 2018 (uas-2018-mei) — 7 Soal, 80 Poin
  // =========================================================================
  {
    id: 'uas-2018-mei-q1',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 1',
    points: 10,
    type: 'fill',
    topicId: 'exception-handling',
    prompt: 'Apa yang dicetak program ini?',
    code: `x = 12
y = 5
try:
    x = str("abc")*3
    x = int(x)
except (ValueError, NameError):
    x = 7 + y
    y = x + y
else:
    x += 20
finally:
    x += 12
print(x)
print(y)`,
    blanks: [
      { id: 'b1', label: 'print(x)', answers: ['24'], displayAnswer: '24' },
      { id: 'b2', label: 'print(y)', answers: ['17'], displayAnswer: '17' },
    ],
    explain:
      'int("abcabcabc") memicu ValueError -> masuk except: x = 7 + 5 = 12, y = 12 + 5 = 17. Blok else dilewati. Blok finally tetap jalan: x += 12 -> x = 24. Output: 24 dan 17.',
  },
  {
    id: 'uas-2018-mei-q2',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'files-non-binary',
    prompt:
      'File "belanjaan.txt" berisi teks sebagai berikut:\n`saos;ayam,tomat;susu,beras,micin`\nApakah konten dari "keluaran.txt" setelah eksekusi program berikut?',
    code: `with open("belanjaan.txt") as in_file:
    with open("keluaran.txt","w") as out_file:
        for x in in_file:
            out_file.write("\\"\\"".join(x.split(",")[0:len(x):2]))`,
    blanks: [
      {
        id: 'b1',
        label: 'Konten keluaran.txt',
        answers: ['saos;ayam""beras'],
        displayAnswer: 'saos;ayam""beras',
      },
    ],
    explain:
      'x.split(",") menghasilkan ["saos;ayam", "tomat;susu", "beras", "micin"]. Slicing [0:len(x):2] mengambil indeks genap: ["saos;ayam", "beras"]. Digabung dengan separator "\\"\\"" (dua tanda petik ganda) menjadi saos;ayam""beras.',
  },
  {
    id: 'uas-2018-mei-q3',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 3',
    points: 10,
    type: 'fill',
    topicId: 'if-else',
    prompt: 'Apa yang dicetak program berikut?',
    code: `x = 5
y = 7
z = 10

if not(z > y > x) or x ** 2 != y + 18:
    print(1)
elif ((x + y > z) and (not(x > y > z))) or x * y == z:
    print(2)
elif True and x < z > y and not(z**2 == x**3):
    print(3)
else:
    print(4)`,
    blanks: [
      { id: 'b1', label: 'Output', answers: ['2'], displayAnswer: '2' },
    ],
    explain:
      'Baris if: not(10>7>5) adalah False, dan 25 != 25 adalah False -> False. Baris elif pertama: (12>10) adalah True dan not(5>7>10) adalah True -> (True and True) or False -> True, mencetak 2 lalu berhenti.',
  },
  {
    id: 'uas-2018-mei-q4',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 4',
    points: 10,
    type: 'fill',
    topicId: 'dictionary',
    prompt: 'Apa yang dicetak program berikut?',
    code: `x = {1:1, 2:4, 5:25}
y = {}

for z in x:
    if z % 2 == 0:
        y[z] = x[z]
    else:
        y[z] = z * z

for w in y:
    print(w*y[w])`,
    blanks: [
      { id: 'b1', label: 'Baris 1', answers: ['1'], displayAnswer: '1' },
      { id: 'b2', label: 'Baris 2', answers: ['8'], displayAnswer: '8' },
      { id: 'b3', label: 'Baris 3', answers: ['125'], displayAnswer: '125' },
    ],
    explain:
      'Untuk setiap z di x: z=1 -> y[1]=1; z=2 -> y[2]=4; z=5 -> y[5]=25. Kemudian loop mencetak w*y[w]: 1*1=1, 2*4=8, 5*25=125.',
  },
  {
    id: 'uas-2018-mei-q5',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 5',
    points: 10,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt: 'Apa yang dicetak program berikut?',
    code: `class Robot:
    def __init__(self):
        self.name = "T12"
        self.can_shoot = True

    def shoot(self):
        if self.can_shoot:
            print("Destroy!")
        else:
            print("No shooting.")

class GoodRobot(Robot):
    def __init__(self):
        super().__init__()
        self.name = "R3"

class BadRobot(Robot):
    def __init__(self):
        super().__init__()
        self.can_shoot = True

if __name__ == "__main__":
    gr = GoodRobot()
    br = BadRobot()
    gr.shoot()
    br.shoot()`,
    blanks: [
      { id: 'b1', label: 'gr.shoot()', answers: ['Destroy!'], displayAnswer: 'Destroy!' },
      { id: 'b2', label: 'br.shoot()', answers: ['Destroy!'], displayAnswer: 'Destroy!' },
    ],
    explain:
      'GoodRobot memanggil super().__init__() sehingga mewarisi self.can_shoot = True (hanya mengubah self.name = "R3"). BadRobot juga memiliki self.can_shoot = True. Keduanya mencetak Destroy!.',
  },
  {
    id: 'uas-2018-mei-q6',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 6',
    points: 10,
    type: 'essay',
    topicId: 'gui-widgets',
    diagramId: 'uas-2018-q6-okno',
    prompt: 'Lengkapi program untuk menghasilkan GUI seperti di bawah ini.',
    code: `from tkinter import *

class GUI:

    def __init__(self, master):

        self.master = master

        # jawaban:


master = Tk()
gui = GUI(master)
master.mainloop()`,
    modelSolution: `        self.master.title("Judul")
        self.label = Label(master, text="Halo!")
        self.label.pack()

        self.ok_button = Button(master, text="OK")
        self.ok_button.pack(side=LEFT)

        self.no_button = Button(master, text="NO")
        self.no_button.pack(side=RIGHT)`,
    rubric: [
      'Menyetel judul window menjadi "Judul" dengan master.title("Judul")',
      'Membuat Label bertuliskan "Halo!" di bagian atas',
      'Membuat dua Button bertuliskan "OK" dan "NO" berdampingan di bawah label (pack side=LEFT/RIGHT atau grid row=1 col=0/1)',
    ],
    explain:
      'Judul window "Judul" diatur dengan master.title("Judul"), diikuti Label("Halo!") di baris atas serta dua tombol "OK" dan "NO" yang diletakkan sejajar di bawahnya.',
  },
  {
    id: 'uas-2018-mei-q7',
    paperId: 'uas-2018-mei',
    numberLabel: 'Soal 7',
    points: 20,
    type: 'essay',
    topicId: 'rekursif',
    prompt:
      'Buat fungsi rekursi `sum_even` dengan input parameter suatu non-nested list angka (boleh kosong) yang mengembalikan jumlah total dari angka-angka genap pada list tersebut. Tidak boleh menggunakan built-in function sum, count, min, dan max.\n\nContoh:',
    code: `>>> sum_even([2,5,6,17,29])
8
>>> sum_even([1,5,7])
0
>>> sum_even([])
0`,
    modelSolution: `def sum_even(lst):
    if len(lst) == 0:
        return 0
    if lst[0] % 2 == 0:
        return lst[0] + sum_even(lst[1:])
    else:
        return sum_even(lst[1:])`,
    rubric: [
      'Base case tepat: list kosong mengembalikan 0',
      'Recursive case memeriksa paritas elemen (lst[0] % 2 == 0)',
      'Jika genap tambahkan lst[0] + sum_even(lst[1:]), jika ganjil lanjutkan sum_even(lst[1:])',
      'Tidak memakai loop (for/while) maupun built-in sum/count/min/max',
    ],
    explain:
      'Base case: if not lst: return 0. Recursive case: jika lst[0] % 2 == 0 kembalikan lst[0] + sum_even(lst[1:]), selain itu kembalikan sum_even(lst[1:]).',
  },

  // =========================================================================
  // UAS DDP1 — Ganjil 2020/2021 (uas-2020-2021) — 19 Soal, 100 Poin
  // =========================================================================
  {
    id: 'uas-2020-2021-q1',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 1',
    points: 3,
    type: 'multi',
    topicId: 'oop-class-subclass',
    prompt:
      'Diberikan kode program di bawah ini.\nPernyataan yang paling tepat adalah (jawaban bisa lebih dari satu) :',
    code: `class Binatang:
    pass

class Burung(Binatang):
    pass

class Elang(Burung):
    pass

elang1 = Elang()
burung1 = Burung()`,
    options: [
      'a. Perintah type(elang1) dapat digunakan untuk mengetahui instance dari elang1',
      'b. Perintah type(elang1) dan elang1.__class__() bertujuan untuk memberikan informasi yang sama',
      'c. Perintah elang1.__bases__ mengembalikan super class dari elang1',
      'd. Dalam hierarki class yang terimplementasi dalam kode tersebut, class Binatang tidak memiliki super class lagi yang lebih tinggi.',
      'e. burung1 adalah sub class dari elang1',
    ],
    answers: [0],
    explain:
      'a benar: type(elang1) mengembalikan class dari instance elang1 (<class Elang>). b salah karena elang1.__class__() membuat instance baru Elang() (yang setara dengan type adalah elang1.__class__ tanpa kurung). c salah karena __bases__ adalah atribut milik class (Elang.__bases__), bukan instance. d salah karena di Python 3 setiap class otomatis mewarisi object. e salah karena Elang adalah subclass dari Burung, dan burung1 adalah objek/instance.',
  },
  {
    id: 'uas-2020-2021-q2',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 2',
    points: 3,
    type: 'single',
    topicId: 'oop-attributes',
    prompt: 'Diberikan kode program di bawah ini.\nLuaran yang dihasilkan adalah:',
    code: `class KelasSaya:
    a = 0
    pass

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
      'b. 200 / 100 / 100',
      'c. 200 / 100 / 0',
      'd. 10 / 10 / 0',
      'e. 110 / 100 / 0',
    ],
    answer: 0,
    explain:
      'a1.a = 10 membuat instance attribute a pada a1. KelasSaya.a = 100 mengubah class attribute sehingga a2.a dan a3.a bernilai 100. Lalu a1.a = a1.a + a2.a -> 10 + 100 = 110. Output: 110, 100, 100.',
  },
  {
    id: 'uas-2020-2021-q3',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 3',
    points: 3,
    type: 'single',
    topicId: 'oop-encapsulation',
    prompt: 'Perhatikan kode berikut ini:\nOutput yang paling tepat yang dihasilkan adalah:',
    code: `class Mystic:
    def __init__(self,a,b):
        self._a = a
        self.__b = b

    def process(self):
        return self.__b % self._a if self._a < self.__b else self._a % self.__b

    def geta(self):
        return self._a

    def getb(self):
        return self.__b

m1 = Mystic(3,4)
print(m1.process())
print(m1.geta())
print(m1.getb())
print(m1._a)
print(m1.__b)`,
    options: [
      'a. 1 / 3 / 4 / 3 / 4',
      'b. 1 / 3 / 4 / 3 / Error',
      'c. 1 / 3 / 4 / Error',
      'd. 1 / 3 / Error',
      'e. 1 / Error',
      'f. Error',
    ],
    answer: 1,
    explain:
      'm1.process() -> 4 % 3 = 1; m1.geta() -> 3; m1.getb() -> 4; m1._a -> 3 (single underscore hanya konvensi); m1.__b memicu AttributeError karena name mangling mengubah __b menjadi _Mystic__b.',
  },
  {
    id: 'uas-2020-2021-q4',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 4',
    points: 8,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt:
      'Berikut merupakan definisi python class Line yang merepresentasikan garis pada bidang R2.\nSebuah garis dibentuk dari dua koordinat titik (awal dan akhir). Anda diminta untuk melengkapi kode tersebut sehingga operator + dan == dioverload dengan ketentuan sebagai berikut:\n\na. Line object a + Line object b = Line object c dimana c dibentuk dari titik awal a dan titik akhir b.\nContoh:\n- a1(0,0,1,1) + b1(2,2,3,3) = c1(0,0,3,3)\n- a2(1,2,3,4) + b2(5,6,7,8) = c2(1,2,7,8)\n\nb. Line object a == Line object b apabila kedua garis memiliki panjang yang sama',
    code: `from math import *

class Line:
    def __init__(self,x1 = 0,y1 = 0,x2 = 1,y2 = 1):
        # meletakkan titik akhir (endpoint) di sebelah kanan titik awal (start point) garis
        if x1 > x2 :
            self.x1 = x2
            self.y1 = y2
            self.x2 = x1
            self.y2 = y1
        else:
            self.x1 = x1
            self.y1 = y1
            self.x2 = x2
            self.y2 = y2

    def __str__(self):
        return "A line from ({},{}) to ({},{}) with the length of {}".format(self.x1,self.y1,self.x2,self.y2,self.get_length())

    def get_length(self):
        return sqrt((self.x2____________)**2+(self.y2____________)**2) #1,2

# ----------- IMPLEMENTASI OPERATOR TAMBAH (+) -----------
    def ____________(self,line2): #3
        return ____________ #4

# ----------- IMPLEMENTASI OPERATOR SAMA DENGAN (==) -----
    def ____________(self,line2): #5
        return ____________ #6`,
    blanks: [
      { id: 'b1', label: '#1', answers: ['-self.x1'], displayAnswer: '-self.x1' },
      { id: 'b2', label: '#2', answers: ['-self.y1'], displayAnswer: '-self.y1' },
      { id: 'b3', label: '#3 (operator +)', answers: ['__add__'], displayAnswer: '__add__' },
      {
        id: 'b4',
        label: '#4 (return +)',
        answers: ['Line(self.x1,self.y1,line2.x2,line2.y2)'],
        displayAnswer: 'Line(self.x1, self.y1, line2.x2, line2.y2)',
      },
      { id: 'b5', label: '#5 (operator ==)', answers: ['__eq__'], displayAnswer: '__eq__' },
      {
        id: 'b6',
        label: '#6 (return ==)',
        answers: ['self.get_length()==line2.get_length()'],
        displayAnswer: 'self.get_length() == line2.get_length()',
      },
    ],
    explain:
      'Panjang garis: sqrt((self.x2 - self.x1)**2 + (self.y2 - self.y1)**2). Operator + menggunakan __add__(self, line2) -> return Line(self.x1, self.y1, line2.x2, line2.y2). Operator == menggunakan __eq__(self, line2) -> return self.get_length() == line2.get_length().',
  },
  {
    id: 'uas-2020-2021-q5',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 5',
    points: 8,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt:
      'Diberikan potongan kode class SpecialList seperti di bawah ini.\nAnda diminta untuk melengkapi kode tersebut untuk meng-overload 2 operator yaitu:\n\na. // ( pembagian lantai ). Operator ini melibatkan object SpecialList dan int. Hasil operasi pembagian lantai antara SpecialList sl dengan bilangan bulat n akan mengecek setiap elemen pada sl. Jika suatu elemen adalah suatu bilangan bulat (int), maka hasil operasi // angka tersebut dengan n akan dimasukkan pada sebuah SpecialList baru. Sedangkan jika bukan angka, maka None akan dimasukkan sebagai elemen di index list baru tersebut. Catatan: True / False juga merupakan instance dari int.\nContoh:\n- ["a",True,2] // 1 = [None,1,2]\n- [1,2,3,4,5] // 3 = [0,0,1,1,1]\n- ["a"] // 10 = [None]\n\nb. % (modulo). Operator ini melibatkan object SpecialList dan int. Jika suatu elemen adalah angka, maka hasil operasi % angka tersebut dengan n akan dimasukkan pada sebuah SpecialList baru. Sedangkan jika bukan angka, maka None akan dimasukkan sebagai elemen di index list baru tersebut.\nContoh:\n- ["a",True,2] % 1 = [None,0,0]\n- [1,2,3,4,5] % 3 = [1,2,0,1,2]\n- ["a"] % 10 = [None]',
    code: `class SpecialList:
    def __init__(self,mylst):
        self.special = mylst

    def __str__(self):
        return str(self.special)

    # ----------- IMPLEMENTASI OPERATOR PEMBAGIAN LANTAI (//) -----------
    def ____________(self,n): #1
        result = [______ if ________(i,int) else ______ for ______________] #2,3,4,5
        return ____________ #6

    # ----------- IMPLEMENTASI OPERATOR MODULO (%) -----------
    def ____________(self,n): #7
        result = [______ if ________(i,int) else ______ for ______________] #8,9,10,11
        return ____________ #12`,
    blanks: [
      { id: 'b1', label: '#1 (operator //)', answers: ['__floordiv__'], displayAnswer: '__floordiv__' },
      { id: 'b2', label: '#2', answers: ['i//n'], displayAnswer: 'i // n' },
      { id: 'b3', label: '#3', answers: ['isinstance'], displayAnswer: 'isinstance' },
      { id: 'b4', label: '#4', answers: ['None'], displayAnswer: 'None' },
      { id: 'b5', label: '#5', answers: ['i in self.special'], displayAnswer: 'i in self.special' },
      { id: 'b6', label: '#6', answers: ['SpecialList(result)'], displayAnswer: 'SpecialList(result)' },
      { id: 'b7', label: '#7 (operator %)', answers: ['__mod__'], displayAnswer: '__mod__' },
      { id: 'b8', label: '#8', answers: ['i%n'], displayAnswer: 'i % n' },
      { id: 'b9', label: '#9', answers: ['isinstance'], displayAnswer: 'isinstance' },
      { id: 'b10', label: '#10', answers: ['None'], displayAnswer: 'None' },
      { id: 'b11', label: '#11', answers: ['i in self.special'], displayAnswer: 'i in self.special' },
      { id: 'b12', label: '#12', answers: ['SpecialList(result)'], displayAnswer: 'SpecialList(result)' },
    ],
    explain:
      'Operator // diimplementasikan dengan __floordiv__(self, n) dan % dengan __mod__(self, n). Karena True/False adalah instance int, cek dengan isinstance(i, int), selain itu masukkan None, iterasi i in self.special, dan kembalikan SpecialList(result).',
  },
  {
    id: 'uas-2020-2021-q6',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 6',
    points: 3,
    type: 'multi',
    topicId: 'set',
    prompt:
      'Berikut ini potongan kode yang akan mengalami error (jawaban dapat lebih dari 1)\nJelaskan alasan anda memilih jawaban tersebut!',
    options: [
      'A. var = [1,2,3,4,1]',
      'B. var = {1,2,3,4,1}',
      'C. var = 1,2,3,4,1',
      'D. var = {{1}: 1, {2}: 2, {3}: 3}',
      'E. var = {1: {1}, 2: {2}, 3: {3}}',
    ],
    answers: [3],
    explain:
      'Hanya D yang mengalami TypeError: unhashable type: \'set\' karena key dictionary harus hashable/immutable, sedangkan {1}, {2}, {3} adalah set (mutable). E valid karena set menjadi value (bukan key).',
  },
  {
    id: 'uas-2020-2021-q7',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 7',
    points: 10,
    type: 'fill',
    topicId: 'rekursif',
    prompt:
      'Fungsi rekursif abracadabra memiliki karakteristik sebagai berikut:\n- Terdapat parameter lst merepresentasikan sebuah list. lst harus merupakan list yang elemennya terurut dari kecil hingga besar.\n- Terdapat parameter n merepresentasikan sebuah bilangan yang ingin dicari dalam lst\n- Fungsi abracadabra diharapkan mengembalikan nilai False jika n tidak ditemukan dalam lst dan mengembalikan nilai True jika n ditemukan dalam lst\n\nLengkapi potongan kode dibawah ini sehingga fungsi abracadabra dapat menghasilkan output yang diinginkan. Anda dipersilahkan untuk menggunakan Pilihan Jawaban yang sudah disediakan. Berikan alasan terhadap setiap pilihan jawaban anda dengan cara menjelaskan algoritma dari fungsi yang sudah anda lengkapi secara keseluruhan!',
    code: `def abracadabra(lst, n):

    if __1__:
        return False
    if len(lst) == 1:
        __2__

    index_of_some_el = __3__
    some_el = lst[index_of_some_el]

    if some_el > n:
        __4__
    elif some_el < n:
        __5__
    else:
        return True

print(abracadabra([1, 2, 3, 4, 5], 3)) # Akan menampilkan output True
print(abracadabra(['ab', 'ac', 'ad'], 'ad')) # Akan menampilkan output False`,
    referenceTable: [
      { label: 'I', value: 'return abracadabra(lst[index_of_some_el:], n)' },
      { label: 'II', value: 'return abracadabra(lst[:index_of_some_el], n)' },
      { label: 'III', value: 'len(lst)//2' },
      { label: 'IV', value: 'len(lst)' },
      { label: 'V', value: 'return lst[0] == n' },
      { label: 'VI', value: 'len(lst)/2' },
      { label: 'VII', value: 'return abracadabra(lst[0:n-1], n)' },
      { label: 'VIII', value: 'return lst[0] != n' },
      { label: 'IX', value: 'True' },
      { label: 'X', value: 'False' },
      { label: 'XI', value: 'len(lst) != 0' },
      { label: 'XII', value: 'not(len(lst))' },
    ],
    blanks: [
      { id: 'b1', label: '__1__', answers: ['XII', 'not(len(lst))'], caseInsensitive: true, displayAnswer: 'XII' },
      { id: 'b2', label: '__2__', answers: ['V', 'return lst[0] == n'], caseInsensitive: true, displayAnswer: 'V' },
      { id: 'b3', label: '__3__', answers: ['III', 'len(lst)//2'], caseInsensitive: true, displayAnswer: 'III' },
      { id: 'b4', label: '__4__', answers: ['II', 'return abracadabra(lst[:index_of_some_el], n)'], caseInsensitive: true, displayAnswer: 'II' },
      { id: 'b5', label: '__5__', answers: ['I', 'return abracadabra(lst[index_of_some_el:], n)'], caseInsensitive: true, displayAnswer: 'I' },
    ],
    explain:
      'Ini adalah algoritma binary search rekursif: __1__ = XII (not(len(lst))), __2__ = V (return lst[0] == n), __3__ = III (len(lst)//2), jika elemen tengah > n cari separuh kiri (__4__ = II), jika < n cari separuh kanan (__5__ = I). (Catatan: pada PDF komentar baris terakhir tertulis False meski \'ad\' ada di list, kode tetap ditulis persis seperti naskah PDF).',
  },
  {
    id: 'uas-2020-2021-q8',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 8',
    points: 6,
    type: 'fill',
    topicId: 'rekursif',
    prompt:
      'Lengkapi potongan kode berikut sehingga hasil ketika baris kode print dijalankan, program akan mencetak output yang sesuai dengan komentar yang ada. Anda dipersilahkan untuk menggunakan Pilihan Jawaban yang sudah disediakan!',
    code: `def alien_lang(some_str):

    vocal = ['a', 'i', 'u', 'e', 'o']

    if __1__:

        return __2__ if some_str in vocal else some_str

    else:

        return __3__

print(alien_lang('Nama saya Budi')) # Nagamaga sagayaga Bugudigi
print(alien_lang('Halo')) # Hagalogo
print(alien_lang('crwt')) # crwt`,
    referenceTable: [
      { label: 'I', value: 'len(some_str) == 0' },
      { label: 'II', value: 'len(some_str) >= 0' },
      { label: 'III', value: 'len(some_str) >= 1' },
      { label: 'IV', value: 'len(some_str) == 1' },
      { label: 'V', value: "f'{some_str}g{some_str}'" },
      { label: 'VI', value: "f'{some_str}g'" },
      { label: 'VII', value: "f'g{some_str}'" },
      { label: 'VIII', value: "'g'" },
      { label: 'IX', value: 'return alien_lang(some_str[0]) + alien_lang(some_str[:-1])' },
      { label: 'X', value: 'return alien_lang(some_str[:len(some_str)/2])' },
      { label: 'XI', value: 'return alien_lang(some_str[:len(some_str)//2]) + alien_lang(some_str[len(some_str)//2:])' },
      { label: 'XII', value: 'return alien_lang(some_str[:-2]) + alien_lang(some_str[-1])' },
    ],
    blanks: [
      { id: 'b1', label: '__1__', answers: ['IV', 'len(some_str) == 1'], caseInsensitive: true, displayAnswer: 'IV' },
      { id: 'b2', label: '__2__', answers: ['V', "f'{some_str}g{some_str}'"], caseInsensitive: true, displayAnswer: 'V' },
      {
        id: 'b3',
        label: '__3__',
        answers: [
          'XI',
          'alien_lang(some_str[:len(some_str)//2]) + alien_lang(some_str[len(some_str)//2:])',
          'return alien_lang(some_str[:len(some_str)//2]) + alien_lang(some_str[len(some_str)//2:])',
        ],
        caseInsensitive: true,
        displayAnswer: 'XI',
      },
    ],
    explain:
      'Base case saat panjang string 1 (IV): jika karakter ada di vocal kembalikan f\'{some_str}g{some_str}\' (V), selain itu some_str. Recursive case membelah string menjadi dua bagian menggunakan floor division //2 (XI).',
  },
  {
    id: 'uas-2020-2021-q9',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 9',
    points: 3,
    type: 'single',
    topicId: 'set',
    prompt:
      'Perhatikan fungsi berikut ini\nPilih potongan kode yang akan menampilkan error saat menggunakan fungsi tersebut! Berikan penjelasan terhadap alasan anda memilih jawaban tersebut pada lembar terpisah!',
    code: `def mutation(something):

    something = something[1]`,
    options: [
      'A. var = 1,2,3,4\nmutation(var)',
      'B. var = {1,2,3}\nmutation(var)',
      'C. var = {1: 1, 2: 2, 3: 3}\nmutation(var)',
      'D. var = [1,2,3,4]\nmutation(var)',
    ],
    answer: 1,
    explain:
      'Tuple (A), dictionary yang memiliki key 1 (C), dan list (D) semuanya mendukung operasi indexing something[1]. Hanya set {1,2,3} (B) yang tidak mendukung indexing (TypeError: \'set\' object is not subscriptable).',
  },
  {
    id: 'uas-2020-2021-q10',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 10',
    points: 3,
    type: 'multi',
    topicId: 'rekursif',
    prompt:
      'Perhatikan fungsi yang berada pada potongan kode berikut:\nBerikut ini pernyataan yang tepat berdasarkan potongan kode diatas (jawaban dapat lebih dari 1)',
    code: `def simsalabim(a, b):

    print('Dijalankan')
    if not(a) or not(b):
        return a + b
    else:
        return simsalabim(b%a, a)

print(simsalabim(24,16))`,
    options: [
      'A. Fungsi rekursif simsalabim tersebut akan dijalankan hingga salah satu dari variabel a dan b bernilai 0',
      'B. Kata dijalankan akan dicetak 4 kali',
      'C. Program akan mencetak 40',
      'D. Program akan mencetak 24',
      'E. Program akan mencetak 8',
    ],
    answers: [0, 1, 4],
    explain:
      'Jejak panggilan: simsalabim(24,16) [1] -> simsalabim(16,24) [2] -> simsalabim(8,16) [3] -> simsalabim(0,8) [4] -> return 0+8 = 8. Berhenti saat a atau b bernilai 0 (A), mencetak Dijalankan 4 kali (B), dan mencetak 8 (E).',
  },
  {
    id: 'uas-2020-2021-q11',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 11',
    points: 3,
    type: 'fill',
    topicId: 'rekursif',
    prompt:
      'Lengkapi fungsi rekursi f(n,lst) berikut untuk mengecek kemunculan angka n pada lst yang merupakan nested list of ints. Fungsi tersebut mengembalikan True jika angka n muncul dan False jika tidak. Fungsi tersebut juga akan mengembalikan None jika parameter lst tidak bertipe list.\n\nPetunjuk menjawab:\n- Jelaskan dengan tepat atas jawaban yang diberikan!\n- Jawaban tanpa menggunakan spasi.',
    code: `1   def f(n,lst):
2       if isinstance(lst,list)==___(1)___:
3           return None
4       elif len(lst)==0:
5           return ___(2)___
6       return f_rec(n,lst[0]) or f_rec(n,lst[1:])
7
8   def f_rec(n,x):
9       if type(x)==int:
10          return ___(3)___
11      if not x:
12          return False
13      else:
14          return f_rec(n,x[0]) or f_rec(n,x[1:])`,
    blanks: [
      { id: 'b1', label: '___(1)___', answers: ['False'], displayAnswer: 'False' },
      { id: 'b2', label: '___(2)___', answers: ['False'], displayAnswer: 'False' },
      { id: 'b3', label: '___(3)___', answers: ['n==x', 'x==n'], displayAnswer: 'n==x' },
    ],
    explain:
      'Jika isinstance(lst,list)==False maka lst bukan list -> return None. Jika len(lst)==0 -> return False. Pada helper f_rec(n,x), jika x bertipe int kembalikan n==x.',
  },
  {
    id: 'uas-2020-2021-q12',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 12',
    points: 7,
    type: 'fill',
    topicId: 'rekursif',
    prompt:
      'Lengkapi fungsi rekursi jumlah_sama(n,lst) berikut. Fungsi tersebut mengecek apakah jumlah nilai total semua elemen pada list lst sama dengan int n.\n\nContoh pemanggilan:\n>>> jumlah_sama(5,[])\nFalse\n>>> jumlah_sama(0,[])\nTrue\n>>> jumlah_sama(5,[2,3])\nTrue\n>>> jumlah_sama(5,[2,1])\nFalse\n\nPetunjuk menjawab:\n- Jelaskan dengan tepat atas jawaban yang diberikan!\n- Jawaban tanpa menggunakan spasi.',
    code: `1   def jumlah_sama(n,lst):
2       return n==0 if not __(1)__ else jumlah_sama(__(2)__,__(3)__)`,
    blanks: [
      { id: 'b1', label: '__(1)__', answers: ['lst', 'len(lst)'], displayAnswer: 'lst' },
      { id: 'b2', label: '__(2)__', answers: ['n-lst[0]'], displayAnswer: 'n-lst[0]' },
      { id: 'b3', label: '__(3)__', answers: ['lst[1:]'], displayAnswer: 'lst[1:]' },
    ],
    explain:
      'Base case: jika list kosong (not lst), kembalikan n==0 (True jika semua elemen tepat menghabiskan n). Recursive case: kurangi n dengan elemen pertama (n-lst[0]) dan lanjutkan ke sisa list (lst[1:]).',
  },
  {
    id: 'uas-2020-2021-q13',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 13',
    points: 7,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'uas-2020-q13-randgui',
    prompt:
      'Lengkapi kode berikut agar menghasilkan aplikasi GUI penghasil angka acak dari 1-100. Contoh tampilan dan interaksi GUI:\n(Tampilan Awal menampilkan 0; ketika ditekan tombol Generate Random Number, angka acak akan dihasilkan, yang dalam contoh ini bernilai 82)\n\nPetunjuk menjawab:\n- Jelaskan dengan tepat atas jawaban yang diberikan!\n- Jawaban tanpa menggunakan spasi.',
    code: `1   from tkinter import *
2   import random as acak
3
4   class RandGUI:
5
6       def __init__(self,master):
7           self.master = master
8           master.title("RandGUI")
9           master.geometry("400x100")
10
11          Label(master,text="").pack()
12
13          self.label = Label(master,__(1)__)
14          self.label.pack()
15
16          self.rand_button = Button(master,text="Generate Random Number", \\
17                                    __(2)__,fg="blue",__(3)__="yellow")
18          self.rand_button.pack()
19
20      def gen_rand(self):
21          rand_n = __(4)__
22          self.label["text"] = rand_n
23
24  root = Tk()
25  r = RandGUI(root)
26  root.mainloop()`,
    blanks: [
      { id: 'b1', label: '__(1)__', answers: ['text="0"', "text='0'", 'text=0'], displayAnswer: 'text="0"' },
      { id: 'b2', label: '__(2)__', answers: ['command=self.gen_rand'], displayAnswer: 'command=self.gen_rand' },
      { id: 'b3', label: '__(3)__', answers: ['bg', 'background'], displayAnswer: 'bg' },
      { id: 'b4', label: '__(4)__', answers: ['acak.randint(1,100)', 'acak.randrange(1,101)'], displayAnswer: 'acak.randint(1,100)' },
    ],
    explain:
      '(1) text="0" menampilkan angka awal 0; (2) command=self.gen_rand menghubungkan klik tombol ke method gen_rand; (3) bg="yellow" memberi latar kuning; (4) acak.randint(1,100) menghasilkan bilangan bulat acak 1..100.',
  },
  {
    id: 'uas-2020-2021-q14',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 14',
    points: 8,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'uas-2020-q14-calcgui',
    prompt:
      'Lengkapi kode berikut agar menghasilkan aplikasi GUI kalkulator sederhana. Perhatikan bahwa pembagiannya menggunakan integer division. Contoh tampilan dan interaksi GUI ditampilkan pada ilustrasi di bawah.\n\nPetunjuk menjawab:\n- Jelaskan dengan tepat atas jawaban yang diberikan!\n- Jawaban tanpa menggunakan spasi.',
    code: `1   from tkinter import *
2
3   class CalcGUI:
4
5       def __init__(self,master):
6           self.master = master
7           master.title("CalcGUI")
8           master.geometry("270x140")
9
10          self.e1_var = __(1)__
11          self.e1 = Entry(master,textvariable=self.e1_var)
12          self.e1.grid(row=0,column=0,__(2)__)
13
14          self.e2_var = __(1)__
15          self.e2 = Entry(master,textvariable=self.e2_var)
16          self.e2.grid(row=0,column=2,__(2)__)
17
18          self.b1 = Button(master,text="+",command=self.add)
19          self.b1.grid(row=0,column=1)
20
21          self.b2 = Button(master,text="-",command=self.sub)
22          self.b2.grid(row=1,column=1)
23
24          self.b3 = Button(master,text="*",__(3)__)
25          self.b3.grid(__(4)__,column=1)
26
27          self.b4 = Button(master,text="/",command=self.div)
28          self.b4.grid(row=3,column=1)
29
30          self.l1 = Label(master,text="Result:0")
31          self.l1.grid(__(5)__,column=0,columnspan=3)
32
33      def add(self):
34          res = self.e1_var.get()+self.e2_var.get()
35          self.l1["text"] = f"Result:{res}"
36
37      def sub(self):
38          res = self.e1_var.get()-self.e2_var.get()
39          self.l1["text"] = f"Result:{res}"
40
41      def mult(self):
42          res = self.e1_var.get()*self.e2_var.get()
43          self.l1["text"] = f"Result:{res}"
44
45      def div(self):
46          res = __(6)__
47          self.l1["text"] = f"Result:{res}"
48
49  root = Tk()
50  r = CalcGUI(root)
51  root.mainloop()`,
    blanks: [
      { id: 'b1', label: '__(1)__', answers: ['IntVar()'], displayAnswer: 'IntVar()' },
      { id: 'b2', label: '__(2)__', answers: ['rowspan=4'], displayAnswer: 'rowspan=4' },
      { id: 'b3', label: '__(3)__', answers: ['command=self.mult'], displayAnswer: 'command=self.mult' },
      { id: 'b4', label: '__(4)__', answers: ['row=2'], displayAnswer: 'row=2' },
      { id: 'b5', label: '__(5)__', answers: ['row=4'], displayAnswer: 'row=4' },
      {
        id: 'b6',
        label: '__(6)__',
        answers: ['self.e1_var.get()//self.e2_var.get()'],
        displayAnswer: 'self.e1_var.get()//self.e2_var.get()',
      },
    ],
    explain:
      'Kedua Entry menggunakan IntVar() dan membentang 4 baris (rowspan=4) mengapit 4 tombol (+ row=0, - row=1, * row=2 dengan command=self.mult, / row=3). Label Result berada di row=4, dan integer division memakai self.e1_var.get()//self.e2_var.get().',
  },
  {
    id: 'uas-2020-2021-q15',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 15',
    points: 5,
    type: 'fill',
    topicId: 'set',
    prompt:
      'Diberikan potongan program sebagai berikut:\nI. Berdasarkan program di atas, hasil yang akan dicetak di layar adalah ... Pilih jawaban yang sesuai dari tabel Pilihan Jawaban (A..F).\nII. Jelaskan mengapa Anda memilih #jawaban __3__ sebagai output pada baris terakhir!',
    code: `def func(satu, dua):
    dua.symmetric_difference_update(satu)
    satu = {1}
    return satu.issubset(dua)

satu, dua = {1,4,3,2,4,1}, {12, 4, 3, 2, 4}
c = func(satu, dua)

print(satu)   #jawaban __1__
print(dua)    #jawaban __2__
print(c)      #jawaban __3__`,
    referenceTable: [
      { label: 'A', value: '{1, 2, 3, 4}' },
      { label: 'B', value: '{1}' },
      { label: 'C', value: '{1, 12}' },
      { label: 'D', value: '{2, 3, 4, 12, 1}' },
      { label: 'E', value: 'True' },
      { label: 'F', value: 'False' },
    ],
    blanks: [
      { id: 'b1', label: '#jawaban __1__ (print(satu))', answers: ['A', '{1, 2, 3, 4}'], caseInsensitive: true, displayAnswer: 'A ({1, 2, 3, 4})' },
      { id: 'b2', label: '#jawaban __2__ (print(dua))', answers: ['C', '{1, 12}'], caseInsensitive: true, displayAnswer: 'C ({1, 12})' },
      { id: 'b3', label: '#jawaban __3__ (print(c))', answers: ['E', 'True'], caseInsensitive: true, displayAnswer: 'E (True)' },
    ],
    explain:
      'dua.symmetric_difference_update(satu) memutasi objek set dua in-place menjadi {1, 12} (C). Rebinding satu = {1} hanya mengubah variabel lokal sehingga satu di luar tetap {1, 2, 3, 4} (A). Karena {1} adalah subset dari {1, 12}, c bernilai True (E).',
  },
  {
    id: 'uas-2020-2021-q16',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 16',
    points: 5,
    type: 'fill',
    topicId: 'dictionary',
    prompt:
      'Diberikan potongan program sederhana:\nI. Output yang dicetak oleh program di atas adalah ...\nII. Jelaskan apa yang dilakukan oleh fungsi puzzle()!',
    code: `bag_of_words = "apple orange banana banana orange pineapple apricot"

def puzzle(bag_of_words):
    bag_of_words = bag_of_words.split()
    dict_ = dict()

    for item in bag_of_words:
        dict_[item] = dict_.get(item, 0) + 1

    select = max(dict_.values())

    a_list = [k for k, v in dict_.items() if v == select]

    return sorted(a_list)[0]

print(puzzle(bag_of_words))`,
    blanks: [
      { id: 'b1', label: 'Output', answers: ['banana'], displayAnswer: 'banana' },
    ],
    explain:
      'puzzle() menghitung frekuensi tiap kata dalam kalimat, mencari frekuensi tertinggi (2: "orange" dan "banana"), lalu mengembalikan kata pertama secara leksikografis dari kata-kata terbanyak tersebut: "banana".',
  },
  {
    id: 'uas-2020-2021-q17',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 17',
    points: 5,
    type: 'multi',
    topicId: 'oop-constructor',
    prompt:
      'Diberikan potongan program sederhana:\nI. Output yang dicetak oleh program di atas adalah ... Pilih semua jawaban yang akan dicetak, mungkin lebih dari 1.\nII. Jelaskan secara singkat dan tepat mengapa output tersebut yang dicetak!',
    code: `class Satu:
    def __init__(self):
        print("Satu.__init__")

class Dua(Satu):
    def __init__(self):
        print("Dua.__init__")
        super().__init__()

class Tiga(Dua):
    def __init__(self):
        print("Tiga.__init__")
        Satu()

class Empat(Tiga):
    def __init__(self):
        print("Empat.__init__")
        super().__init__()

d = Empat()`,
    options: [
      'a. Empat.__init__',
      'b. Tiga.__init__',
      'c. Dua.__init__',
      'd. Satu.__init__',
    ],
    answers: [0, 1, 3],
    explain:
      'Empat() memanggil Empat.__init__ -> cetak "Empat.__init__", lalu super().__init__() memanggil Tiga.__init__ -> cetak "Tiga.__init__", lalu memanggil Satu() (bukan super().__init__()) -> cetak "Satu.__init__". Dua.__init__ tidak pernah dipanggil!',
  },
  {
    id: 'uas-2020-2021-q18',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 18',
    points: 7,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt:
      'Class Point merupakan implementasi dari konsep vektor di R²: {(x, y), x, y bilangan nyata}.\nUntuk p1 = (x1, y1) dan p2 = (x2, y2), jarak (distance) antara p1 dan p2 dihitung berdasarkan formula:\ndist(p1, p2) = √((x2 − x1)² + (y2 − y1)²)\n\nLengkapi titik-titik pada program berikut ini dengan memanfaatkan konsep operator overloading yang sesuai berdasarkan formula distance yang telah didefinisikan!\n(Untuk [4], pilih salah satu: + atau - atau x atau /)',
    code: `import math

class Point:
    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y

    def __str__(self):
        return "({0},{1})".format(self.x, self.y)

    def ........[1]........ (self, other):
        xx = .....[2].........
        yy = .....[3].........
        return Point(xx, yy)

    def distance(self, other):
        varr = other ......[4]........ self
        return math.sqrt(......[5]......... ** 2 + ........[6]........ ** 2)

p1 = Point(0, 3)
p2 = Point(2, 3)

print(p1.distance(p2))                 # mencetak 2.0
print(Point(1, 2).distance(Point(4, -2))) # mencetak 5.0`,
    blanks: [
      { id: 'b1', label: '...[1]...', answers: ['__sub__'], displayAnswer: '__sub__' },
      { id: 'b2', label: '...[2]...', answers: ['self.x-other.x'], displayAnswer: 'self.x - other.x' },
      { id: 'b3', label: '...[3]...', answers: ['self.y-other.y'], displayAnswer: 'self.y - other.y' },
      { id: 'b4', label: '...[4]... (+ / - / x / /)', answers: ['-'], displayAnswer: '-' },
      { id: 'b5', label: '...[5]...', answers: ['varr.x'], displayAnswer: 'varr.x' },
      { id: 'b6', label: '...[6]...', answers: ['varr.y'], displayAnswer: 'varr.y' },
    ],
    explain:
      'Operator - dioverload melalui __sub__ yang mengembalikan Point(self.x - other.x, self.y - other.y). Di dalam distance(), varr = other - self menghasilkan vektor selisih, lalu panjangnya adalah math.sqrt(varr.x ** 2 + varr.y ** 2).',
  },
  {
    id: 'uas-2020-2021-q19',
    paperId: 'uas-2020-2021',
    numberLabel: 'Soal 19',
    points: 3,
    type: 'multi',
    topicId: 'list',
    prompt:
      'Diberikan potongan program berikut:\nI. Output yang dicetak oleh program di atas adalah ... Pilih semua jawaban yang akan dicetak, mungkin lebih dari 1.\nII. Mengapa output-nya demikian?',
    code: `a = [1, 2]

def halo(b):
    b = [3, 4]

halo(a)
print(a)`,
    options: ['a. [1, 2]', 'b. [3, 4]'],
    answers: [0],
    explain:
      'Di dalam halo(b), pernyataan b = [3, 4] hanya me-rebind variabel lokal b ke objek list baru, tidak memodifikasi list asli yang dirujuk oleh a. Maka print(a) mencetak [1, 2].',
  },
];
