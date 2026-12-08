import { UjiQuestion } from '../models/study.models';

export const UJI_QUESTIONS_2025: UjiQuestion[] = [
  // =========================================================================
  // UAS DDP1 — Jumat, 19 Desember 2025 (uas-2025-2026) — 26 Soal, 100 Poin
  // =========================================================================
  {
    id: 'uas-2025-2026-q1',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 1',
    points: 2.5,
    type: 'single',
    topicId: 'tuple',
    prompt:
      'Fill in the missing expression involving a and b so that the printed output is (-5, 7).',
    code: `a = -43
b = 10
print(...............) #prints (-5, 7)`,
    options: [
      'a. (a%b, a//b)',
      'b. a//b, a%b',
      'c. a%b, a//b',
      'd. (a//b, a%b)',
    ],
    answer: 3,
    explain:
      'Floor division membulatkan ke bawah (menuju -∞): -43 // 10 = -5, dan -43 % 10 = -43 - (-5)*10 = 7. Karena output memiliki tanda kurung tuple (-5, 7), harus memakai (a//b, a%b).',
  },
  {
    id: 'uas-2025-2026-q2',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 2',
    points: 10,
    type: 'fill',
    topicId: 'oop-attributes',
    prompt:
      'Complete the missing part of the following program so that it gives the correct output. This program uses a class variable to manage a shared pool of data.',
    code: `class Server(object):
    active_connections = ....... # Shared list for all server instances
    def connect(self, user_id):
        Server...............................

s1 = Server()
s2 = Server()
s3 = Server()
s1.connect("User_A")
s2.connect("User_B")
s3.connect("User_C")
s1.connect("User_D")

print(Server.active_connections) # Output: ['User_A', 'User_B', 'User_C', 'User_D']
print(s3.active_connections) # Output: ['User_A', 'User_B', 'User_C', 'User_D']
print(s1.active_connections) # Output: ['User_A', 'User_B', 'User_C', 'User_D']`,
    blanks: [
      { id: 'b1', label: 'active_connections = ...', answers: ['[]'], displayAnswer: '[]' },
      {
        id: 'b2',
        label: 'Server...',
        answers: ['.active_connections.append(user_id)', 'active_connections.append(user_id)', 'Server.active_connections.append(user_id)'],
        displayAnswer: '.active_connections.append(user_id)',
      },
    ],
    explain:
      'active_connections = [] adalah class variable bertipe list yang dibagi bersama semua instance. Setiap pemanggilan connect() menambahkan user_id melalui Server.active_connections.append(user_id).',
  },
  {
    id: 'uas-2025-2026-q3',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 3',
    points: 10,
    type: 'fill',
    topicId: 'files-binary',
    prompt:
      "Lengkapi program di bawah ini! Program ini membuat sebuah file biner dan menulis data biner sebanyak 4 byte secara big-endian (artinya byte dengan bobot lebih besar ditulis lebih dahulu dari pada byte dengan bobot lebih kecil). Kemudian file tersebut dibuka kembali untuk dibaca secara big-endian dan diinterpretasi nilainya sebagai sebuah integer 4 byte menurut two's complement system.",
    code: `file_path = "contoh_binary_file.bin"

with open(file_path, "___(1)__") as f:
    binary_data = b"__________(2)______________"
    f.write(binary_data)

import struct
with open(file_path, 'rb') as f:
    contents = f.read(4)
    i = struct.unpack('>i',contents)[0]
    print(i)                #output: -378642069`,
    blanks: [
      { id: 'b1', label: '(1)', answers: ['wb'], displayAnswer: 'wb' },
      {
        id: 'b2',
        label: '(2)',
        answers: ['\\xE9\\x6E\\x61\\x6B', '\\xe9\\x6e\\x61\\x6b', '\\xe9nak', '\\xE9nak'],
        caseInsensitive: true,
        displayAnswer: '\\xE9\\x6E\\x61\\x6B',
      },
    ],
    explain:
      '(1) Mode menulis file biner adalah "wb". (2) Untuk 32-bit signed two\'s complement big-endian: 2³² + (-378642069) = 4294967296 - 378642069 = 3916325227 = 0xE96E616B -> b"\\xE9\\x6E\\x61\\x6B" (catatan dosen: 0x6E 0x61 0x6B adalah ASCII "nak", sehingga 0xE9 0x6E 0x61 0x6B = "énak").',
  },
  {
    id: 'uas-2025-2026-q4',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 4',
    points: 2.5,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt:
      'Which statement is true?\n\nA. Every instance of a subclass is also an instance of its superclass.\nB. Python does not allow multiple inheritance.\nC. The general classes inherit the properties and methods from the specialized class.\nD. Polymorphism means that an object of a superclass can be passed to a parameter of a subclass type.',
    options: ['a. B', 'b. D', 'c. A', 'd. C'],
    answer: 2,
    explain:
      'Hanya pernyataan A yang benar (hubungan is-a). Python mendukung multiple inheritance (B salah); specialized class mewarisi general class, bukan sebaliknya (C salah); dan objek subclass yang dapat dipakai sebagai tipe superclass, bukan sebaliknya (D salah).',
  },
  {
    id: 'uas-2025-2026-q5',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 5',
    points: 2.5,
    type: 'single',
    topicId: 'string',
    prompt: 'What is the type of "1234"?',
    options: ['a. str', 'b. number', 'c. float', 'd. int'],
    answer: 0,
    explain: 'Nilai yang diapit tanda kutip ("1234") bertipe str.',
  },
  {
    id: 'uas-2025-2026-q6',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 6',
    points: 2.5,
    type: 'single',
    topicId: 'oop-operator-overloading',
    prompt: 'The expression\n\na % b\n\nwill be mapped to ......................',
    options: [
      'a. a.__mod__(self,b)',
      'b. __mod__(a,b)',
      'c. a.__mod__(b)',
      'd. a.mod(b)',
    ],
    answer: 2,
    explain:
      'Ekspresi a % b dipetakan oleh Python ke pemanggilan method a.__mod__(b).',
  },
  {
    id: 'uas-2025-2026-q7',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 7',
    points: 2.5,
    type: 'single',
    topicId: 'list',
    diagramId: 'uas-2025-q7-memory',
    prompt:
      'Consider the following Python assignments:\n\nx = 5\ny = 18\ny = x\n\nNote that a variable in Python contains the reference to an object, not the object itself.\nThe final situation can be depicted by the memory model:',
    options: ['a. (A)', 'b. (B)', 'c. (C)', 'd. (D)'],
    answer: 0,
    explain:
      'Assignment y = x menyalin referensi objek yang ditunjuk x ke variabel y, sehingga baik x maupun y menunjuk langsung ke objek integer 5 (bukan y menunjuk ke variabel x) -> diagram (A).',
  },
  {
    id: 'uas-2025-2026-q8',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 8',
    points: 5,
    type: 'fill',
    topicId: 'oop-class-subclass',
    prompt:
      'Given a definition of class Rectangle, complete the definition of class Square as a subclass of Rectangle, so that the output printed by the function print in the function main() match exactly as stated in the comments.\n\nNote that a square is a rectangle where its width is equal to its height. Use the properties of inheritance. Square does not need a new instance variable edge, because it already inherits __width and __height from Rectangle. You are not allowed to add new methods, functions, or variables.',
    code: `class Rectangle(object):
    def __init__(self, width = 1, height = 1):
        self.__width = width
        self.__height = height
    def getWidth(self):
        return self.__width
    def setWidth(self, width):
        self.__width = width
    def getHeight(self):
        return self.__height
    def setHeight(self, height):
        self.__height = height
    def getArea(self):
        return self.__width * self.__height
    def __str__(self):
        return f"Rectangle(width={self.__width},height={self.__height})"

class Square(..........(1).........): # 1 point
    def __init__(self, edge = 2, color = "blue"):
        super()............(2)............ # 2 points
        self.__color = color
    def setEdge(self, edge):
        self.setWidth(edge)
        self.setHeight(edge)
    def __str__(self):
        return .................(3)................. # 2 points

def main():
    sq1 = Square()
    print(sq1) # Square(edge=2,color=blue,area=4)
    sq2 = Square(5,'red')
    print(sq2) # Square(edge=5,color=red,area=25)
    print(sq2.getHeight()) # 5
    sq2.setEdge(12)
    print(sq2) # Square(edge=12,color=red,area=144)
    print(isinstance(sq2,Rectangle)) # True
    print(isinstance(sq1,object)) # True

if __name__ == "__main__":
    main()`,
    blanks: [
      { id: 'b1', label: '(1) # 1 point', answers: ['Rectangle'], displayAnswer: 'Rectangle' },
      { id: 'b2', label: '(2) # 2 points', answers: ['.__init__(edge, edge)', '.__init__(edge,edge)', '__init__(edge, edge)', '__init__(edge,edge)'], displayAnswer: '.__init__(edge, edge)' },
      {
        id: 'b3',
        label: '(3) # 2 points',
        answers: [
          'f"Square(edge={self.getWidth()},color={self.__color},area={self.getArea()})"',
          'f"Square(edge={self.getHeight()},color={self.__color},area={self.getArea()})"',
        ],
        displayAnswer: 'f"Square(edge={self.getWidth()},color={self.__color},area={self.getArea()})"',
      },
    ],
    explain:
      'Sesuai koreksi dosen di PDF: (1) Rectangle, (2) .__init__(edge, edge), (3) f"Square(edge={self.getWidth()},color={self.__color},area={self.getArea()})". Jangan akses self.__width secara langsung dari subclass karena sudah di-mangle menjadi _Rectangle__width!',
  },
  {
    id: 'uas-2025-2026-q9',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 9',
    points: 2.5,
    type: 'single',
    topicId: 'iterasi',
    prompt: 'Find the value printed by the following program.',
    code: `r = range(6,100,5)
ri = iter(r)
print(next(ri))`,
    options: ['a. 11', 'b. 6', 'c. 5', 'd. 100'],
    answer: 1,
    explain:
      'Elemen pertama dari range(6, 100, 5) adalah 6, sehingga next(ri) pertama mengembalikan 6.',
  },
  {
    id: 'uas-2025-2026-q10',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 10',
    points: 2.5,
    type: 'single',
    topicId: 'function',
    prompt: 'Rewrite the following program using lambda.',
    code: `def abc(x,y):
    result = x**2 + y**3
    return result`,
    options: [
      'a. abc = lambda x,y: x**2 + y**3',
      'b. abc = lambda x,y: return x**2 + y**3',
      'c. abc(x,y) = lambda: x**2 + y**3',
      'd. def abc = lambda (x,y): x**2 + y**3',
    ],
    answer: 0,
    explain:
      'Sintaks lambda Python adalah lambda parameter: ekspresi (tanpa kata kunci return maupun def).',
  },
  {
    id: 'uas-2025-2026-q11',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 11',
    points: 2.5,
    type: 'single',
    topicId: 'rekursif',
    prompt:
      'Define a recursive function rf that takes a list containing integers and other values and returns the total of all the integers. The list can be nested. If the list is empty, rf returns 0.\n\nExamples:',
    code: `>>> rf([])
0
>>> rf([[3],['hi',5],[[[-2]]],9,[[2,-3]],7.5]) #3 + 5 + (-2) + 9 + 2 + (-3)
14`,
    options: [
      'a.\ndef rf(lst):\n    if lst == []:\n        return 0\n    elif type(lst[0]) == int:\n        return lst[0] + rf(lst[1:])\n    elif type(lst[0]) == list:\n        return rf(lst[0]) + rf(lst[1:])\n    else:\n        return rf(lst[1:])',
      'b.\ndef rf(lst):\n    if lst == []:\n        return lst\n    elif type(lst[0]) == int:\n        return lst[0] + rf(lst[1:])\n    else:\n        return rf(lst[1:])',
      'c.\ndef rf(lst):\n    if lst == []:\n        return 0\n    elif type(lst[0]) == int:\n        return lst[0] + lst[1:]\n    elif type(lst[0]) == list:\n        return rf(lst[0]) + rf(lst[1:])\n    else:\n        return rf(lst[1:])',
      'd.\ndef rf(lst):\n    if lst == []:\n        return 0\n    elif type(lst[0]) == int:\n        return lst[0] + rf(lst[1:])\n    elif type(lst[0]) == list:\n        return list(lst[0]) + rf(lst[1:])\n    else:\n        return rf(lst[1:])',
    ],
    answer: 0,
    explain:
      'Opsi (a) tepat menangani list kosong (return 0), elemen int (lst[0] + rf(lst[1:])), elemen nested list (rf(lst[0]) + rf(lst[1:])), dan tipe lain seperti str/float diabaikan (rf(lst[1:])).',
  },
  {
    id: 'uas-2025-2026-q12',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 12',
    points: 2.5,
    type: 'single',
    topicId: 'if-else',
    prompt:
      'The ability to analyze and look for a repeating behavior is a part of computational thinking known as ................',
    options: [
      'a. algorithm',
      'b. abstraction',
      'c. decomposition',
      'd. pattern recognition',
    ],
    answer: 3,
    explain:
      'Mengenali pola atau perilaku berulang dalam computational thinking disebut pattern recognition.',
  },
  {
    id: 'uas-2025-2026-q13',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 13',
    points: 5,
    type: 'fill',
    topicId: 'gui-event-driven',
    diagramId: 'uas-2025-q13-sumapp',
    prompt:
      'Lengkapi program berikut sehingga menampilkan jumlah (sum) dari daftar bilangan bulat yang dipisahkan dengan tanda koma (,) ketika tombol Enter ditekan pada keyboard.\n\nSebagai catatan, tampilan berikut adalah GUI yang dijalankan pada Mac OS. Tampilan pada Windows akan sedikit berbeda. Anda cukup perhatikan fungsionalitas widget utamanya saja (Entry & Label).\n\nLengkapi kode berikut sehingga memberikan GUI seperti di atas:\nPetunjuk: gunakan komponen tk.Entry, method get(), method split(), fungsi sum(), dan event "<Return>" untuk tombol Enter pada keyboard.',
    code: `import tkinter as tk

class SumApp(tk.Frame):

    def __init__(self, master = None):

        super().__init__(master)

        self.pack()

        self.label = tk.Label(self, text="Masukkan daftar angka dipisah koma:")

        self.label.pack()

        self.input = _______(1)_________(self)   # (1 poin) Entry untuk input angka

        self.input.pack()

        self.master.bind(_______(2)_________, self.process)   # (1 poin)


    def process(self, event):

        text = self.input.________(3)__________()   # (1 poin) ambil isi Entry

        nums = [int(x) for x in text._______(4)_________(",")]   # (1 poin)

        total = _____(5)__________(nums)   # (1 poin)

        self.label["text"] = f"Sum = {total}"


myapp = SumApp()

myapp.master.geometry("300x80")

myapp.master.mainloop()`,
    blanks: [
      { id: 'b1', label: '(1)', answers: ['tk.Entry'], displayAnswer: 'tk.Entry' },
      { id: 'b2', label: '(2)', answers: ['"<Return>"', "'<Return>'"], displayAnswer: '"<Return>"' },
      { id: 'b3', label: '(3)', answers: ['get', '.get()', 'get()'], displayAnswer: 'get' },
      { id: 'b4', label: '(4)', answers: ['split'], displayAnswer: 'split' },
      { id: 'b5', label: '(5)', answers: ['sum', 'sum(nums)'], displayAnswer: 'sum' },
    ],
    explain:
      '(1) tk.Entry membuat kotak input; (2) "<Return>" menangkap tombol Enter; (3) get mengambil isi Entry; (4) split memecah string berdasarkan koma; (5) sum menghitung jumlah seluruh bilangan di list nums.',
  },
  {
    id: 'uas-2025-2026-q14',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 14',
    points: 2.5,
    type: 'single',
    topicId: 'oop-constructor',
    prompt: 'Find the output printed by this program:',
    code: `class A:
    def __init__(self, i = 0):
        self.i = i
class B(A):
    def __init__(self, j = 0):
        super().__init__(9)
        self.j = j
def main():
    b = B(25)
    print(b.i, b.j)
main()`,
    options: ['a. 9 25', 'b. 25 9', 'c. 0 25', 'd. 9 0'],
    answer: 0,
    explain:
      'B(25) memanggil super().__init__(9) sehingga b.i = 9, lalu self.j = 25. Output: 9 25.',
  },
  {
    id: 'uas-2025-2026-q15',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 15',
    points: 2.5,
    type: 'single',
    topicId: 'iterasi',
    prompt: 'Find the value printed by the following program:',
    code: `r = range(6,50,5)
ri = iter(r)
x = list(ri)[-1]
print(list(ri))`,
    options: [
      'a. ()',
      'b. []',
      'c. [6, 11, 16, 21, 26, 31, 36, 41]',
      'd. [6, 11, 16, 21, 26, 31, 36, 41, 46]',
    ],
    answer: 1,
    explain:
      'Iterator ri hanya dapat dikonsumsi sekali. Saat list(ri) dipanggil pada baris 3, seluruh elemennya sudah habis, sehingga pemanggilan list(ri) berikutnya menghasilkan [].',
  },
  {
    id: 'uas-2025-2026-q16',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 16',
    points: 2.5,
    type: 'single',
    topicId: 'oop-class-subclass',
    prompt:
      "Which expresion evaluates to true?\n\nA. isinstance(float('3.0'),str)\nB. isinstance(float('3.0'),int)\nC. isinstance(float('3.0'),object)\nD. isinstance(float('3.0'),float)",
    options: [
      'a. A, C, and D',
      'b. A and B',
      'c. C and D',
      'd. A, B, C, and D',
    ],
    answer: 2,
    explain:
      "float('3.0') menghasilkan 3.0 bertipe float (D benar), dan semua tipe di Python adalah turunan dari object (C benar).",
  },
  {
    id: 'uas-2025-2026-q17',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 17',
    points: 2.5,
    type: 'single',
    topicId: 'if-else',
    prompt:
      'Complete the definition of the following function so that it will return the sum of its arguments which are integer or floating-point numbers.\n\nExamples of usage:\n>>> add_many()\n0\n>>> add_many(-12, 1, 2.0, 3, \'56\', 7, -7.5, \'123\')\n-6.5',
    code: `def add_many(*args):
    total = 0
    for elem in args:
        match .......:
            case ................:
                total += x
    return total`,
    options: [
      'a.\ndef add_many(*args):\n    total = 0\n    for elem in args:\n        match elem:\n            case int|float(x):\n                total += x\n    return total',
      'b.\ndef add_many(*args):\n    total = 0\n    for elem in *args:\n        match elem:\n            case int(x), float(x):\n                total += x\n    return total',
      'c.\ndef add_many(*args):\n    total = 0\n    for elem in args:\n        match elem:\n            case int(x)|float(x):\n                total += x\n    return total',
      'd.\ndef add_many(*args):\n    total = 0\n    for elem in args:\n        match x:\n            case int(x)|float(x):\n                total += x\n    return total',
    ],
    answer: 2,
    explain:
      'Structural pattern matching Python 3.10+ mensyaratkan setiap alternatif pada OR-pattern (|) mengikat variabel yang sama: match elem: case int(x)|float(x):.',
  },
  {
    id: 'uas-2025-2026-q18',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 18',
    points: 10,
    type: 'fill',
    topicId: 'oop-operator-overloading',
    prompt:
      'Complete this program (Line 0) and find its printed output (Line 1, Line 2, Line 3, Line 4, Line 5). Pay attention to the operator overloading.',
    code: `import math

class Vector(object):
    def __init__(self, param1 = 1, param2 = 0, param3 = 1):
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
        return ............................. # Line 0 (5 pts)

v1 = Vector()
v2 = Vector(7,-8,9)
result = v2*v1   #operator * is commutative

print(result)                    # Line 1 (score: 1 pts)
print(v2*5)                      # Line 2 (1 pts)
print(isinstance(v1*v1,Vector))  # Line 3 (1 pts)
print(v2*'Depok')                # Line 4 (1 pts)
print(len(Vector(3,0,4)))        # Line 5 (1 pts)`,
    blanks: [
      { id: 'l0', label: 'Line 0 (5 pts)', answers: ['self.__mul__(param)', 'self*param'], displayAnswer: 'self.__mul__(param)' },
      { id: 'l1', label: 'Line 1 (1 pt)', answers: ['16'], displayAnswer: '16' },
      { id: 'l2', label: 'Line 2 (1 pt)', answers: ['<35,-40,45>'], displayAnswer: '<35,-40,45>' },
      { id: 'l3', label: 'Line 3 (1 pt)', answers: ['False'], displayAnswer: 'False' },
      { id: 'l4', label: 'Line 4 (1 pt)', answers: ['<7,-8,9>'], displayAnswer: '<7,-8,9>' },
      { id: 'l5', label: 'Line 5 (1 pt)', answers: ['5'], displayAnswer: '5' },
    ],
    explain:
      'Line 0: self.__mul__(param). Line 1: v2*v1 = 7*1 + (-8)*0 + 9*1 = 16. Line 2: <35,-40,45>. Line 3: v1*v1 mengembalikan int (2), bukan Vector -> False. Line 4: \'Depok\' masuk else -> return self -> <7,-8,9>. Line 5: int(sqrt(9+0+16)) = 5.',
  },
  {
    id: 'uas-2025-2026-q19',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 19',
    points: 2.5,
    type: 'single',
    topicId: 'exception-handling',
    prompt:
      'Consider the following program:\nIf the user gives as input the string 235 for dividend and the string zero for divisor, what will happen?',
    code: `try:
    dividend = float(input("Provide a dividend to divide:"))
    divisor = float(input("Provide a divisor to divide by:"))
    result = dividend/divisor
    print(f"{dividend:.2f} divided by {divisor:.2f} gives {result:.2f}")
except ZeroDivisionError:
    print("Divide by 0 error")
except ValueError:
    print("Value error, could not convert to a float")`,
    options: [
      'a. ValueError',
      'b. InputError',
      'c. ZeroDivisionError',
      'd. No exception',
    ],
    answer: 0,
    explain:
      'float("zero") gagal mengonversi string huruf menjadi float sehingga membangkitkan ValueError.',
  },
  {
    id: 'uas-2025-2026-q20',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 20',
    points: 2.5,
    type: 'single',
    topicId: 'tuple',
    prompt: 'The output printed by the following program fragment is ……………….',
    code: `a = 25
b = 75
(a,b) = b,a

print(b, a)`,
    options: ['a. 75 25', 'b. Error', 'c. 25 75', 'd. 75 75'],
    answer: 2,
    explain:
      'Tuple unpacking (a, b) = b, a menukar nilai sehingga a = 75 dan b = 25. Kemudian print(b, a) mencetak b dulu baru a -> 25 75.',
  },
  {
    id: 'uas-2025-2026-q21',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 21',
    points: 2.5,
    type: 'single',
    topicId: 'oop-overriding',
    prompt: 'Find the output printed by this program:',
    code: `class Student(object):
    def __str__(self):
        return "Student"
    def printStudent(self):
        print(self.__str__())
class GraduateStudent(Student):
    def __str__(self):
        return "Graduate Student"

g = GraduateStudent()
g.printStudent()`,
    options: ['a. Error', 'b. Student', 'c. Graduate Student', 'd. g.Student'],
    answer: 2,
    explain:
      'Polymorphism (dynamic dispatch): meski printStudent() didefinisikan di Student, self merujuk pada objek GraduateStudent sehingga self.__str__() memanggil GraduateStudent.__str__() -> "Graduate Student".',
  },
  {
    id: 'uas-2025-2026-q22',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 22',
    points: 2.5,
    type: 'single',
    topicId: 'if-else',
    prompt:
      'Consider the following function definition:\nWhat is the value returned by the following call?\n\n`adds(-12, 1, 2.0, 3, \'56\', 7, -7.5, \'-123\', 6)`',
    code: `def adds(*args):
    total = 0
    for elem in args:
        match elem:
            case int(x) if x>0:
                total += x
            case str(x):
                total += int(x)
    return total`,
    options: ['a. -50', 'b. -67.5', 'c. 57', 'd. 61.5'],
    answer: 0,
    explain:
      'int positif: 1 + 3 + 7 + 6 = 17 (-12 dilewati karena tidak > 0; 2.0 dan -7.5 adalah float sehingga dilewati). str dikonversi ke int: 56 + (-123) = -67. Total = 17 + (-67) = -50.',
  },
  {
    id: 'uas-2025-2026-q23',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 23',
    points: 2.5,
    type: 'single',
    topicId: 'function',
    prompt:
      'Perhatikan definisi sebuah higher order function foldl (fold left) berikut yang melakukan proses akumulasi elemen-elemen pada sebuah iterable dimulai dari elemen paling kiri. Fungsi foldl memiliki 3 buah argumen:\n1. func: sebuah fungsi biner; dapat diisi dengan ekspresi lambda\n2. acc: sebuah nilai awal dalam proses akumulasi, biasanya 0, 1, "", atau [ ]; selanjutnya berlaku sebagai accumulator\n3. iterable: sebuah objek yang bisa diiterasi (misal: string, list, tuple)\n\nFold disebut higher order function karena memerlukan parameter berupa function.\nExample:\nfoldl (⊗, a, [1,2,3,4,5]) is equal to ((((a ⊗ 1) ⊗ 2) ⊗ 3) ⊗ 4) ⊗ 5\n\nDefinisikan ekspresi lambda untuk mengisi argumen func sehingga foldl melakukan konversi dari suatu string octal (bilangan berbasis 8) ke desimal (integer).',
    code: `def foldl(func, acc, iterable):
    for element in iterable:
        acc = func(acc, element)
    return acc

>>> foldl(______________________________________________, 0, '7253')
3755`,
    options: [
      'a. lambda acc, x: 8**int(x) + acc',
      'b. lambda acc, x: (acc * 8) + int(x)',
      'c. lambda x, acc: (int(x) + acc) * 8',
      'd. lambda x, acc: (acc * int(x)) + 8',
    ],
    answer: 1,
    explain:
      'Perhatikan urutan parameter func(acc, element). Dengan skema Horner untuk basis 8: acc = (acc * 8) + int(x). Cek \'7253\': 0->7->58->469->3755.',
  },
  {
    id: 'uas-2025-2026-q24',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 24',
    points: 2.5,
    type: 'single',
    topicId: 'string',
    prompt:
      'The target in an assignment can list two or more variables separated by commas. For example:\na, b, c = x\nThis statement requires x to be an iterable with exactly three items, and binds a to the first item, b to the second, and c to the third. This kind of assignment is known as an unpacking assignment.\n\nExactly one of the multiple targets of an unpacking assignment may be preceded by *. That starred target is bound to a list of all items, if any, that were not assigned to other targets. For example:\nx = [1,2,3]\na,*b = x\nthen the value of a is 1 and the value of b is [2,3].\n\nGiven the assignment:\n`a,b,c,*d,e,f = \'fasilkomUI\'`\n\nWhat is the value of d?',
    options: [
      "a. 'ilkom'",
      "b. 'i'",
      "c. ['i', 'l', 'k', 'o', 'm']",
      "d. ['i']",
    ],
    answer: 2,
    explain:
      'a=\'f\', b=\'a\', c=\'s\', e=\'U\', f=\'I\'. Sisa karakter di tengah ditangkap oleh *d sebagai sebuah list: [\'i\', \'l\', \'k\', \'o\', \'m\'].',
  },
  {
    id: 'uas-2025-2026-q25',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 25',
    points: 10,
    type: 'essay',
    topicId: 'iterasi',
    prompt:
      'Dalam Python, polymorphism dapat direalisasikan dengan:\n- Method overriding (class anak membuat definisi yang berbeda untuk methods dari class induk).\n- Operator overloading (kelakuan operator diubah sesuai dengan keperluan class baru).\n- Duck-typing (kelakuan atau fungsi lebih penting dari pada type).\n\nLengkapi definisi class OddSquareRange. Object dari kelas ini berkelakuan seperti range tetapi unsur-unsur gasalnya dikuadratkan. Anda perlu definisikan tiga buah method. Perhatikan output yang harus dihasilkan main().',
    code: `def print_object(iterable_object):
    print( list(iterable_object) )

class OddSquareRange(object):
    def __init__(self, start, end):
        self.start = start
        self.end = end

    def __len__(self):          # 2 poin
        ???

    def __iter__(self):         # 3 poin
        ???

    def __next__(self):         # 5 poin
        ???

def main():
    my_tuple = (2,3,4,5,6,7,8,9)
    print_object(my_tuple)            #[2, 3, 4, 5, 6, 7, 8, 9]

    my_string = "ilkom"
    print_object(my_string)           #['i', 'l', 'k', 'o', 'm']

    my_range = range(10)
    print_object(my_range)            #[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
    print(len(my_range))              #10

    my_square_range = OddSquareRange(10, 16)
    print_object(my_square_range)     #[10, 121, 12, 169, 14, 225]
    print(len(my_square_range))       #6

if __name__ == '__main__':
    main()`,
    modelSolution: `class OddSquareRange(object):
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
      '__len__ (2 poin): mengembalikan self.end - self.start (atau max(0, self.end - self.start))',
      '__iter__ (3 poin): menginisialisasi pointer/cursor ke self.start dan mengembalikan self',
      '__next__ (5 poin): membangkitkan StopIteration saat cursor mencapai self.end, menaikkan cursor 1, serta mengembalikan kuadrat jika ganjil dan nilai asli jika genap',
    ],
    explain:
      'Protokol iterator Python membutuhkan __iter__ (inisialisasi state iterasi dan return self) dan __next__ (raise StopIteration saat selesai). Untuk OddSquareRange(10, 16): 10, 11²=121, 12, 13²=169, 14, 15²=225.',
  },
  {
    id: 'uas-2025-2026-q26',
    paperId: 'uas-2025-2026',
    numberLabel: 'Soal 26',
    points: 2.5,
    type: 'single',
    topicId: 'files-binary',
    prompt: 'Which kind of computer memory is volatile?',
    options: [
      'a. cloud storage',
      'b. secondary memory',
      'c. flashdisk',
      'd. main memory',
    ],
    answer: 3,
    explain:
      'Main memory (RAM) bersifat volatile — datanya hilang ketika daya listrik dimatikan, berbeda dengan secondary memory, flashdisk, dan cloud storage yang non-volatile.',
  },
];
