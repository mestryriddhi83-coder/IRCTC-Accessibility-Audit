
const trains = [
  { from: "RN", to: "PNVL", name: "Demo Konkan Express", departs: "06:30" },
  { from: "RN", to: "PUNE", name: "Demo Ratnagiri Express", departs: "07:45" },
  { from: "PNVL", to: "PUNE", name: "Demo Panvel Intercity", departs: "08:15" },
  { from: "PNVL", to: "STR", name: "Demo Panvel Satara", departs: "09:00" },
  { from: "PUNE", to: "STR", name: "Demo Pune Satara", departs: "10:20" },
  { from: "PUNE", to: "PNVL", name: "Demo Pune Panvel", departs: "17:10" },
];

function searchTrains(from, to) {
  return trains.filter((t) => t.from === from && t.to === to);
}

module.exports = { searchTrains };