// constants/navbar.js

export const navbarLinks = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Agenda",
    href: "/agenda",
  },
  {
    label: "Mpasi",
    href: "/mpasi",
    submenu: [
      {
        label: "Mpasi 6 - 8 Bulan",
        href: "/mpasi/6-8-Bulan",
      },
      {
        label: "Mpasi 9 - 11 Bulan",
        href: "/mpasi/9-11-Bulan",
      },
      {
        label: "Mpasi 12 - 23 Bulan",
        href: "/mpasi/12-23-Bulan",
      },
      {
        label: "Snack Mpasi",
        href: "/mpasi/SnackMPasi",
        submenu: [
          {
            label: "Snack 6 - 8 Bulan",
            href: "/mpasi/SnackMPasi/6-8-Bulan",
          },
          {
            label: "Snack 9 - 11 Bulan",
            href: "/mpasi/SnackMPasi/9-11-Bulan",
          },
          {
            label: "Snack 12 - 23 Bulan",
            href: "/mpasi/SnackMPasi/12-23-Bulan",
          },
        ],
      },
    ],
  },
  {
    label: "Informasi",
    href: "/informasi",
    submenu: [
      {
        label: "Gizi Anak",
        href: "/informasi/GiziAnak",
      },
      {
        label: "Gizi Ibu Hamil",
        href: "/informasi/GiziIbuHamil",
      },
      {
        label: "Gizi Umum",
        href: "/informasi/GiziUmum",
      },
    ],
  },
  {
    label: "Status Gizi",
    href: "/statusgizi",
  },
  {
    label: "Kelompok 78",
    href: "/kkn78",
  },
];