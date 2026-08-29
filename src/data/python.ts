import type { PythonChoice, PythonProblem } from "../types";

/**
 * 计算机二级 Python 语言程序设计（NCRE 科目代码 66）训练题库
 * 选择题 40 分：公共基础知识 10 分 + Python 语言 30 分
 */
export const PYTHON_CHOICES: PythonChoice[] = [
  // ============ 公共基础知识（数据结构 / 软件工程 / 数据库） ============
  {
    id: "pub1",
    cat: "公共基础",
    public: true,
    q: "栈是一种特殊的线性表，其插入与删除运算只能在一端进行，这种运算特性称为（　）。",
    options: ["先进先出", "后进先出", "随机存取", "只能删除不能插入"],
    ans: 1,
    explain: "栈（stack）只允许在栈顶进行插入（压栈）和删除（弹栈）操作，后进者先出，即后进先出（LIFO）。",
  },
  {
    id: "pub2",
    cat: "公共基础",
    public: true,
    q: "队列是一种线性表，其元素进出的原则是（　）。",
    options: ["后进先出", "先进后出", "先进先出", "可随机存取"],
    ans: 2,
    explain: "队列（queue）只允许在一端（队尾）插入、另一端（队头）删除，先进先出（FIFO）。",
  },
  {
    id: "pub3",
    cat: "公共基础",
    public: true,
    q: "在栈中，进行插入操作称为（　），进行删除操作称为（　）。",
    options: ["进栈、退栈", "退栈、进栈", "入队、出队", "压栈、进栈"],
    ans: 0,
    explain: "栈的插入运算称为进栈（压栈），删除运算称为退栈（弹栈）。",
  },
  {
    id: "pub4",
    cat: "公共基础",
    public: true,
    q: "设循环队列的容量为 50，队头指针 front=26，队尾指针 rear=39（约定 rear 指向队尾元素的下一个位置），则队列中的元素个数为（　）。",
    options: ["13", "14", "25", "24"],
    ans: 0,
    explain: "循环队列长度 = (rear - front + 容量) % 容量 = (39 - 26 + 50) % 50 = 63 % 50 = 13。",
  },
  {
    id: "pub5",
    cat: "公共基础",
    public: true,
    q: "某二叉树共有 7 个结点，其中叶子结点有 2 个，则该二叉树中度为 1 的结点个数为（　）。",
    options: ["3", "4", "5", "无法确定"],
    ans: 1,
    explain: "二叉树性质：叶子数 n0 = 度为2的结点数 n2 + 1。n0=2 则 n2=1，总结点数 7 = n0 + n1 + n2，故 n1 = 7 - 2 - 1 = 4。",
  },
  {
    id: "pub6",
    cat: "公共基础",
    public: true,
    q: "对二叉树进行中序遍历，其访问结点的顺序是（　）。",
    options: ["根结点、左子树、右子树", "左子树、根结点、右子树", "左子树、右子树、根结点", "按层从左到右"],
    ans: 1,
    explain: "中序遍历的顺序是左子树→根结点→右子树；先序遍历为根左右，后序遍历为左右根。",
  },
  {
    id: "pub7",
    cat: "公共基础",
    public: true,
    q: "对长度为 n 的有序线性表进行二分查找，其前提条件是（　）。",
    options: ["线性表采用顺序存储结构", "线性表采用链式存储结构", "表中元素按无序排列", "表中元素必须互不相同"],
    ans: 0,
    explain: "二分查找要求线性表有序，且采用顺序存储（可随机访问中间元素）；链式存储无法直接定位中间元素。",
  },
  {
    id: "pub8",
    cat: "公共基础",
    public: true,
    q: "在最坏情况下，冒泡排序的时间复杂度为（　）。",
    options: ["O(n)", "O(n log₂n)", "O(n²)", "O(log₂n)"],
    ans: 2,
    explain: "冒泡排序最坏情况（逆序）需比较 n(n-1)/2 次，时间复杂度为 O(n²)。",
  },
  {
    id: "pub9",
    cat: "公共基础",
    public: true,
    q: "快速排序在平均情况下的时间复杂度为（　）。",
    options: ["O(n²)", "O(n log₂n)", "O(n)", "O(log₂n)"],
    ans: 1,
    explain: "快速排序平均时间复杂度 O(n log₂n)，最坏情况 O(n²)。",
  },
  {
    id: "pub10",
    cat: "公共基础",
    public: true,
    q: "链式存储结构中，各结点在内存中的存储位置（　）。",
    options: ["一定连续", "不一定连续，通过指针链接", "必须按关键字有序", "只能存放在同一块连续区域"],
    ans: 1,
    explain: "链表结点在内存中不要求连续存放，通过指针域把逻辑上相邻的结点链接起来。",
  },
  {
    id: "pub11",
    cat: "公共基础",
    public: true,
    q: "结构化程序设计方法规定的三种基本控制结构是（　）。",
    options: ["顺序、选择、循环", "分支、跳转、返回", "输入、处理、输出", "主程序、子程序、函数"],
    ans: 0,
    explain: "结构化程序设计只使用顺序结构、选择结构（if）和循环结构（while/for）三种基本控制结构。",
  },
  {
    id: "pub12",
    cat: "公共基础",
    public: true,
    q: "黑盒测试方法主要依据程序的（　）来设计测试用例。",
    options: ["内部逻辑结构", "功能需求说明", "数据流图", "程序流程图"],
    ans: 1,
    explain: "黑盒测试（功能测试）不考虑内部实现，仅根据规格说明检查功能是否符合需求；白盒测试才关注内部逻辑。",
  },
  {
    id: "pub13",
    cat: "公共基础",
    public: true,
    q: "数据库系统的三级模式结构中，描述数据库中全部数据的整体逻辑结构的是（　）。",
    options: ["外模式", "概念模式", "内模式", "子模式"],
    ans: 1,
    explain: "三级模式：外模式（用户视图）、概念模式（整体逻辑结构）、内模式（物理存储结构）。",
  },
  {
    id: "pub14",
    cat: "公共基础",
    public: true,
    q: "在关系数据库中，从表中选出满足条件的元组（记录）的运算称为（　）。",
    options: ["选择", "投影", "连接", "并"],
    ans: 0,
    explain: "选择是选取符合条件的行（元组）；投影是选取某些列（属性）；连接是按条件合并两个关系。",
  },
  {
    id: "pub15",
    cat: "公共基础",
    public: true,
    q: "在面向对象方法中，将对象的属性和操作结合成一个独立单元，并尽可能隐藏内部细节，这称为（　）。",
    options: ["继承", "多态", "封装", "抽象"],
    ans: 2,
    explain: "封装把对象的属性和方法结合成整体并对外隐藏实现细节；继承与多态是面向对象的另外两大特征。",
  },
  {
    id: "pub16",
    cat: "公共基础",
    public: true,
    q: "软件生命周期中，确定软件系统必须做什么、明确用户需求的阶段是（　）。",
    options: ["可行性研究", "需求分析", "概要设计", "编码"],
    ans: 1,
    explain: "需求分析阶段的任务是确定系统要做什么，产生需求规格说明书；设计阶段才决定怎么做。",
  },

  // ============ Python 基本语法元素 ============
  {
    id: "py1",
    cat: "基本语法元素",
    q: "Python 语言中表示代码块（语句组）的方式是（　）。",
    options: ["使用花括号 {}", "使用缩进", "使用 begin/end", "使用中括号 []"],
    ans: 1,
    explain: "Python 用缩进表示代码块的归属关系，同一代码块内的语句缩进必须一致。",
  },
  {
    id: "py2",
    cat: "基本语法元素",
    q: "下列选项中，可以作为 Python 合法变量名的是（　）。",
    options: ["2a", "my name", "for", "_num"],
    ans: 3,
    explain: "变量名只能由字母、数字、下划线组成且不能以数字开头；不能使用保留字（for）；不能包含空格。",
  },
  {
    id: "py3",
    cat: "基本语法元素",
    q: "下列选项中属于 Python 保留字（关键字）的是（　）。",
    options: ["print", "type", "and", "len"],
    ans: 2,
    explain: "and 是逻辑与保留字；print、type、len 都是内置函数而非保留字。",
  },
  {
    id: "py4",
    cat: "基本语法元素",
    q: "Python 单行注释使用的符号是（　）。",
    options: ["//", "/*", "#", "--"],
    ans: 2,
    explain: "Python 使用 # 表示单行注释，三引号 ''' 或 \"\"\" 用于多行字符串（可作多行注释）。",
  },
  {
    id: "py5",
    cat: "基本语法元素",
    q: "表达式 7 // 2 的运算结果是（　）。",
    options: ["3.5", "3", "4", "1"],
    ans: 1,
    explain: "// 是整除运算，只保留商的整数部分，7 // 2 = 3；/ 才是浮点除法得 3.5。",
  },
  {
    id: "py6",
    cat: "基本语法元素",
    q: "表达式 2 ** 3 的运算结果是（　）。",
    options: ["6", "8", "9", "2.3"],
    ans: 1,
    explain: "** 是幂运算，2 ** 3 = 2 的 3 次方 = 8。",
  },
  {
    id: "py7",
    cat: "基本语法元素",
    q: "表达式 17 % 5 的运算结果是（　）。",
    options: ["3", "2", "5", "3.4"],
    ans: 1,
    explain: "% 是取余（求模）运算，17 = 5×3 + 2，余数为 2。",
  },
  {
    id: "py8",
    cat: "基本语法元素",
    q: "执行以下代码后，x 的值是（　）。\nx = 1\nx += 2",
    options: ["1", "2", "3", "4"],
    ans: 2,
    explain: "x += 2 等价于 x = x + 2 = 1 + 2 = 3。",
  },

  // ============ 基本数据类型 ============
  {
    id: "py9",
    cat: "基本数据类型",
    q: "type(3.14) 的返回值是（　）。",
    options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'complex'>"],
    ans: 1,
    explain: "3.14 带小数，属于浮点类型 float。",
  },
  {
    id: "py10",
    cat: "基本数据类型",
    q: "执行 print(\"Python\"[0])，输出结果是（　）。",
    options: ["P", "y", "o", "n"],
    ans: 0,
    explain: "字符串下标从 0 开始，\"Python\"[0] 取第一个字符 'P'。",
  },
  {
    id: "py11",
    cat: "基本数据类型",
    q: "执行 print(\"abcdef\"[1:3])，输出结果是（　）。",
    options: ["ab", "bc", "bcd", "abc"],
    ans: 1,
    explain: "切片 [1:3] 取下标 1 到 2 的字符（左闭右开），即 'b'、'c' → \"bc\"。",
  },
  {
    id: "py12",
    cat: "基本数据类型",
    q: "len(\"Hello\") 的返回值是（　）。",
    options: ["4", "5", "6", "报错"],
    ans: 1,
    explain: "len() 返回字符串长度，\"Hello\" 有 5 个字符。",
  },
  {
    id: "py13",
    cat: "基本数据类型",
    q: "执行 print(int(\"12\") + 3)，输出结果是（　）。",
    options: ["123", "15", "报错", "12.0"],
    ans: 1,
    explain: "int(\"12\") 把字符串转为整数 12，12 + 3 = 15。",
  },
  {
    id: "py14",
    cat: "基本数据类型",
    q: "float(3) 的返回值是（　）。",
    options: ["3", "3.0", "'3'", "报错"],
    ans: 1,
    explain: "float(3) 将整数 3 转换为浮点数 3.0。",
  },
  {
    id: "py15",
    cat: "基本数据类型",
    q: "执行 print(\"{0}和{1}\".format(\"酸\",\"碱\"))，输出结果是（　）。",
    options: ["0和1", "酸和碱", "{0}和{1}", "报错"],
    ans: 1,
    explain: "format 中 {0}、{1} 按顺序填入对应参数，结果为\"酸和碱\"。",
  },
  {
    id: "py16",
    cat: "基本数据类型",
    q: "对于复数 c = 1 + 2j，c.real 和 c.imag 的值分别是（　）。",
    options: ["1 和 2", "2 和 1", "1.0 和 2.0", "2j 和 1j"],
    ans: 0,
    explain: "复数通过 real（实部）和 imag（虚部）访问，c.real = 1，c.imag = 2。",
  },

  // ============ 程序控制结构 ============
  {
    id: "py17",
    cat: "程序控制结构",
    q: "range(5) 生成的数据序列是（　）。",
    options: ["1,2,3,4,5", "0,1,2,3,4", "1,2,3,4", "0,1,2,3,4,5"],
    ans: 1,
    explain: "range(n) 生成 0 到 n-1 的整数序列，range(5) → 0,1,2,3,4。",
  },
  {
    id: "py18",
    cat: "程序控制结构",
    q: "range(1, 10, 2) 生成的序列是（　）。",
    options: ["1,3,5,7,9", "1,2,3,4,5", "1,3,5,7,9,10", "2,4,6,8"],
    ans: 0,
    explain: "range(start, stop, step) 左闭右开，从 1 开始步长 2 且小于 10：1,3,5,7,9。",
  },
  {
    id: "py19",
    cat: "程序控制结构",
    q: "执行以下代码，输出结果是（　）。\nfor i in range(3):\n    print(i, end=\" \")",
    options: ["1 2 3", "0 1 2", "0 1 2 3", "1 2"],
    ans: 1,
    explain: "range(3) 依次取 0,1,2，end=\" \" 使输出不换行，结果为 \"0 1 2\"。",
  },
  {
    id: "py20",
    cat: "程序控制结构",
    q: "在循环体中执行（　）语句可以立即结束当前整个循环。",
    options: ["continue", "break", "pass", "exit"],
    ans: 1,
    explain: "break 立即终止整个循环；continue 跳过本次循环进入下一次；pass 是空操作占位。",
  },
  {
    id: "py21",
    cat: "程序控制结构",
    q: "bool(\"\") 的值是（　）。",
    options: ["True", "False", "None", "报错"],
    ans: 1,
    explain: "空字符串、0、空列表、None 等都属于假值，bool(\"\") = False。",
  },
  {
    id: "py22",
    cat: "程序控制结构",
    q: "执行以下代码，输出结果是（　）。\ns = 0\ni = 1\nwhile i <= 5:\n    s += i\n    i += 1\nprint(s)",
    options: ["5", "10", "15", "21"],
    ans: 2,
    explain: "循环累加 1+2+3+4+5 = 15。",
  },
  {
    id: "py23",
    cat: "程序控制结构",
    q: "执行以下代码，y 的值是（　）。\nx = 5\ny = \"大\" if x > 3 else \"小\"",
    options: ["小", "大", "True", "报错"],
    ans: 1,
    explain: "这是条件表达式（三目运算符）：条件 x>3 成立则取\"大\"，否则取\"小\"。",
  },

  // ============ 函数和代码复用 ============
  {
    id: "py24",
    cat: "函数和代码复用",
    q: "执行以下代码，输出结果是（　）。\ndef f(a, b):\n    return a + b\nprint(f(2, 3))",
    options: ["23", "5", "2", "报错"],
    ans: 1,
    explain: "函数 f 返回两个参数之和，f(2,3) = 5。",
  },
  {
    id: "py25",
    cat: "函数和代码复用",
    q: "执行以下代码，输出结果是（　）。\ndef f(a, b=2):\n    return a + b\nprint(f(1))",
    options: ["1", "2", "3", "报错"],
    ans: 2,
    explain: "b 有默认值 2，只传一个参数时 b 取默认值，f(1) = 1 + 2 = 3。",
  },
  {
    id: "py26",
    cat: "函数和代码复用",
    q: "执行 print(f(b=1, a=2)) 且 def f(a, b) 时，这种传参方式称为（　）。",
    options: ["位置参数", "关键字参数", "默认参数", "可变参数"],
    ans: 1,
    explain: "调用时以\"形参名=实参\"的方式传参称为关键字参数，可不按定义顺序传参。",
  },
  {
    id: "py27",
    cat: "函数和代码复用",
    q: "Python 函数没有 return 语句或 return 后无值时，函数的返回值是（　）。",
    options: ["0", "None", "False", "空字符串"],
    ans: 1,
    explain: "函数没有返回值时返回 None（NoneType），None 是 Python 的特殊常量。",
  },
  {
    id: "py28",
    cat: "函数和代码复用",
    q: "在函数内部修改并影响函数外部的全局变量，需要使用的保留字是（　）。",
    options: ["global", "nonlocal", "static", "extern"],
    ans: 0,
    explain: "在函数内声明 global x 后，对该变量的赋值会作用于全局变量本身。",
  },
  {
    id: "py29",
    cat: "函数和代码复用",
    q: "执行 print((lambda x: x * 2)(3))，输出结果是（　）。",
    options: ["3", "6", "9", "报错"],
    ans: 1,
    explain: "lambda 定义匿名函数，参数 3 传入 x*2，结果为 6。",
  },
  {
    id: "py30",
    cat: "函数和代码复用",
    q: "定义函数 def f(*args): 时，args 的数据类型是（　）。",
    options: ["列表", "元组", "字典", "集合"],
    ans: 1,
    explain: "*args 收集任意多个位置参数为元组；**kwargs 收集关键字参数为字典。",
  },

  // ============ 组合数据类型 ============
  {
    id: "py31",
    cat: "组合数据类型",
    q: "执行以下代码后，ls 的值是（　）。\nls = [1, 2, 3]\nls.append(4)",
    options: ["[1,2,3]", "[1,2,3,4]", "[4,1,2,3]", "[1,2,4]"],
    ans: 1,
    explain: "列表的 append() 方法在末尾追加元素，ls 变为 [1,2,3,4]。",
  },
  {
    id: "py32",
    cat: "组合数据类型",
    q: "执行 print([1, 2] * 2)，输出结果是（　）。",
    options: ["[1,2,1,2]", "[2,4]", "[1,1,2,2]", "报错"],
    ans: 0,
    explain: "列表与整数相乘表示重复：元素依次复制，[1,2]*2 = [1,2,1,2]。",
  },
  {
    id: "py33",
    cat: "组合数据类型",
    q: "以下关于元组的说法，正确的是（　）。",
    options: ["元组可增删元素", "元组创建后不能修改", "元组可排序后改变自身", "元组用方括号定义"],
    ans: 1,
    explain: "元组是不可变序列，创建后不能修改；用圆括号定义，如 t = (1, 2)。",
  },
  {
    id: "py34",
    cat: "组合数据类型",
    q: "执行 print({1, 2, 2, 3})，输出结果是（　）。",
    options: ["{1,2,2,3}", "{1,2,3}", "报错", "[1,2,3]"],
    ans: 1,
    explain: "集合元素具有唯一性，重复元素自动去重，结果为 {1,2,3}（顺序不定）。",
  },
  {
    id: "py35",
    cat: "组合数据类型",
    q: "执行以下代码后，len(d) 的值是（　）。\nd = {\"a\": 1}\nd[\"b\"] = 2",
    options: ["1", "2", "3", "报错"],
    ans: 1,
    explain: "d[\"b\"] = 2 新增一个键值对，字典现在有 a、b 两个键，len(d) = 2。",
  },
  {
    id: "py36",
    cat: "组合数据类型",
    q: "字典 d = {\"name\": \"Tom\"}，安全地获取键 name 的值（不存在时返回默认值）应使用（　）。",
    options: ["d[\"name\"]", "d.get(\"name\")", "d.pop(\"name\")", "d.values()"],
    ans: 1,
    explain: "d.get(key, default) 在键不存在时返回 None 或指定默认值，不会抛异常；d[key] 直接访问键不存在会报 KeyError。",
  },
  {
    id: "py37",
    cat: "组合数据类型",
    q: "表达式 \"ab\" in \"abc\" 的值为（　）。",
    options: ["True", "False", "None", "报错"],
    ans: 0,
    explain: "in 用于判断子串是否包含于字符串中，\"ab\" 是 \"abc\" 的子串，结果为 True。",
  },
  {
    id: "py38",
    cat: "组合数据类型",
    q: "执行 print([x * 2 for x in range(3)])，输出结果是（　）。",
    options: ["[0,1,2]", "[0,2,4]", "[2,4,6]", "[0,2,4,6]"],
    ans: 1,
    explain: "列表推导式对 0,1,2 分别乘 2，结果为 [0,2,4]。",
  },

  // ============ 文件和数据格式化 ============
  {
    id: "py39",
    cat: "文件和数据格式化",
    q: "open(\"a.txt\", \"w\") 以写方式打开文件，若文件已存在，其效果是（　）。",
    options: ["保留原内容追加", "覆盖原内容", "报错", "只读打开"],
    ans: 1,
    explain: "\"w\" 模式打开已存在文件会清空（覆盖）原内容；追加内容应使用 \"a\" 模式。",
  },
  {
    id: "py40",
    cat: "文件和数据格式化",
    q: "读取文本文件一行内容，应使用文件对象的（　）方法。",
    options: ["read()", "readline()", "readlines()", "readlineall()"],
    ans: 1,
    explain: "read() 读全部；readline() 读一行；readlines() 读所有行返回列表。",
  },
  {
    id: "py41",
    cat: "文件和数据格式化",
    q: "以下代码的写法，主要好处是（　）。\nwith open(\"a.txt\", \"r\") as f:\n    s = f.read()",
    options: ["代码更短", "自动关闭文件", "读取更快", "防止文件被修改"],
    ans: 1,
    explain: "with 语句（上下文管理）在代码块结束后自动调用 close() 关闭文件，无需手动关闭。",
  },
  {
    id: "py42",
    cat: "文件和数据格式化",
    q: "把 Python 对象转换为 JSON 字符串，应使用 json 模块的（　）函数。",
    options: ["json.loads()", "json.dumps()", "json.load()", "json.dump()"],
    ans: 1,
    explain: "json.dumps(obj) 对象→JSON 字符串；json.loads(s) 字符串→对象；dump/load 用于读写文件。",
  },
  {
    id: "py43",
    cat: "文件和数据格式化",
    q: "下列文件打开模式中，表示以二进制方式读取的是（　）。",
    options: ["\"r\"", "\"rb\"", "\"rt\"", "\"w\""],
    ans: 1,
    explain: "\"b\" 表示二进制模式，\"rb\" 即二进制读；\"r\"、\"rt\" 都是文本读。",
  },

  // ============ 计算生态与常用第三方库 ============
  {
    id: "py44",
    cat: "计算生态与第三方库",
    q: "random.randint(1, 10) 可能返回的值范围是（　）。",
    options: ["1 到 10 的整数（含两端）", "0 到 9 的整数", "1 到 9 的整数", "1 到 10 的浮点数"],
    ans: 0,
    explain: "randint(a, b) 返回 [a, b] 闭区间的随机整数，即 1 到 10（含 1 和 10）。",
  },
  {
    id: "py45",
    cat: "计算生态与第三方库",
    q: "random.random() 返回的随机数是（　）。",
    options: ["[0,1) 区间的浮点数", "[0,1] 区间浮点数", "整数", "任意范围浮点数"],
    ans: 0,
    explain: "random.random() 返回 [0.0, 1.0) 左闭右开区间的随机浮点数。",
  },
  {
    id: "py46",
    cat: "计算生态与第三方库",
    q: "time.time() 的返回值是（　）。",
    options: ["当前日期字符串", "自 1970-01-01 以来的秒数（浮点数）", "当前整点小时", "当前年份"],
    ans: 1,
    explain: "time.time() 返回当前时间戳，即从 1970 年 1 月 1 日 0 时起经过的秒数（浮点数）。",
  },
  {
    id: "py47",
    cat: "计算生态与第三方库",
    q: "第三方库 jieba 的主要功能是（　）。",
    options: ["中文分词", "数据可视化", "图像处理", "网络爬虫"],
    ans: 0,
    explain: "jieba 是优秀的中文分词第三方库；词云库是 wordcloud，绘图库是 matplotlib。",
  },
  {
    id: "py48",
    cat: "计算生态与第三方库",
    q: "下列库中，属于数据分析与科学计算领域的是（　）。",
    options: ["turtle", "numpy", "jieba", "PyInstaller"],
    ans: 1,
    explain: "numpy（数组与数值计算）、pandas（数据分析）属于数据科学库；turtle 是图形绘制、jieba 是分词、PyInstaller 是打包工具。",
  },

  // ============ 扩充：公共基础知识（高频补充） ============
  {
    id: "pub17",
    cat: "公共基础",
    public: true,
    q: "在最坏情况下，下列排序方法中时间复杂度最小的是（　）。",
    options: ["冒泡排序", "简单选择排序", "堆排序", "直接插入排序"],
    ans: 2,
    explain: "堆排序最坏情况也为 O(n log₂n)；冒泡、简单选择、直接插入最坏均为 O(n²)。",
  },
  {
    id: "pub18",
    cat: "公共基础",
    public: true,
    q: "下列关于二叉树的叙述，正确的是（　）。",
    options: ["深度为 4 的二叉树最多有 8 个结点", "深度为 4 的二叉树最多有 15 个结点", "深度为 4 的二叉树最多有 16 个结点", "深度与结点数无关"],
    ans: 1,
    explain: "深度为 k 的二叉树最多有 2^k - 1 个结点，深度 4 最多 15 个结点。",
  },
  {
    id: "pub19",
    cat: "公共基础",
    public: true,
    q: "在长度为 n 的有序表中二分查找某个元素，最坏情况下需要的比较次数是（　）。",
    options: ["n", "n/2", "log₂n", "log₂(n+1)"],
    ans: 3,
    explain: "二分查找每比较一次排除一半区间，最坏比较次数约为 ⌊log₂n⌋+1，即 log₂(n+1) 量级。",
  },
  {
    id: "pub20",
    cat: "公共基础",
    public: true,
    q: "已知二叉树后序遍历为 DCEFBA，中序遍历为 CDEBFA，则其先序遍历为（　）。",
    options: ["ABCDEF", "ADBCEF", "AFBDEC", "ABDECF"],
    ans: 0,
    explain: "后序最后一个 A 为根，中序中 A 左侧 CDEB 为左子树、F 为右子树；递归推出先序为 ABCDEF。",
  },
  {
    id: "pub21",
    cat: "公共基础",
    public: true,
    q: "循环队列的队空条件是（　）。",
    options: ["front == rear", "front == rear + 1", "rear == maxsize", "front == 0"],
    ans: 0,
    explain: "循环队列约定 front == rear 时队空；(rear+1)%maxsize == front 时队满。",
  },
  {
    id: "pub22",
    cat: "公共基础",
    public: true,
    q: "在软件生命周期中，确定软件系统要做什么的阶段是（　）。",
    options: ["可行性研究与需求分析", "概要设计", "详细设计", "测试"],
    ans: 0,
    explain: "需求分析阶段明确系统做什么；设计阶段解决怎么做；测试验证是否符合需求。",
  },
  {
    id: "pub23",
    cat: "公共基础",
    public: true,
    q: "白盒测试主要覆盖程序的（　）。",
    options: ["功能需求", "内部逻辑结构", "用户界面", "系统性能"],
    ans: 1,
    explain: "白盒测试依据程序内部逻辑结构设计用例（如语句覆盖、分支覆盖）；黑盒测试针对功能。",
  },
  {
    id: "pub24",
    cat: "公共基础",
    public: true,
    q: "软件测试的根本目的是（　）。",
    options: ["证明程序正确", "发现程序中的错误", "改进程序设计", "提高程序运行速度"],
    ans: 1,
    explain: "测试的目的在于尽可能多地发现错误并排除，而非证明程序没有错误。",
  },
  {
    id: "pub25",
    cat: "公共基础",
    public: true,
    q: "在关系数据库中，用来表示实体间联系的数据模型是（　）。",
    options: ["层次模型", "网状模型", "关系模型", "面向对象模型"],
    ans: 2,
    explain: "关系模型用二维表表示实体及其联系，是目前数据库最常用的数据模型。",
  },
  {
    id: "pub26",
    cat: "公共基础",
    public: true,
    q: "关系运算中，从关系中选取满足条件的元组称为（　）。",
    options: ["投影", "选择", "连接", "除"],
    ans: 1,
    explain: "选择是从行（元组）角度选取满足条件的记录；投影是从列（属性）角度选取字段。",
  },
  {
    id: "pub27",
    cat: "公共基础",
    public: true,
    q: "数据库系统中，保证数据与程序相互独立的结构是（　）。",
    options: ["三级模式结构", "数据库管理系统", "数据库", "数据库应用系统"],
    ans: 0,
    explain: "数据库三级模式（外模式/模式/内模式）及两级映像实现了数据的物理独立性与逻辑独立性。",
  },
  {
    id: "pub28",
    cat: "公共基础",
    public: true,
    q: "在数据库设计中，建立 E-R 模型属于（　）阶段。",
    options: ["需求分析", "概念设计", "逻辑设计", "物理设计"],
    ans: 1,
    explain: "概念设计阶段把需求抽象为概念模型（E-R 图）；逻辑设计把 E-R 模型转换为关系模式。",
  },
  {
    id: "pub29",
    cat: "公共基础",
    public: true,
    q: "完全二叉树中，若某个结点的编号为 i，则其左孩子结点的编号是（　）。",
    options: ["2i", "2i+1", "i/2", "i+1"],
    ans: 0,
    explain: "顺序存储完全二叉树时，编号 i 的结点左孩子编号为 2i，右孩子为 2i+1，双亲为 ⌊i/2⌋。",
  },
  {
    id: "pub30",
    cat: "公共基础",
    public: true,
    q: "数据流图（DFD）中，用矩形（或方框）表示（　）。",
    options: ["数据流", "加工", "数据存储", "外部实体"],
    ans: 3,
    explain: "DFD 中：箭头表示数据流、圆形表示加工、双横线表示数据存储、矩形（方框）表示外部实体。",
  },

  // ============ 扩充：Python 基本语法元素 ============
  {
    id: "py49",
    cat: "基本语法元素",
    q: "Python 语言中，标识符不能以（　）开头。",
    options: ["字母", "下划线", "数字", "汉字"],
    ans: 2,
    explain: "标识符由字母、数字、下划线组成，且不能以数字开头；Python 3 中汉字可作为标识符。",
  },
  {
    id: "py50",
    cat: "基本语法元素",
    q: "执行 print(\"a\", \"b\", sep=\"-\")，输出结果是（　）。",
    options: ["a b", "a-b", "ab", "-ab"],
    ans: 1,
    explain: "print 的 sep 参数指定多个输出对象之间的分隔符，默认空格，此处为 \"-\"，结果为 a-b。",
  },
  {
    id: "py51",
    cat: "基本语法元素",
    q: "以下属于 Python 保留字的是（　）。",
    options: ["Main", "define", "lambda", "goto"],
    ans: 2,
    explain: "lambda 是 Python 保留字（定义匿名函数）；Main/define/goto 不是 Python 保留字。",
  },
  {
    id: "py52",
    cat: "基本语法元素",
    q: "Python 程序代码块采用（　）表示层次关系。",
    options: ["花括号 {}", "begin/end", "缩进", "分号"],
    ans: 2,
    explain: "Python 用统一的缩进表示代码块层次，不用花括号或 begin/end。",
  },
  {
    id: "py53",
    cat: "基本数据类型",
    q: "表达式 int(\"101\", 2) 的值为（　）。",
    options: ["101", "5", "2", "报错"],
    ans: 1,
    explain: "int(x, base) 将字符串按指定进制转换，\"101\" 按二进制转换为十进制 5。",
  },
  {
    id: "py54",
    cat: "基本数据类型",
    q: "以下表示复数 3+4j 的实部，正确的是（　）。",
    options: ["3+4j.real", "(3+4j).real", "real(3+4j)", "3+4j.1"],
    ans: 1,
    explain: "复数对象通过属性 .real 获取实部、.imag 获取虚部，需加括号 (3+4j).real 得到 3.0。",
  },
  {
    id: "py55",
    cat: "基本数据类型",
    q: "执行 print(7 % 3, 7 // 2)，输出结果是（　）。",
    options: ["1 3", "1 3.5", "0 3", "1 2"],
    ans: 0,
    explain: "% 为取余：7%3=1；// 为整除取商：7//2=3（向下取整）。",
  },
  {
    id: "py56",
    cat: "基本数据类型",
    q: "执行 print(\"abc\".upper())，输出结果是（　）。",
    options: ["abc", "ABC", "Abc", "aBC"],
    ans: 1,
    explain: "字符串方法 upper() 将全部字符转为大写，结果为 \"ABC\"。",
  },
  {
    id: "py57",
    cat: "程序控制结构",
    q: "执行以下代码，输出结果是（　）。\nfor i in range(2, 5):\n    print(i, end=\"\")",
    options: ["234", "245", "1234", "2345"],
    ans: 0,
    explain: "range(2, 5) 生成 2、3、4（不含 5），连续输出为 234。",
  },
  {
    id: "py58",
    cat: "程序控制结构",
    q: "执行以下代码，输出结果是（　）。\nfor i in range(5):\n    if i == 3:\n        break\n    print(i, end=\"\")",
    options: ["0123", "012", "013", "01234"],
    ans: 1,
    explain: "break 在 i==3 时跳出循环，只输出 0、1、2。",
  },
  {
    id: "py59",
    cat: "程序控制结构",
    q: "以下关于 try-except 的说法，正确的是（　）。",
    options: ["try 中的代码出错时程序立即崩溃", "except 可捕获并处理异常", "每个函数必须写 try-except", "except 只能有一个"],
    ans: 1,
    explain: "try-except 用于捕获并处理异常，防止程序因错误中断；except 可以有多个分支匹配不同异常类型。",
  },
  {
    id: "py60",
    cat: "程序控制结构",
    q: "执行以下代码，输出结果是（　）。\ns = 0\nfor i in range(1, 6):\n    if i % 2 == 0:\n        continue\n    s += i\nprint(s)",
    options: ["6", "9", "15", "10"],
    ans: 1,
    explain: "continue 跳过偶数，只累加奇数 1+3+5=9。",
  },
  {
    id: "py61",
    cat: "函数和代码复用",
    q: "以下函数定义中，参数 x 有默认值 10，正确的是（　）。",
    options: ["def f(x=10):", "def f(x=10, y):", "def f(x, y=10):", "def f(=10):"],
    ans: 2,
    explain: "带默认值的参数必须放在无默认值参数之后，def f(x, y=10) 合法，def f(x=10, y) 非法。",
  },
  {
    id: "py62",
    cat: "函数和代码复用",
    q: "执行以下代码，输出结果是（　）。\ndef f(x):\n    x = 10\nn = 5\nf(n)\nprint(n)",
    options: ["10", "5", "报错", "None"],
    ans: 1,
    explain: "Python 参数按值传递引用；函数内对不可变对象重新赋值不影响外部变量，n 仍为 5。",
  },
  {
    id: "py63",
    cat: "函数和代码复用",
    q: "执行以下代码，输出结果是（　）。\ndef f(a, b):\n    return a * b\nprint(f(3, b=4))",
    options: ["12", "7", "报错", "34"],
    ans: 0,
    explain: "位置参数 3 传给 a，关键字参数 b=4，3*4=12。",
  },
  {
    id: "py64",
    cat: "函数和代码复用",
    q: "关于函数 return 语句，以下说法正确的是（　）。",
    options: ["函数必须写 return", "return 只能返回一个值", "return 后可以跟多个值，返回元组", "没有 return 时返回 False"],
    ans: 2,
    explain: "return 后可跟多个值（自动打包为元组）；没有 return 的函数返回 None。",
  },
  {
    id: "py65",
    cat: "组合数据类型",
    q: "执行 print([1, 2] + [3])，输出结果是（　）。",
    options: ["[1,2,3]", "[1,2,3,4]", "报错", "(1,2,3)"],
    ans: 0,
    explain: "列表用 + 拼接生成新列表 [1,2,3]，与 extend 修改原列表不同。",
  },
  {
    id: "py66",
    cat: "组合数据类型",
    q: "执行以下代码，输出结果是（　）。\nt = (1, 2, 3)\nprint(t[:2])",
    options: ["(1,)", "(1, 2)", "[1, 2]", "(1, 2,)"],
    ans: 1,
    explain: "元组切片 t[:2] 返回新元组 (1, 2)，切片结果类型与原序列一致。",
  },
  {
    id: "py67",
    cat: "组合数据类型",
    q: "执行以下代码，输出结果是（　）。\nd = {\"a\": 1, \"b\": 2}\nprint(list(d.values()))",
    options: ["[\"a\", \"b\"]", "[1, 2]", "[(a,1),(b,2)]", "报错"],
    ans: 1,
    explain: "字典的 values() 返回值的视图，list() 转换后为 [1, 2]。",
  },
  {
    id: "py68",
    cat: "组合数据类型",
    q: "表达式 {1, 2, 3} | {3, 4} 的结果是（　）。",
    options: ["{1,2,3,4}", "{3}", "{1,2,4}", "报错"],
    ans: 0,
    explain: "集合 | 运算表示并集，{1,2,3} ∪ {3,4} = {1,2,3,4}。",
  },
  {
    id: "py69",
    cat: "文件和数据格式化",
    q: "打开文件用于写入时，若文件不存在则会（　）。",
    options: ["报错", "自动创建新文件", "跳过不写", "创建目录"],
    ans: 1,
    explain: "以 \"w\"（写入）模式打开文件时，若文件不存在会自动创建；\"r\" 模式打开不存在的文件才会报错。",
  },
  {
    id: "py70",
    cat: "文件和数据格式化",
    q: "下列文件打开模式中，既能读又能写且不覆盖原内容的是（　）。",
    options: ["\"r\"", "\"w\"", "\"a+\"", "\"x\""],
    ans: 2,
    explain: "\"a+\" 以追加读写模式打开，写入位置在文件末尾，不覆盖原有内容。",
  },
  {
    id: "py71",
    cat: "文件和数据格式化",
    q: "使用 with open(...) as f 打开文件，其优点是（　）。",
    options: ["文件会自动关闭", "不能读写文件", "只能读不能写", "打开速度更快"],
    ans: 0,
    explain: "with 语句在代码块结束后自动关闭文件，避免忘记 close() 造成资源泄漏。",
  },
  {
    id: "py72",
    cat: "文件和数据格式化",
    q: "执行以下代码，输出结果是（　）。\ns = \"a,b,c\"\nprint(s.split(\",\"))",
    options: ["\"a b c\"", "[\"a\", \"b\", \"c\"]", "(\"a\", \"b\", \"c\")", "[\"a,b,c\"]"],
    ans: 1,
    explain: "split(\",\") 按逗号拆分字符串，返回列表 [\"a\", \"b\", \"c\"]，是 CSV 数据处理的常用方法。",
  },
  {
    id: "py73",
    cat: "程序控制结构",
    q: "执行以下代码，输出结果是（　）。\nx = 3\nif x > 1:\n    print(\"A\")\nelif x > 2:\n    print(\"B\")\nelse:\n    print(\"C\")",
    options: ["A", "B", "C", "AB"],
    ans: 0,
    explain: "elif 链按顺序判断，第一个满足条件的分支 x>1 成立即执行并结束，输出 A。",
  },
  {
    id: "py74",
    cat: "函数和代码复用",
    q: "执行以下代码，输出结果是（　）。\ndef f(n):\n    if n <= 1:\n        return 1\n    return n + f(n - 1)\nprint(f(3))",
    options: ["6", "3", "5", "7"],
    ans: 0,
    explain: "递归：f(3)=3+f(2)=3+2+f(1)=3+2+1=6。",
  },
  {
    id: "py75",
    cat: "计算生态与第三方库",
    q: "turtle 库中，用于隐藏海龟（画笔）的函数是（　）。",
    options: ["turtle.hide()", "turtle.hideturtle()", "turtle.visible(False)", "turtle.undo()"],
    ans: 1,
    explain: "turtle.hideturtle() 隐藏海龟图标；海龟可见时画图更直观，收尾常隐藏。",
  },
  {
    id: "py76",
    cat: "计算生态与第三方库",
    q: "random 库中，生成 [1, 10] 之间随机整数的函数是（　）。",
    options: ["random.random()", "random.randint(1, 10)", "random.choice(10)", "random.uniform(1, 10)"],
    ans: 1,
    explain: "randint(a, b) 生成闭区间 [a, b] 随机整数；random() 生成 [0,1) 浮点数；uniform 生成浮点数。",
  },
  {
    id: "py77",
    cat: "计算生态与第三方库",
    q: "time 库中，获取当前时间戳（自 1970-01-01 起的秒数）的函数是（　）。",
    options: ["time.time()", "time.clock()", "time.localtime()", "time.strftime()"],
    ans: 0,
    explain: "time.time() 返回当前时间戳（浮点数秒）；strftime 用于格式化时间字符串。",
  },
  {
    id: "py78",
    cat: "计算生态与第三方库",
    q: "PyInstaller 库的主要功能是（　）。",
    options: ["安装第三方库", "将 Python 程序打包为可执行文件", "编译 Python 代码", "管理虚拟环境"],
    ans: 1,
    explain: "PyInstaller 把 Python 脚本及依赖打包为独立可执行程序（.exe），便于分发运行。",
  },
  {
    id: "py79",
    cat: "基本数据类型",
    q: "执行 print(\"{}→{}\".format(2026, \"Python\"))，输出结果是（　）。",
    options: ["2026→Python", "Python→2026", "报错", "2026 Python"],
    ans: 0,
    explain: "format() 按顺序用参数替换 {} 占位符，结果为 \"2026→Python\"。",
  },
  {
    id: "py80",
    cat: "组合数据类型",
    q: "执行以下代码，输出结果是（　）。\nls = [3, 1, 2]\nls.sort()\nprint(ls)",
    options: ["[1, 2, 3]", "None", "报错", "[3, 2, 1]"],
    ans: 0,
    explain: "list.sort() 原地升序排序并修改列表自身，ls 变为 [1, 2, 3]。",
  },
];

/** 操作题（基本操作 / 简单应用 / 综合应用）示例 */
export const PYTHON_PROBLEMS: PythonProblem[] = [
  {
    id: "op1",
    level: "基本操作",
    title: "三个数求最大值",
    desc: "从键盘输入三个整数，输出其中的最大值。要求：使用 input() 接收输入，输出格式为\"最大值是：xx\"。",
    code: `a = int(input())
b = int(input())
c = int(input())
if a >= b and a >= c:
    m = a
elif b >= a and b >= c:
    m = b
else:
    m = c
print("最大值是：", m)`,
    answer: "考查 input() 类型转换与 if-elif-else 多分支选择结构。input() 返回字符串，需用 int() 转换后比较。",
  },
  {
    id: "op2",
    level: "简单应用",
    title: "统计字符出现次数",
    desc: "统计字符串 s = \"hello world\" 中每个字符出现的次数，并输出出现次数不为 0 的字符及其次数（忽略空格）。",
    code: `s = "hello world"
d = {}
for ch in s:
    if ch == " ":
        continue
    d[ch] = d.get(ch, 0) + 1
for k in d:
    print("{}:{}".format(k, d[k]))`,
    answer: "考查组合数据类型（字典）+ 遍历字符串 + dict.get 计数技巧。d.get(ch, 0) 是本题得分点。",
  },
  {
    id: "op3",
    level: "简单应用",
    title: "随机数排序",
    desc: "使用 random 库生成 10 个 1~100 之间的随机整数，按从小到大排序后输出。",
    code: `import random
ls = [random.randint(1, 100) for i in range(10)]
ls.sort()
print(ls)`,
    answer: "考查 random.randint + 列表推导式 + sort()。注意 sort() 原地排序、不产生新列表。",
  },
  {
    id: "op4",
    level: "综合应用",
    title: "文件单词词频统计",
    desc: "统计文件 data.txt 中所有英文单词的出现次数，输出出现频率最高的前 5 个单词及次数（单词间以空格分隔）。",
    code: `with open("data.txt", "r", encoding="utf-8") as f:
    text = f.read()
words = text.split()
d = {}
for w in words:
    d[w] = d.get(w, 0) + 1
items = sorted(d.items(), key=lambda x: x[1], reverse=True)
for w, cnt in items[:5]:
    print("{}:{}".format(w, cnt))`,
    answer: "综合考查文件读取、split 分词、字典计数、sorted 按值降序排序（lambda 指定键）与切片取前 5。",
  },
  {
    id: "op5",
    level: "基本操作",
    title: "凯撒密码加密",
    desc: "接收一个英文字符串 s，将其每个字母按凯撒密码规则向后移动 3 位（如 a→d、z→c），非字母字符保持不变，输出加密结果。",
    code: `s = input()
res = ""
for ch in s:
    if "a" <= ch <= "z":
        res += chr((ord(ch) - ord("a") + 3) % 26 + ord("a"))
    elif "A" <= ch <= "Z":
        res += chr((ord(ch) - ord("A") + 3) % 26 + ord("A"))
    else:
        res += ch
print(res)`,
    answer: "考查字符与编码转换 ord()/chr()、字符串遍历与取模运算实现循环移位。",
  },
  {
    id: "op6",
    level: "简单应用",
    title: "turtle 绘制五角星",
    desc: "使用 turtle 库绘制一个红色的五角星：边长 100，每次前进后右转 144 度，共绘制 5 条边，结束后隐藏海龟。",
    code: `import turtle
t = turtle.Turtle()
t.color("red")
t.pensize(3)
for i in range(5):
    t.forward(100)
    t.right(144)
t.hideturtle()
turtle.done()`,
    answer: "考查 turtle 库基本绘图：五角星外角为 144°，循环 5 次即可一笔画成。",
  },
  {
    id: "op7",
    level: "简单应用",
    title: "回文字符串判断",
    desc: "接收一个字符串 s，判断其是否为回文（正读反读相同，如 \"level\"），是则输出 True，否则输出 False。",
    code: `s = input()
if s == s[::-1]:
    print(True)
else:
    print(False)`,
    answer: "考查字符串反转切片 s[::-1] 与比较运算，是字符串题的高频考点。",
  },
  {
    id: "op8",
    level: "综合应用",
    title: "文件成绩统计",
    desc: "文件 score.txt 中每行格式为\"姓名 成绩\"（如\"张三 86\"），统计总人数、平均分（保留 1 位小数）与最高分对应的姓名。",
    code: `with open("score.txt", "r", encoding="utf-8") as f:
    lines = f.read().strip().split("\\n")
names = []
scores = []
for line in lines:
    name, sc = line.split()
    names.append(name)
    scores.append(int(sc))
avg = sum(scores) / len(scores)
best = scores.index(max(scores))
print("总人数：", len(names))
print("平均分：{:.1f}".format(avg))
print("最高分：", names[best], max(scores))`,
    answer: "综合考查文件读取、逐行 split 拆分、列表统计与格式化输出 {:.1f}。",
  },
  {
    id: "op9",
    level: "基本操作",
    title: "圆面积计算",
    desc: "输入圆的半径 r（浮点数），利用 math 库计算圆的面积（πr²），输出保留 2 位小数。",
    code: `import math
r = float(input())
s = math.pi * r * r
print("{:.2f}".format(s))`,
    answer: "考查 math 库的 pi 常量、浮点输入转换与 format 格式化的「{:.2f}」用法。",
  },
  {
    id: "op10",
    level: "基本操作",
    title: "元音字母计数",
    desc: "接收一个字符串 s，统计其中元音字母（a、e、i、o、u，不分大小写）出现的总次数并输出。",
    code: `s = input()
vowels = "aeiouAEIOU"
count = 0
for ch in s:
    if ch in vowels:
        count += 1
print(count)`,
    answer: "考查字符串遍历、in 成员判断与计数变量的累加。",
  },
  {
    id: "op11",
    level: "基本操作",
    title: "列表去重排序",
    desc: "接收一行以空格分隔的整数，去除重复后从小到大排序，依次输出（空格分隔）。",
    code: `s = input()
nums = list(map(int, s.split()))
nums = sorted(set(nums))
for n in nums:
    print(n, end=" ")`,
    answer: "考查 split 拆分、map 批量转 int、set 去重、sorted 排序与循环输出。",
  },
  {
    id: "op12",
    level: "简单应用",
    title: "random 生成随机数求平均",
    desc: "使用 random 库，设置随机种子为 10，生成 10 个 1~100 之间的随机整数，输出它们的平均值（保留 1 位小数）。",
    code: `import random
random.seed(10)
total = 0
for i in range(10):
    total += random.randint(1, 100)
print("{:.1f}".format(total / 10))`,
    answer: "考查 random 库的 seed 与 randint 用法、for 循环累加与平均值格式化。",
  },
  {
    id: "op13",
    level: "简单应用",
    title: "文件关键词行数统计",
    desc: "读取文件 data.txt（UTF-8 编码），统计其中包含单词 \"python\"（不区分大小写）的行数并输出。",
    code: `with open("data.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()
count = 0
for line in lines:
    if "python" in line.lower():
        count += 1
print(count)`,
    answer: "考查文件 readlines 逐行读取、lower() 统一大小写与 in 关键词判断。",
  },
  {
    id: "op14",
    level: "简单应用",
    title: "字符出现频次统计",
    desc: "接收一个字符串 s，统计每个非空格字符出现的次数，按出现次数从高到低输出，格式为\"字符:次数\"（每行一个）。",
    code: `s = input()
d = {}
for ch in s:
    if ch != " ":
        d[ch] = d.get(ch, 0) + 1
items = sorted(d.items(), key=lambda x: x[1], reverse=True)
for k, v in items:
    print("{}:{}".format(k, v))`,
    answer: "考查字典计数 d.get(ch,0)+1、sorted 按值降序（lambda 指定键）与格式化输出。",
  },
  {
    id: "op15",
    level: "综合应用",
    title: "蒙特卡洛法估算圆周率",
    desc: "使用 random 库设置种子 123，随机生成 100000 个 [0,1) 区间内的点 (x, y)，统计落在单位圆内（x²+y²≤1）的比例，估算圆周率 π≈4×比例，输出保留 4 位小数。",
    code: `import random
random.seed(123)
n = 100000
cnt = 0
for i in range(n):
    x = random.random()
    y = random.random()
    if x * x + y * y <= 1:
        cnt += 1
print("{:.4f}".format(4 * cnt / n))`,
    answer: "考查蒙特卡洛随机模拟方法（大纲第七章程序设计方法）与 random.random() 生成 [0,1) 随机数。",
  },
  {
    id: "op16",
    level: "综合应用",
    title: "CSV 成绩文件处理",
    desc: "文件 scores.csv 第一行为表头\"姓名,成绩\"，后续每行一条记录（如\"张三,86\"）。读取文件统计平均分（保留 1 位小数）并输出最高分对应姓名。",
    code: `with open("scores.csv", "r", encoding="utf-8") as f:
    lines = f.read().strip().split("\\n")
names = []
scores = []
for line in lines[1:]:
    name, sc = line.split(",")
    names.append(name)
    scores.append(int(sc))
print("平均分：{:.1f}".format(sum(scores) / len(scores)))
print("最高分：", names[scores.index(max(scores))])`,
    answer: "考查 CSV 一维数据处理：跳过表头、按逗号 split、列表统计（大纲第六章文件和数据格式化）。",
  },
  {
    id: "op17",
    level: "综合应用",
    title: "递归计算阶乘",
    desc: "输入一个非负整数 n，用递归函数计算 n! 并输出（0! = 1）。",
    code: `def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)
n = int(input())
print(fact(n))`,
    answer: "考查递归函数的定义与递归出口（大纲第四章函数和代码复用：递归计算方法）。",
  },
  {
    id: "op18",
    level: "基本操作",
    title: "水仙花数",
    desc: "输出所有三位水仙花数（各位数字的立方和等于该数本身，如 153 = 1³+5³+3³），每行一个。",
    code: `for n in range(100, 1000):
    a = n // 100
    b = n // 10 % 10
    c = n % 10
    if a ** 3 + b ** 3 + c ** 3 == n:
        print(n)`,
    answer: "考查整除与取余分离各位数字（//、%）以及幂运算 **，是循环+条件经典题。",
  },
  {
    id: "op19",
    level: "简单应用",
    title: "turtle 绘制正方形螺旋",
    desc: "使用 turtle 库绘制正方形螺旋：循环 10 次，每次前进 20+i×10 像素后右转 90 度，结束后隐藏海龟。",
    code: `import turtle
t = turtle.Turtle()
for i in range(10):
    t.forward(20 + i * 10)
    t.right(90)
t.hideturtle()
turtle.done()`,
    answer: "考查 turtle 库 forward/right 基本绘图与循环变量参与步长的写法。",
  },
  {
    id: "op20",
    level: "综合应用",
    title: "随机密码生成器",
    desc: "使用 random 库（种子 1）从大小写字母与数字字符中随机抽取 8 个字符，生成并输出一个随机密码（不重复抽样）。",
    code: `import random
import string
random.seed(1)
chars = string.ascii_letters + string.digits
pwd = "".join(random.sample(chars, 8))
print(pwd)`,
    answer: "考查 random 库（seed/sample 不重复抽样）、string 常量与 join 拼接字符串。",
  },
];

/** 真题仿真套卷（参照历年 NCRE 二级 Python 真题结构与题型分布整理，题目为仿真编写） */
export interface RealPaper {
  id: string;
  name: string;
  desc: string;
  choiceIds: string[];
  problemIds: string[];
}

export const REAL_PAPERS: RealPaper[] = [
  {
    id: "paper1",
    name: "2024年9月批次 · 真题仿真卷",
    desc: "公共基础 10 题 + Python 30 题，操作题 3 道（基本操作 / 简单应用 / 综合应用）",
    choiceIds: [
      "pub1", "pub2", "pub3", "pub4", "pub5", "pub7", "pub8", "pub9", "pub11", "pub12",
      "py1", "py2", "py3", "py4", "py5", "py6", "py7", "py8", "py9", "py10",
      "py11", "py12", "py13", "py14", "py15", "py16", "py17", "py18", "py19", "py20",
      "py21", "py22", "py23", "py31", "py32", "py39", "py40", "py44", "py45", "py46",
    ],
    problemIds: ["op1", "op2", "op4"],
  },
  {
    id: "paper2",
    name: "2025年3月批次 · 真题仿真卷",
    desc: "公共基础 10 题 + Python 30 题，操作题 3 道（程序填空 / 绘图 / 文件）",
    choiceIds: [
      "pub4", "pub5", "pub6", "pub7", "pub10", "pub13", "pub14", "pub15", "pub16", "pub11",
      "py13", "py14", "py15", "py16", "py17", "py18", "py19", "py20", "py21", "py22",
      "py23", "py24", "py25", "py26", "py27", "py28", "py29", "py30", "py33", "py34",
      "py35", "py36", "py37", "py38", "py41", "py42", "py43", "py47", "py48", "py24",
    ],
    problemIds: ["op7", "op6", "op8"],
  },
  {
    id: "paper3",
    name: "2025年9月批次 · 真题仿真卷",
    desc: "公共基础 10 题 + Python 30 题，操作题 3 道（字符串 / 随机数 / 综合）",
    choiceIds: [
      "pub7", "pub8", "pub9", "pub10", "pub11", "pub12", "pub14", "pub15", "pub16", "pub6",
      "py25", "py26", "py27", "py28", "py29", "py30", "py31", "py32", "py33", "py34",
      "py35", "py36", "py37", "py38", "py39", "py40", "py41", "py42", "py43", "py44",
      "py45", "py46", "py47", "py48", "py1", "py2", "py3", "py4", "py5", "py6",
    ],
    problemIds: ["op5", "op3", "op4"],
  },
];
