const categories = [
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
    id: "software",
    name: "Software",
    description: "Operating systems, apps and keeping a computer safe",
    questions: [
      { question: "What is an operating system?", options: ["Software that manages the hardware and other programs", "A program used only to browse the internet", "A physical part that stores files", "A tool for writing documents"], explanation: "An operating system manages the computer's hardware and runs other programs." },
      { question: "Which of these is an operating system?", options: ["Windows", "Microsoft Word", "Google Chrome", "Photoshop"], explanation: "Windows is an operating system. The others are applications." },
      { question: "What is a web browser used for?", options: ["Opening and viewing websites", "Editing photos and videos", "Protecting the computer from viruses", "Compressing large files"], explanation: "A web browser, like Chrome or Edge, opens and displays websites." },
      { question: "What does antivirus software do?", options: ["Detects and removes malicious programs", "Speeds up the internet connection", "Creates backups of your photos", "Adds more storage space"], explanation: "Antivirus software detects and removes malware such as viruses." },
      { question: "What is a software update usually for?", options: ["Fixing bugs and improving security", "Deleting old files automatically", "Making the screen bigger", "Adding more RAM to the computer"], explanation: "Updates fix bugs, patch security problems and sometimes add features." },
    ],
  },
  {
    id: "networking",
    name: "Networking",
    description: "How computers connect to each other and the internet",
    questions: [
      { question: "What does LAN stand for?", options: ["Local Area Network", "Large Access Network", "Linked Area Node", "Long Area Network"], explanation: "LAN stands for Local Area Network, like the network in a home or school." },
      { question: "What does a router do?", options: ["Directs data between networks, like your home and the internet", "Stores websites for offline use", "Converts electricity for the computer", "Prints documents over Wi-Fi"], explanation: "A router sends data between networks, such as your home network and the internet." },
      { question: "What is an IP address?", options: ["A unique number that identifies a device on a network", "The password of a Wi-Fi network", "The name of a website", "The speed of an internet connection"], explanation: "An IP address is a unique number that identifies a device on a network." },
      { question: "What does Wi-Fi let devices do?", options: ["Connect to a network without cables", "Charge their batteries without cables", "Store more files", "Run programs faster"], explanation: "Wi-Fi lets devices connect to a network wirelessly." },
      { question: "What does DNS do?", options: ["Translates website names into IP addresses", "Blocks viruses from websites", "Speeds up file downloads", "Stores your saved passwords"], explanation: "DNS turns names like google.com into the IP addresses computers use." },
    ],
  },
];

export function GET() {
  return Response.json({ categories });
}