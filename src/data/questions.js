// All quiz questions live here, separate from the API code.
//
// HOW TO ADD A QUESTION:
//   - Put the CORRECT answer FIRST in "options".
//   - The server shuffles the options before sending them to the browser,
//     and it never sends which one is correct. Answers are checked
//     on the server by /api/check.

export const categories = [
  {
    id: "hardware",
    name: "Hardware",
    description: "CPU, RAM, storage and the parts inside a computer",
    questions: [
      { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], explanation: "CPU stands for Central Processing Unit." },
      { question: "What is the main function of a CPU?", options: ["Processes instructions and performs calculations", "Stores files permanently, even when turned off", "Displays images and video on the screen", "Supplies power to all the other components"], explanation: "The CPU processes instructions and performs calculations. It acts as the brain of the computer." },
      { question: "What does RAM stand for?", options: ["Random Access Memory", "Read Access Memory", "Rapid Action Memory", "Run Application Module"], explanation: "RAM stands for Random Access Memory." },
      { question: "What is the purpose of RAM?", options: ["Temporarily stores data and programs currently in use", "Permanently stores the operating system and files", "Renders graphics, images and visual effects", "Connects all the components of the computer"], explanation: "RAM temporarily stores the data and programs the computer is currently using." },
      { question: "What is ROM?", options: ["Read-Only Memory that keeps essential instructions even when off", "Random-Output Memory that clears when the computer shuts down", "Removable Optical Media used to install software", "Rapid Operation Memory used to speed up programs"], explanation: "ROM is Read-Only Memory. It stores essential instructions that generally remain even when the computer is turned off." },
      { question: "What does GPU stand for?", options: ["Graphics Processing Unit", "General Processing Unit", "Graphical Power Utility", "Global Processing Unit"], explanation: "GPU stands for Graphics Processing Unit." },
      { question: "What is the function of a GPU?", options: ["Processes graphics, images, videos and visual effects", "Stores data using spinning magnetic disks", "Manages the network and internet connection", "Holds data temporarily while programs run"], explanation: "The GPU processes graphics, images, videos and visual effects." },
      { question: "What is an SSD?", options: ["Solid State Drive, storage that uses flash memory", "Super Speed Disk, storage that uses spinning platters", "System Storage Device, a type of temporary memory", "Solid Software Driver, a program that controls storage"], explanation: "An SSD is a Solid State Drive, a storage device that uses flash memory to store data." },
      { question: "What is an HDD?", options: ["Hard Disk Drive, storage that uses spinning magnetic disks", "High Density Display, a type of computer monitor", "Hard Data Device, storage that uses flash memory", "Hybrid Digital Drive, a type of optical disc reader"], explanation: "An HDD is a Hard Disk Drive, a storage device that uses spinning magnetic disks to store data." },
      { question: "What is the motherboard?", options: ["The main circuit board that connects all the components", "The chip that processes every instruction", "The card that handles graphics output", "The unit that converts power from the wall outlet"], explanation: "The motherboard is the main circuit board. It connects the computer's components and lets them communicate." },
    ],
  },
  {
    id: "io-devices",
    name: "Input & Output",
    description: "Keyboards, monitors, printers and other devices you use",
    questions: [
      { question: "Which of these is an input device?", options: ["Keyboard", "Monitor", "Printer", "Speaker"], explanation: "A keyboard sends data into the computer, so it is an input device." },
      { question: "Which of these is an output device?", options: ["Printer", "Mouse", "Scanner", "Microphone"], explanation: "A printer takes data from the computer and puts it on paper, so it is an output device." },
      { question: "Which device is both an input and an output device?", options: ["Touchscreen", "Mouse", "Speaker", "Webcam"], explanation: "A touchscreen shows images (output) and also detects your touch (input)." },
      { question: "What does a scanner do?", options: ["Turns paper documents and photos into digital images", "Prints digital files onto paper", "Plays audio from the computer", "Stores files on removable media"], explanation: "A scanner reads a paper document or photo and turns it into a digital image." },
      { question: "Which input device is used to record sound?", options: ["Microphone", "Speaker", "Projector", "Monitor"], explanation: "A microphone captures sound and sends it into the computer." },
      { question: "What do speakers do?", options: ["Turn the computer's audio signals into sound", "Record your voice into the computer", "Display text and images", "Read data from discs"], explanation: "Speakers are output devices that turn audio signals into sound you can hear." },
      { question: "Which type of printer sprays tiny drops of liquid ink onto paper?", options: ["Inkjet printer", "Laser printer", "Dot matrix printer", "Thermal printer"], explanation: "Inkjet printers spray liquid ink. Laser printers use powdered toner instead." },
      { question: "What does a monitor's resolution describe?", options: ["The number of pixels shown on the screen", "How bright the screen can get", "How fast the screen turns on", "The size of the screen in inches"], explanation: "Resolution is the number of pixels, like 1920 × 1080. More pixels means a sharper image." },
      { question: "What does a projector do?", options: ["Shows the computer's display on a wall or large screen", "Copies paper documents", "Records video for calls", "Reads barcodes on products"], explanation: "A projector is an output device that shows the computer's display on a large surface." },
      { question: "What is a webcam mainly used for?", options: ["Capturing video for calls and recordings", "Playing sound from the computer", "Printing photos", "Scanning fingerprints to unlock files"], explanation: "A webcam is an input device that captures video, mostly for video calls and recordings." },
    ],
  },
  {
    id: "ports",
    name: "Ports & Connectors",
    description: "USB, HDMI, SATA and how parts plug together",
    questions: [
      { question: "What does USB stand for?", options: ["Universal Serial Bus", "United System Board", "Universal Storage Block", "Unified Serial Bridge"], explanation: "USB stands for Universal Serial Bus." },
      { question: "Which port sends both video and audio to a monitor or TV?", options: ["HDMI", "RJ-45", "SATA", "VGA"], explanation: "HDMI carries digital video and audio in one cable." },
      { question: "What kind of signal does a VGA port carry?", options: ["Analog video", "Digital video and audio", "Network data", "Power only"], explanation: "VGA is an older connector that carries analog video only, with no audio." },
      { question: "What is an RJ-45 (Ethernet) port used for?", options: ["Wired network connections", "Connecting speakers", "Connecting a monitor", "Charging a laptop battery"], explanation: "RJ-45 is the connector on Ethernet cables, used for wired network connections." },
      { question: "What is SATA mainly used for?", options: ["Connecting storage drives to the motherboard", "Connecting a monitor to the graphics card", "Connecting to Wi-Fi networks", "Connecting a keyboard and mouse"], explanation: "SATA connects storage drives, like HDDs and many SSDs, to the motherboard." },
      { question: "Which USB connector can be plugged in either way up?", options: ["USB-C", "USB-A", "Micro-USB", "Mini-USB"], explanation: "USB-C is reversible, so it fits either way up." },
      { question: "What is a 3.5 mm jack usually used for?", options: ["Headphones and speakers", "Network cables", "External hard drives", "Power for the motherboard"], explanation: "The 3.5 mm jack is the common audio port for headphones, speakers and microphones." },
      { question: "What does a PCIe slot on the motherboard usually hold?", options: ["Expansion cards such as graphics cards", "RAM sticks", "The CPU", "The power supply"], explanation: "PCIe slots hold expansion cards, like graphics cards, network cards and some SSDs." },
      { question: "Where do RAM sticks plug into the motherboard?", options: ["The memory (DIMM) slots", "The PCIe slots", "The SATA ports", "The CPU socket"], explanation: "RAM goes into the memory slots, also called DIMM slots." },
      { question: "What does the 24-pin ATX connector do?", options: ["Brings main power from the power supply to the motherboard", "Connects the monitor to the computer", "Connects the front-panel USB ports", "Connects the CPU cooler's fan"], explanation: "The 24-pin ATX cable carries the main power from the power supply (PSU) to the motherboard." },
    ],
  },
  {
    id: "software",
    name: "Software",
    description: "Operating systems, apps and keeping a computer safe",
    questions: [
      { question: "What is an operating system?", options: ["Software that manages the hardware and other programs", "A program used only to browse the internet", "A physical part that stores files", "A tool for writing documents"], explanation: "An operating system manages the computer's hardware and runs other programs." },
      { question: "Which of these is an operating system?", options: ["Windows", "Microsoft Word", "Google Chrome", "Photoshop"], explanation: "Windows is an operating system. The others are applications." },
      { question: "What is a web browser used for?", options: ["Opening and viewing websites", "Editing photos and videos", "Protecting the computer from viruses", "Compressing large files"], explanation: "A web browser, like Chrome or Edge, opens and displays websites." },
      { question: "What does antivirus software do?", options: ["Detects and removes malicious programs", "Speeds up the internet connection", "Creates backups of your photos", "Adds more storage space"], explanation: "Antivirus software detects and removes malware such as viruses." },
      { question: "What is a software update usually for?", options: ["Fixing bugs and improving security", "Deleting old files automatically", "Making the screen bigger", "Adding more RAM to the computer"], explanation: "Updates fix bugs, patch security problems and sometimes add features." },
      { question: "What is a device driver?", options: ["Software that lets the operating system talk to a hardware device", "A person who sets up computers", "A cable that connects a device", "A program that speeds up the internet"], explanation: "A driver tells the operating system how to use a piece of hardware, like a printer or graphics card." },
      { question: "What do the BIOS or UEFI do when you turn on a computer?", options: ["Check the hardware and start loading the operating system", "Open your web browser", "Download the latest updates", "Delete temporary files"], explanation: "BIOS/UEFI is firmware that tests the hardware at startup and then starts the operating system." },
      { question: "What is the difference between system software and application software?", options: ["System software runs the computer; application software does tasks for the user", "Application software runs the computer; system software does tasks for the user", "There is no difference between them", "System software only works on phones"], explanation: "System software (like the OS and drivers) runs the computer. Applications (like Word or Chrome) do tasks for you." },
      { question: "What is open-source software?", options: ["Software whose source code anyone can view and change", "Software that never has any bugs", "Software that only works online", "Software that only one company can use"], explanation: "Open-source software shares its source code, so anyone can view, change and share it." },
      { question: "Which file extension usually means a program you can run on Windows?", options: [".exe", ".jpg", ".mp3", ".txt"], explanation: ".exe files are executable programs on Windows." },
    ],
  },
  {
    id: "networking",
    name: "Networking",
    description: "How computers connect to each other and the internet",
    questions: [
      { question: "What does LAN stand for?", options: ["Local Area Network", "Large Access Network", "Linked Area Node", "Long Area Network"], explanation: "LAN stands for Local Area Network, like the network in a home or school." },
      { question: "What does WAN stand for?", options: ["Wide Area Network", "Wireless Access Network", "Web Area Node", "Wired Access Network"], explanation: "WAN stands for Wide Area Network. It covers a large area, and the internet is the biggest one." },
      { question: "What does a router do?", options: ["Directs data between networks, like your home and the internet", "Stores websites for offline use", "Converts electricity for the computer", "Prints documents over Wi-Fi"], explanation: "A router sends data between networks, such as your home network and the internet." },
      { question: "What is a network switch used for?", options: ["Connecting many devices together in a local network", "Connecting a computer to a satellite", "Storing backups of websites", "Turning Wi-Fi on and off"], explanation: "A switch connects devices on the same local network and sends data to the right one." },
      { question: "What is an IP address?", options: ["A unique number that identifies a device on a network", "The password of a Wi-Fi network", "The name of a website", "The speed of an internet connection"], explanation: "An IP address is a unique number that identifies a device on a network." },
      { question: "What does Wi-Fi let devices do?", options: ["Connect to a network without cables", "Charge their batteries without cables", "Store more files", "Run programs faster"], explanation: "Wi-Fi lets devices connect to a network wirelessly." },
      { question: "What does DNS do?", options: ["Translates website names into IP addresses", "Blocks viruses from websites", "Speeds up file downloads", "Stores your saved passwords"], explanation: "DNS turns names like google.com into the IP addresses computers use." },
      { question: "What does a firewall do?", options: ["Controls which network traffic is allowed in or out", "Cools down the computer's processor", "Makes the internet connection faster", "Backs up files to the cloud"], explanation: "A firewall checks network traffic and blocks connections that are not allowed." },
      { question: "What does HTTPS add compared to HTTP?", options: ["Encryption that protects the data being sent", "Faster download speeds", "Free access to Wi-Fi", "Bigger file uploads"], explanation: "HTTPS encrypts the data between your browser and the website so others cannot read it." },
      { question: "What is bandwidth?", options: ["The most data a connection can carry per second", "The length of a network cable", "The number of devices on a Wi-Fi network", "The size of a hard drive"], explanation: "Bandwidth is how much data a connection can carry per second, often measured in Mbps." },
    ],
  },
];
