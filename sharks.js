// This file contains the shared shark list for all Sharkdle Sharks - Currently 500+ species
// This file is used to populate the shark list.
// Scientific-name reference: https://en.wikipedia.org/wiki/List_of_sharks
// Added sizes (tiny: 0-3FT small: 3-6FT, medium: 6-10FT, large: 10-20FT. GIANT: 20FT+) 
// and depth (epipelagic zone: 0-200M, mesopelagic zone: 200-1000M, bathypelagic zone: 1000-4000M.)

const sharks = [
            // Cow and Frilled Sharks | Hexanchiformes | Completed
            // Chlamydoselachidae | Hexanchiformes | Chlamydoselachus | 2 species
            { "name": "Frilled Shark", "scientificName": "Chlamydoselachus anguineus", "family": "Chlamydoselachidae", "order": "Hexanchiformes", "genus": "Chlamydoselachus", "size": "Small","depth": "Bathypelagic", "yod": 1884, "OneIn": 210},
            { "name": "Southern African Frilled Shark", "scientificName": "Chlamydoselachus africana", "family": "Chlamydoselachidae", "order": "Hexanchiformes", "genus": "Chlamydoselachus", "size": "Small","depth": "Bathypelagic", "yod": 2009, "OneIn": 14000000},
            // Hexanchidae | Hexanchiformes | Heptranchias | 1 species
            { "name": "Sharp Nose Seven Gill Shark", "scientificName": "Heptranchias perlo", "family": "Hexanchidae", "order": "Hexanchiformes", "genus": "Heptranchias", "size": "Small","depth": "Mesopelagic", "yod": 1788, "OneIn": 3200},
            // Hexanchidae | Hexanchiformes | Hexanchus | 3 species
            { "name": "Blunt Nose Six Gill Shark", "scientificName": "Hexanchus griseus", "family": "Hexanchidae", "order": "Hexanchiformes", "genus": "Hexanchus", "size": "Large","depth": "Bathypelagic", "yod": 1788, "OneIn": 110},
            { "name": "Big Eyed Six Gill Shark", "scientificName": "Hexanchus nakamurai", "family": "Hexanchidae", "order": "Hexanchiformes", "genus": "Hexanchus", "size": "Small","depth": "Bathypelagic", "yod": 1962, "OneIn": 51000000},
            { "name": "Atlantic Big Eye Six Gill Shark", "scientificName": "Hexanchus vitulus", "family": "Hexanchidae", "order": "Hexanchiformes", "genus": "Hexanchus", "size": "Medium","depth": "Bathypelagic", "yod": 1969, "OneIn": 82000},
            // Hexanchidae | Hexanchiformes | Notorynchus | 1 species
            { "name": "Broad Nose Seven Gill Shark", "scientificName": "Notorynchus cepedianus", "family": "Hexanchidae", "order": "Hexanchiformes", "genus": "Notorynchus", "size": "Medium","depth": "Epipelagic", "yod": 1907, "OneIn": 30000},
            // DogFish | Squaliformes | Completed |
            // Centrophoridae | Squaliformes | Centrophorus | 12 species
            { "name": "Dwarf Gulper Shark", "scientificName": "Centrophorus atromarginatus", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Tiny","depth": "Mesopelagic", "yod": 1913, "OneIn": 43000000},
            { "name": "Gulper Shark", "scientificName": "Centrophorus granulosus", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 1801, "OneIn": 140},
            { "name": "Dumb Gulper Shark", "scientificName": "Centrophorus harrissoni", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 1915, "OneIn": 47000},
            { "name": "African Gulper Shark", "scientificName": "Centrophorus lesliei", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 2017, "OneIn": 32000},
            { "name": "Lowfin Gulper Shark", "scientificName": "Centrophorus longipinnis", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 2017, "OneIn": 12},
            { "name": "Small fin Gulper Shark", "scientificName": "Centrophorus moluccensis", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 1860, "OneIn": 420000000},
            { "name": "Seychelles Gulper Shark", "scientificName": "Centrophorus seychellorum", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Tiny","depth": "Mesopelagic", "yod": 2003, "OneIn": 100},
            { "name": "Leaf scale Gulper Shark", "scientificName": "Centrophorus squamosus", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 1788, "OneIn": 230},
            { "name": "Mosaic Gulper Shark", "scientificName": "Centrophorus tessellatus", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 1906, "OneIn": 3400},
            { "name": "Little Gulper Shark", "scientificName": "Centrophorus uyato", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Tiny","depth": "Mesopelagic", "yod": 1810, "OneIn": 22},
            { "name": "Western Gulper Shark", "scientificName": "Centrophorus westraliensis", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 1100000},
            { "name": "Southern Dogfish", "scientificName": "Centrophorus zeehaani", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Centrophorus", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 180},
            // Centrophoridae | Squaliformes | Deania | 4 species
            { "name": "Bird beak Dogfish", "scientificName": "Deania calcea", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Deania", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 190000},
            { "name": "Rough Long nose Dogfish", "scientificName": "Deania hystricosa", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Deania", "size": "Small","depth": "Mesopelagic", "yod": 1906, "OneIn": 23},
            { "name": "Arrow head Dogfish", "scientificName": "Deania profundorum", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Deania", "size": "Small","depth": "Mesopelagic", "yod": 1912, "OneIn": 450000},
            { "name": "Long snout Dogfish", "scientificName": "Deania quadrispinosa", "family": "Centrophoridae", "order": "Squaliformes", "genus": "Deania", "size": "Small","depth": "Mesopelagic", "yod": 1915, "OneIn": 45000000},
            // Dalatiidae | Squaliformes | Dalatias | 1 species
            { "name": "Kite fin Shark", "scientificName": "Dalatias licha", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Dalatias", "size": "Medium","depth": "Mesopelagic", "yod": 1788, "OneIn": 29},
            // Dalatiidae | Squaliformes | Euprotomicroides | 1 species
            { "name": "Tail light Shark", "scientificName": "Euprotomicroides zantedeschia", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Euprotomicroides", "size": "Tiny","depth": "Mesopelagic", "yod": 1966, "OneIn": 61000},
            // Dalatiidae | Squaliformes | Euprotomicrus | 1 species
            { "name": "Pygmy Shark", "scientificName": "Euprotomicrus bispinatus", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Euprotomicrus", "size": "Tiny","depth": "Mesopelagic", "yod": 1824, "OneIn": 450},
            // Dalatiidae | Squaliformes | Heteroscymnoides | 1 species
            { "name": "Long nose Pygmy Shark", "scientificName": "Heteroscymnoides marleyi", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Heteroscymnoides", "size": "Tiny","depth": "Mesopelagic", "yod": 1934, "OneIn": 13000000},
            // Dalatiidae | Squaliformes | Isistius | 2 species
            { "name": "Cookiecutter Shark", "scientificName": "Isistius brasiliensis", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Isistius", "size": "Small","depth": "Mesopelagic", "yod": 1824, "OneIn": 19},
            { "name": "Large tooth Cookiecutter Shark", "scientificName": "Isistius plutodus", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Isistius", "size": "Small","depth": "Mesopelagic", "yod": 1964, "OneIn": 2700},
            // Dalatiidae | Squaliformes | Mollisquama | 2 species
            { "name": "Pocket Shark", "scientificName": "Mollisquama parini", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Mollisquama", "size": "Tiny","depth": "Mesopelagic", "yod": 1984, "OneIn": 8},
            { "name": "American Pocket Shark", "scientificName": "Mollisquama mississippiensis", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Mollisquama", "size": "Tiny","depth": "Mesopelagic", "yod": 2019, "OneIn": 1300},
            { "name": "Small eye Pygmy Shark", "scientificName": "Squaliolus aliae", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Squaliolus", "size": "Tiny","depth": "Mesopelagic", "yod": 1959, "OneIn": 140000},
            { "name": "Spined Pygmy Shark", "scientificName": "Squaliolus laticaudus", "family": "Dalatiidae", "order": "Squaliformes", "genus": "Squaliolus", "size": "Tiny","depth": "Mesopelagic", "yod": 1912, "OneIn": 13},
            // Echinorhinidae | Squaliformes | Echinorhinus | 3 species
            { "name": "Bramble Shark", "scientificName": "Echinorhinus brucus", "family": "Echinorhinidae", "order": "Squaliformes", "genus": "Echinorhinus", "size": "Large","depth": "Mesopelagic", "yod": 1788, "OneIn": 30},
            { "name": "Indian Bramble Shark", "scientificName": "Echinorhinus roinee", "family": "Echinorhinidae", "order": "Squaliformes", "genus": "Echinorhinus", "size": "Large","depth": "Mesopelagic", "yod": 2026, "OneIn": 600000060},
            { "name": "Prickly Shark", "scientificName": "Echinorhinus cookei", "family": "Echinorhinidae", "order": "Squaliformes", "genus": "Echinorhinus", "size": "Large","depth": "Mesopelagic", "yod": 1928, "OneIn": 14},
            // Etmopteridae | Squaliformes | Aculeola | 1 species
            { "name": "Hook tooth Dogfish", "scientificName": "Aculeola nigra", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Aculeola", "size": "Small","depth": "Mesopelagic", "yod": 1959, "OneIn": 52000000},
            // Etmopteridae | Squaliformes | Centroscyllium | 7 species
            { "name": "High fin Dogfish", "scientificName": "Centroscyllium excelsum", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Centroscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1990, "OneIn": 980},
            { "name": "Black Dogfish", "scientificName": "Centroscyllium fabricii", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Centroscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1825, "OneIn": 170000000},
            { "name": "Granular Dogfish", "scientificName": "Centroscyllium granulatum", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Centroscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1887, "OneIn": 44},
            { "name": "Bare skin Dogfish", "scientificName": "Centroscyllium kamoharai", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Centroscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1966, "OneIn": 19000},
            { "name": "Comb tooth Dogfish", "scientificName": "Centroscyllium nigrum", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Centroscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1899, "OneIn": 120000},
            { "name": "Ornate Dogfish", "scientificName": "Centroscyllium ornatum", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Centroscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1889, "OneIn": 130},
            { "name": "White fin Dogfish", "scientificName": "Centroscyllium ritteri", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Centroscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1912, "OneIn": 96000000},
            // Etmopteridae | Squaliformes | Etmopterus | 40 species
            { "name": "Whitecheek Lanternshark", "scientificName": "Etmopterus alphus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2016, "OneIn": 150},
            { "name": "New Zealand Lanternshark", "scientificName": "Etmopterus baxteri", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1957, "OneIn": 210000},
            { "name": "Ninja Lanternshark", "scientificName": "Etmopterus benchleyi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2015, "OneIn": 10},
            { "name": "Blurred Lanternshark", "scientificName": "Etmopterus bigelowi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1993, "OneIn": 4800000},
            { "name": "Short tail Lanternshark", "scientificName": "Etmopterus brachyurus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1912, "OneIn": 35000000},
            { "name": "Barries Lanternshark", "scientificName": "Etmopterus brosei", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2021, "OneIn": 310000000},
            { "name": "Lined Lanternshark", "scientificName": "Etmopterus bullisi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1957, "OneIn": 9},
            { "name": "Broad snout Lanternshark", "scientificName": "Etmopterus burgessi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2006, "OneIn": 20},
            { "name": "Cylindrical Lanternshark", "scientificName": "Etmopterus carteri", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1985, "OneIn": 860000},
            { "name": "Tail spot Lanternshark", "scientificName": "Etmopterus caudistigmus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2002, "OneIn": 96000},
            { "name": "Compagnos Lanternshark", "scientificName": "Etmopterus compagnoi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1990, "OneIn": 15},
            { "name": "Comb tooth Lanternshark", "scientificName": "Etmopterus decacuspidatus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1987, "OneIn": 51},
            { "name": "Pygmy Lanternshark", "scientificName": "Etmopterus fusus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Tiny","depth": "Mesopelagic", "yod": 2002, "OneIn": 16},
            { "name": "Broad band Lanternshark", "scientificName": "Etmopterus gracilispinis", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1968, "OneIn": 730000},
            { "name": "Southern Lanternshark", "scientificName": "Etmopterus granulosus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1880, "OneIn": 27},
            { "name": "Caribbean Lanternshark", "scientificName": "Etmopterus hillianus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1861, "OneIn": 275000000},
            { "name": "Short fin Smooth Lanternshark", "scientificName": "Etmopterus joungi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2011, "OneIn": 11},
            { "name": "Lailas Lanternshark", "scientificName": "Etmopterus lailae", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2017, "OneIn": 420000},
             { "name": "Small eye Lanternshark", "scientificName": "Etmopterus litvinovi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Tiny", "depth": "Mesopelagic", "yod": 1990, "OneIn": 2200000},
            { "name": "Marshas Lanternshark", "scientificName": "Etmopterus marshae", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2018, "OneIn": 35},
            { "name": "Mollers Lanternshark", "scientificName": "Etmopterus molleri", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1939, "OneIn": 4700},
            { "name": "Dwarf Lanternshark", "scientificName": "Etmopterus perryi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Tiny","depth": "Mesopelagic", "yod": 1985, "OneIn": 73000},
            { "name": "African Lanternshark", "scientificName": "Etmopterus polli", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1953, "OneIn": 34000000},
            { "name": "Great Lanternshark", "scientificName": "Etmopterus princeps", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1904, "OneIn": 17},
            { "name": "False Lanternshark", "scientificName": "Etmopterus pseudosqualiolus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2002, "OneIn": 18},
            { "name": "Smooth Lanternshark", "scientificName": "Etmopterus pusillus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 65000000},
            { "name": "Dense scale Lanternshark", "scientificName": "Etmopterus pycnolepis", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1990, "OneIn": 145000000},
            { "name": "West Indian Lanternshark", "scientificName": "Etmopterus robinsi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1997, "OneIn": 640},
            { "name": "Papuan Lanternshark", "scientificName": "Etmopterus samadiae", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2017, "OneIn": 820000},
            { "name": "Fringe fin Lanternshark", "scientificName": "Etmopterus schultzi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1953, "OneIn": 150000},
            { "name": "Sculpted Lanternshark", "scientificName": "Etmopterus sculptus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2011, "OneIn": 25},
            { "name": "Thorny Lanternshark", "scientificName": "Etmopterus sentosus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1976, "OneIn": 340000},
            { "name": "Rasp tooth Dogfish", "scientificName": "Etmopterus sheikoi", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1986, "OneIn": 730},
            { "name": "Velvet belly Lanternshark", "scientificName": "Etmopterus spinax", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1758, "OneIn": 200},
            { "name": "Splendid Lanternshark", "scientificName": "Etmopterus splendidus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1988, "OneIn": 16000},
            { "name": "Bristled Lanternshark", "scientificName": "Etmopterus unicolor", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1912, "OneIn": 295000000},
            { "name": "Traveller Lanternshark", "scientificName": "Etmopterus viator", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2011, "OneIn": 23000},
            { "name": "Hawaiian Lanternshark", "scientificName": "Etmopterus villosus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1905, "OneIn": 21},
            { "name": "Green Lanternshark", "scientificName": "Etmopterus virens", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 1953, "OneIn": 15000000},
            { "name": "West Australian Lanternshark", "scientificName": "Etmopterus westraliensis", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Small","depth": "Mesopelagic", "yod": 2025, "OneIn": 7200000},
            { "name": "Li's Lanternshark", "scientificName": "Etmopterus lii", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Tiny","depth": "Mesopelagic", "yod": 2024, "OneIn": 600000067},
            { "name": "Big Nosed Lanternshark", "scientificName": "Etmopterus bulbosus", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Etmopterus", "size": "Tiny","depth": "Mesopelagic", "yod": 2026, "OneIn": 600000064},
            // Etmopteridae | Squaliformes | Trigonognathus | 1 species
            { "name": "Viper Dogfish", "scientificName": "Trigonognathus kabeyai", "family": "Etmopteridae", "order": "Squaliformes", "genus": "Trigonognathus", "size": "Small","depth": "Bathypelagic", "yod": 1990, "OneIn": 26},
            // Oxynotidae | Squaliformes | Oxynotus | 5 species
            { "name": "Prickly Dogfish", "scientificName": "Oxynotus bruniensis", "family": "Oxynotidae", "order": "Squaliformes", "genus": "Oxynotus", "size": "Medium","depth": "Bathypelagic", "yod": 1893, "OneIn": 5000000},
            { "name": "Caribbean Roughshark", "scientificName": "Oxynotus caribbaeus", "family": "Oxynotidae", "order": "Squaliformes", "genus": "Oxynotus", "size": "Small","depth": "Bathypelagic", "yod": 1961, "OneIn": 2600000},
            { "name": "Angular Roughshark", "scientificName": "Oxynotus centrina", "family": "Oxynotidae", "order": "Squaliformes", "genus": "Oxynotus", "size": "Small","depth": "Bathypelagic", "yod": 1758, "OneIn": 5800},
            { "name": "Japanese Roughshark", "scientificName": "Oxynotus japonicus", "family": "Oxynotidae", "order": "Squaliformes", "genus": "Oxynotus", "size": "Small","depth": "Bathypelagic", "yod": 1985, "OneIn": 110000},
            { "name": "Sail fin Roughshark", "scientificName": "Oxynotus paradoxus", "family": "Oxynotidae", "order": "Squaliformes", "genus": "Oxynotus", "size": "Small","depth": "Bathypelagic", "yod": 1929, "OneIn": 24},
            // Somniosidae | Squaliformes | Centroscymnus | 2 species
            { "name": "Portuguese Dogfish", "scientificName": "Centroscymnus coelolepis", "family": "Somniosidae", "order": "Squaliformes", "genus": "Centroscymnus", "size": "Medium","depth": "Bathypelagic", "yod": 1864, "OneIn": 185000000},
            { "name": "Rough skin Dogfish", "scientificName": "Centroscymnus owstonii", "family": "Somniosidae", "order": "Squaliformes", "genus": "Centroscymnus", "size": "Medium","depth": "Bathypelagic", "yod": 1906, "OneIn": 20000},
            // Somniosidae | Squaliformes | Centroselachus | 1 species
            { "name": "Long nose Velvet Dogfish", "scientificName": "Centroselachus crepidater", "family": "Somniosidae", "order": "Squaliformes", "genus": "Centroselachus", "size": "Medium","depth": "Bathypelagic", "yod": 1864, "OneIn": 46},
            // Somniosidae | Squaliformes | Scymnodalatias | 4 species
            { "name": "White tail Dogfish", "scientificName": "Scymnodalatias albicauda", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodalatias", "size": "Medium","depth": "Bathypelagic", "yod": 1986, "OneIn": 31},
            { "name": "Azores Dogfish", "scientificName": "Scymnodalatias garricki", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodalatias", "size": "Medium","depth": "Bathypelagic", "yod": 1988, "OneIn": 95},
            { "name": "Sparse tooth Dogfish", "scientificName": "Scymnodalatias oligodon", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodalatias", "size": "Medium","depth": "Bathypelagic", "yod": 1988, "OneIn": 35000},
            { "name": "Sherwoods Dogfish", "scientificName": "Scymnodalatias sherwoodi", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodalatias", "size": "Medium","depth": "Bathypelagic", "yod": 1921, "OneIn": 130000},
            // Somniosidae | Squaliformes | Scymnodon | 4 species
            { "name": "Japanese Velvet Dogfish", "scientificName": "Scymnodon ichiharai", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodon", "size": "Medium","depth": "Bathypelagic", "yod": 1984, "OneIn": 60000},
            { "name": "Large spine Velvet Dogfish", "scientificName": "Scymnodon macracanthus", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodon", "size": "Medium","depth": "Bathypelagic", "yod": 1906, "OneIn": 71},
            { "name": "Plunket Shark", "scientificName": "Scymnodon plunketi", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodon", "size": "Medium","depth": "Bathypelagic", "yod": 1910, "OneIn": 32},
            { "name": "Knife tooth Dogfish", "scientificName": "Scymnodon ringens", "family": "Somniosidae", "order": "Squaliformes", "genus": "Scymnodon", "size": "Medium","depth": "Bathypelagic", "yod": 1864, "OneIn": 160},
            // Somniosidae | Squaliformes | Somniosus | 6 species
            { "name": "Southern Sleeper Shark", "scientificName": "Somniosus antarcticus", "family": "Somniosidae", "order": "Squaliformes", "genus": "Somniosus", "size": "Large","depth": "Bathypelagic", "yod": 1939, "OneIn": 86},
            { "name": "Taiwan Sleeper Shark", "scientificName": "Somniosus cheni", "family": "Somniosidae", "order": "Squaliformes", "genus": "Somniosus", "size": "Large","depth": "Bathypelagic", "yod": 2020, "OneIn": 41},
            { "name": "Frog Shark", "scientificName": "Somniosus longus", "family": "Somniosidae", "order": "Squaliformes", "genus": "Somniosus", "size": "Large","depth": "Bathypelagic", "yod": 1912, "OneIn": 36},
            { "name": "Greenland Shark", "scientificName": "Somniosus microcephalus", "family": "Somniosidae", "order": "Squaliformes", "genus": "Somniosus", "size": "Giant","depth": "Bathypelagic", "yod": 1801, "OneIn": 680},
            { "name": "Pacific Sleeper Shark", "scientificName": "Somniosus pacificus", "family": "Somniosidae", "order": "Squaliformes", "genus": "Somniosus", "size": "Large","depth": "Bathypelagic", "yod": 1944, "OneIn": 190000000},
            { "name": "Little Sleeper Shark", "scientificName": "Somniosus rostratus", "family": "Somniosidae", "order": "Squaliformes", "genus": "Somniosus", "size": "Medium","depth": "Bathypelagic", "yod": 1827, "OneIn": 2400},
            // Somniosidae | Squaliformes | Zameus | 1 species
            { "name": "Velvet Dogfish", "scientificName": "Zameus squamulosus", "family": "Somniosidae", "order": "Squaliformes", "genus": "Zameus", "size": "Medium","depth": "Bathypelagic", "yod": 1877, "OneIn": 6900},
            // Squalidae | Squaliformes | Cirrhigaleus | 3 species
            { "name": "Rough skin Spurdog", "scientificName": "Cirrhigaleus asper", "family": "Squalidae", "order": "Squaliformes", "genus": "Cirrhigaleus", "size": "Small","depth": "Mesopelagic", "yod": 1973, "OneIn": 670},
            { "name": "Southern Mandarin Dogfish", "scientificName": "Cirrhigaleus australis", "family": "Squalidae", "order": "Squaliformes", "genus": "Cirrhigaleus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 1100},
            { "name": "Mandarin Dogfish", "scientificName": "Cirrhigaleus barbifer", "family": "Squalidae", "order": "Squaliformes", "genus": "Cirrhigaleus", "size": "Small","depth": "Mesopelagic", "yod": 1912, "OneIn": 5900},
            // Squalidae | Squaliformes | Squalus | 41 species
            { "name": "Spiny Dogfish", "scientificName": "Squalus acanthias", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1758, "OneIn": 63000},
            { "name": "Blunt nose Spiny Dogfish", "scientificName": "Squalus acutipinnis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1908, "OneIn": 45},
            { "name": "Brazilian Whitetail Dogfish", "scientificName": "Squalus albicaudus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2016, "OneIn": 34},
            { "name": "Eastern High fin Spurdog", "scientificName": "Squalus albifrons", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 160000},
            { "name": "Western High fin Spurdog", "scientificName": "Squalus altipinnis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 16000000},
            { "name": "Northeastern Brazilian Dogfish", "scientificName": "Squalus bahiensis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2016, "OneIn": 990},
            { "name": "Long nosed African Spurdog", "scientificName": "Squalus bassi", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2017, "OneIn": 39},
            { "name": "Long nose Spurdog", "scientificName": "Squalus blainville", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1827, "OneIn": 76000},
            { "name": "Japanese Short nose Spurdog", "scientificName": "Squalus brevirostris", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1917, "OneIn": 37},
            { "name": "Big head Spurdog", "scientificName": "Squalus bucephalus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 47},
            { "name": "Green eye Spurdog", "scientificName": "Squalus chloroculus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 42},
            { "name": "Gulf Dogfish", "scientificName": "Squalus clarkae", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2018, "OneIn": 33},
            { "name": "Fat spine Spurdog", "scientificName": "Squalus crassispinus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 200000000},
            { "name": "Cuban Dogfish", "scientificName": "Squalus cubensis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1936, "OneIn": 1300000},
            { "name": "Edmunds Spurdog", "scientificName": "Squalus edmundsi", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 33000000},
            { "name": "Taiwan Spurdog", "scientificName": "Squalus formosus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2011, "OneIn": 200000},
            { "name": "Eastern Long nose Spurdog", "scientificName": "Squalus grahami", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 245000000},
            { "name": "Northern Spiny Dogfish", "scientificName": "Squalus griffini", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1931, "OneIn": 630000},
            { "name": "Hawaiian Dogfish", "scientificName": "Squalus hawaiiensis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2018, "OneIn": 460},
            { "name": "Indonesian Short snout Spurdog", "scientificName": "Squalus hemipinnis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 9400000},
            { "name": "Japanese Spurdog", "scientificName": "Squalus japonicus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1908, "OneIn": 26000000},
            { "name": "Seychelles Spurdog", "scientificName": "Squalus lalannei", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2003, "OneIn": 1700000},
            { "name": "Atlantic Lobefin Dogfish", "scientificName": "Squalus lobularis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2016, "OneIn": 240},
            { "name": "Malagasy Skinny Spurdog", "scientificName": "Squalus mahia", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2017, "OneIn": 66000000},
            { "name": "Smiths Dogfish", "scientificName": "Squalus margaretsmithae", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2017, "OneIn": 540000},
            { "name": "Short nose Spurdog", "scientificName": "Squalus megalops", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1881, "OneIn": 60},
            { "name": "Black tailed Spurdog", "scientificName": "Squalus melanurus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1979, "OneIn": 5000},
            { "name": "Short spine Spurdog", "scientificName": "Squalus mitsukurii", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1903, "OneIn": 790000},
            { "name": "Indonesian Greeneye Spurdog", "scientificName": "Squalus montalbani", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1931, "OneIn": 40},
            { "name": "Western Long nose Spurdog", "scientificName": "Squalus nasutus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 43},
            { "name": "Bar tail Spurdog", "scientificName": "Squalus notocaudatus", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 220000},
            { "name": "Humpback Dogfish", "scientificName": "Squalus quasimodo", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2016, "OneIn": 180000},
            { "name": "Cyrano Spurdog", "scientificName": "Squalus rancureli", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1979, "OneIn": 22000000},
            { "name": "Kermadec Spiny Dogfish", "scientificName": "Squalus raoulensis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 38},
            { "name": "Shirais Spurdog", "scientificName": "Squalus shiraii", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 2020, "OneIn": 120},
            { "name": "Pacific Spiny Dogfish", "scientificName": "Squalus suckleyi", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Small","depth": "Mesopelagic", "yod": 1854, "OneIn": 4100},
            { "name": "Indian Spurdog", "scientificName": "Squalus hima", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Tiny","depth": "Mesopelagic", "yod": 2024, "OneIn": 600000068},
            { "name": "La Reunion Longspine Spurdog", "scientificName": "Squalus longispinis", "family": "Squalidae", "order": "Squaliformes", "genus": "Squalus", "size": "Tiny","depth": "Mesopelagic", "yod": 2023, "OneIn": 600000079},
            // Saw Sharks | Pristiophoriformes | Completed
            // Pristiophoridae | Pristiophoriformes | Pliotrema | 3 species
            { "name": "Annas Six Gill Saw Shark", "scientificName": "Pliotrema annae", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pliotrema", "size": "Medium","depth": "Mesopelagic", "yod": 2020, "OneIn": 6600},
            { "name": "Kajas Six Gill Saw Shark", "scientificName": "Pliotrema kajae", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pliotrema", "size": "Medium","depth": "Mesopelagic", "yod": 2020, "OneIn": 240000},
            { "name": "Six Gill Saw Shark", "scientificName": "Pliotrema warreni", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pliotrema", "size": "Medium","depth": "Mesopelagic", "yod": 1906, "OneIn": 17000000},
            // Pristiophoridae | Pristiophoriformes | Pristiophorus | 8 species
            { "name": "Long Nose Saw Shark", "scientificName": "Pristiophorus cirratus", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Medium","depth": "Mesopelagic", "yod": 1794, "OneIn": 85000000},
            { "name": "Short Nose Saw Shark", "scientificName": "Pristiophorus nudipinnis", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Medium","depth": "Mesopelagic", "yod": 1870, "OneIn": 40000000},
            { "name": "Japanese Saw Shark", "scientificName": "Pristiophorus japonicus", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Medium","depth": "Mesopelagic", "yod": 1870, "OneIn": 300000},
            { "name": "Bahamas Saw Shark", "scientificName": "Pristiophorus schroederi", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Medium","depth": "Mesopelagic", "yod": 1960, "OneIn": 1000},
            { "name": "African Saw Shark", "scientificName": "Pristiophorus nancyae", "family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Medium","depth": "Mesopelagic", "yod": 1960, "OneIn": 7300},
            { "name": "Tropical Saw Shark", "scientificName": "Pristiophorus delicatus","family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Medium","depth": "Mesopelagic", "yod": 2008, "OneIn": 58},
            { "name": "Lanas Saw Shark", "scientificName": "Pristiophorus lanae","family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Medium","depth": "Mesopelagic", "yod": 2013, "OneIn": 2800},
            { "name": "African Dwarf Saw Shark", "scientificName": "Pristiophorus nancyae","family": "Pristiophoridae", "order": "Pristiophoriformes", "genus": "Pristiophorus", "size": "Small","depth": "Mesopelagic", "yod": 2011, "OneIn": 1400},
            // Angel Sharks | Squantiniformes | Completed
            // Squatinidae | Squantiniformes | Squatina | 28 species
            { "name": "Eastern Angel Shark", "scientificName": "Squatina albipunctata", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2008, "OneIn": 66},
            { "name": "African Angel Shark", "scientificName": "Squatina africana", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1908, "OneIn": 27000},
            { "name": "Atlantic Angel Shark", "scientificName": "Squatina dumeril", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1818, "OneIn": 22000},
            { "name": "Short Crested Angel Shark", "scientificName": "Squatina mapama", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2021, "OneIn": 28},
            { "name": "Clouded Angel Shark", "scientificName": "Squatina nebulosa", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1906, "OneIn": 67},
            { "name": "Hidden Angel Shark", "scientificName": "Squatina occulta", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1992, "OneIn": 44000000},
            { "name": "Angel Shark", "scientificName": "Squatina squatina", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1758, "OneIn": 970},
            { "name": "Saw Back Angel Shark", "scientificName": "Squatina aculeata","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1829, "OneIn": 11000000},
            { "name": "Argentine Angel Shark", "scientificName": "Squatina argentina","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1930, "OneIn": 49},
            { "name": "Chilean Angel Shark", "scientificName": "Squatina armata","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1887, "OneIn": 54000000},
            { "name": "Australian Angel Shark", "scientificName": "Squatina australis","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1906, "OneIn": 5200000},
            { "name": "Philippines Angel Shark", "scientificName": "Squatina caillieti","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2011, "OneIn": 52},
            { "name": "Pacific Angel Shark", "scientificName": "Squatina californica","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1859, "OneIn": 50},
            { "name": "Davids Angel Shark", "scientificName": "Squatina david","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2016, "OneIn": 54},
            { "name": "Taiwan Angel Shark", "scientificName": "Squatina formosa","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1972, "OneIn": 840},
            { "name": "Angular Angel Shark", "scientificName": "Squatina guggenheim","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1936, "OneIn": 170},
            { "name": "Disparate Angel Shark", "scientificName": "Squatina heteroptera","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2007, "OneIn": 53},
            { "name": "Japanese Angel Shark", "scientificName": "Squatina japonica","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1858, "OneIn": 34000},
            { "name": "Leas Angel Shark", "scientificName": "Squatina leae", "family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2023, "OneIn": 15000},
            { "name": "Indonesian Angel Shark", "scientificName": "Squatina legnota","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2008, "OneIn": 250},
            { "name": "Mexican Angel Shark", "scientificName": "Squatina mexicana","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2007, "OneIn": 27000000},
            { "name": "SmoothBack Angel Shark", "scientificName": "Squatina oculata","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1840, "OneIn": 13000},
            { "name": "Western Angel Shark", "scientificName": "Squatina pseudocellata","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2008, "OneIn": 48},
            { "name": "Ornate Angel Shark", "scientificName": "Squatina tergocellata","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1914, "OneIn": 155000000},
            { "name": "Ocellated Angel Shark", "scientificName": "Squatina tergocellatoides","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 1963, "OneIn": 470000},
            { "name": "Varis Angel Shark", "scientificName": "Squatina varii","family": "Squatinidae", "order": "Squantiniformes", "genus": "Squatina", "size": "Medium","depth": "Epipelagic", "yod": 2018, "OneIn": 910},
            // BullHead Sharks | Heterodontiformes | Completed
            // Heterodontidae | Heterodontiformes | Heterodontus | 10 species
            { "name": "Horn Shark", "scientificName": "Heterodontus francisci", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1855, "OneIn": 70000000},
            { "name": "Crested Bullhead Shark", "scientificName": "Heterodontus galeatus", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1870, "OneIn": 59},
            { "name": "Japanese Bullhead Shark", "scientificName": "Heterodontus japonicus", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1884, "OneIn": 59000000},
            { "name": "Painted Hornshark", "scientificName": "Heterodontus marshallae", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 2023, "OneIn": 5300},
            { "name": "Mexican Hornshark", "scientificName": "Heterodontus mexicanus", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1972, "OneIn": 64},
            { "name": "Oman Bullhead Shark", "scientificName": "Heterodontus omanensis", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 2005, "OneIn": 270},
            { "name": "Port Jackson Shark", "scientificName": "Heterodontus portusjacksoni", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1793, "OneIn": 170000},
            { "name": "Galapagos Bullhead Shark", "scientificName": "Heterodontus quoyi", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1840, "OneIn": 280},
            { "name": "White spotted Bullhead Shark", "scientificName": "Heterodontus ramalheira", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1949, "OneIn": 23000000},
            { "name": "Zebra Bullhead Shark", "scientificName": "Heterodontus zebra", "family": "Heterodontidae", "order": "Heterodontiformes", "genus": "Heterodontus", "size": "Small","depth": "Epipelagic", "yod": 1831, "OneIn": 4500},
            // Mackerel Sharks | Lamniformes | Completed
            // Alopiidae | Lamniformes | Alopias | 3 species
            { "name": "Pelagic Thresher Shark", "scientificName": "Alopias pelagicus", "family": "Alopiidae", "order": "Lamniformes", "genus": "Alopias", "size": "Large","depth": "Epipelagic", "yod": 1935, "OneIn": 710000},
            { "name": "Big eye Thresher Shark", "scientificName": "Alopias superciliosus", "family": "Alopiidae", "order": "Lamniformes", "genus": "Alopias", "size": "Large","depth": "Mesopelagic", "yod": 1841, "OneIn": 80},
            { "name": "Common Thresher Shark", "scientificName": "Alopias vulpinus", "family": "Alopiidae", "order": "Lamniformes", "genus": "Alopias", "size": "Large","depth": "Epipelagic", "yod": 1788, "OneIn": 1200},
            // Cetorhinidae | Lamniformes | Cetorhinus | 1 species
            { "name": "Basking Shark", "scientificName": "Cetorhinus maximus", "family": "Cetorhinidae", "order": "Lamniformes", "genus": "Cetorhinus", "size": "Giant","depth": "Epipelagic", "yod": 1765, "OneIn": 24000000},
            // Lamnidae | Lamniformes | Carcharodon | 1 species
            { "name": "White Shark", "scientificName": "Carcharodon carcharias", "family": "Lamnidae", "order": "Lamniformes", "genus": "Carcharodon", "size": "Large","depth": "Epipelagic", "yod": 1758, "OneIn": 6000},
            // Lamnidae | Lamniformes | Isurus | 2 species
            { "name": "Short fin Mako", "scientificName": "Isurus oxyrinchus", "family": "Lamnidae", "order": "Lamniformes", "genus": "Isurus", "size": "Large","depth": "Epipelagic", "yod": 1810, "OneIn": 72},
            { "name": "Long fin Mako", "scientificName": "Isurus paucus", "family": "Lamnidae", "order": "Lamniformes", "genus": "Isurus", "size": "Large","depth": "Epipelagic", "yod": 1966, "OneIn": 4600000},
            // Lamnidae | Lamniformes | Lamna | 2 species
            { "name": "Salmon Shark", "scientificName": "Lamna ditropis", "family": "Lamnidae", "order": "Lamniformes", "genus": "Lamna", "size": "Medium","depth": "Epipelagic", "yod": 1947, "OneIn": 260000000},
            { "name": "Porbeagle Shark", "scientificName": "Lamna nasus", "family": "Lamnidae", "order": "Lamniformes", "genus": "Lamna", "size": "Medium","depth": "Epipelagic", "yod": 1788, "OneIn": 61},
            // Megachasmidae | Lamniformes | Megachasma | 1 species
            { "name": "Megamouth Shark", "scientificName": "Megachasma pelagios", "family": "Megachasmidae", "order": "Lamniformes", "genus": "Megachasma", "size": "Large","depth": "Mesopelagic", "yod": 1983, "OneIn": 91},
            // Mitsukurinidae | Lamniformes | Mitsukurina | 1 species
            { "name": "Goblin Shark", "scientificName": "Mitsukurina owstoni", "family": "Mitsukurinidae", "order": "Lamniformes", "genus": "Mitsukurina", "size": "Large","depth": "Bathypelagic", "yod": 1898, "OneIn": 56},
            // Odontaspididae | Lamniformes | Carcharias | 1 species
            { "name": "Sand Tiger Shark", "scientificName": "Carcharias taurus", "family": "Odontaspididae", "order": "Lamniformes", "genus": "Carcharias", "size": "Large","depth": "Epipelagic", "yod": 1810, "OneIn": 250000000},
            // Odontaspididae | Lamniformes | Odontaspis | 2 species
            { "name": "Small tooth Sandtiger Shark", "scientificName": "Odontaspis ferox", "family": "Odontaspididae", "order": "Lamniformes", "genus": "Odontaspis", "size": "Large","depth": "Epipelagic", "yod": 1810, "OneIn": 21000},
            { "name": "Big eye Sand Tiger Shark", "scientificName": "Odontaspis noronhai", "family": "Odontaspididae", "order": "Lamniformes", "genus": "Odontaspis", "size": "Large","depth": "Mesopelagic", "yod": 1955, "OneIn": 62},
            // Pseudocarchariidae | Lamniformes | Pseudocarcharias | 1 species
            { "name": "Crocodile Shark", "scientificName": "Pseudocarcharias kamoharai", "family": "Pseudocarchariidae", "order": "Lamniformes", "genus": "Pseudocarcharias", "size": "Small","depth": "Mesopelagic", "yod": 1936, "OneIn": 260000},
            // Carpet Sharks | Orectolobiformes | Completed
            // Brachaeluridae | Orectolobiformes | Brachaelurus | 2 species
            { "name": "Blue grey Carpetshark", "scientificName": "Brachaelurus colcloughi", "family": "Brachaeluridae", "order": "Orectolobiformes", "genus": "Brachaelurus", "size": "Small","depth": "Epipelagic", "yod": 1908, "OneIn": 57},
            { "name": "Blind Shark", "scientificName": "Brachaelurus waddi", "family": "Brachaeluridae", "order": "Orectolobiformes", "genus": "Brachaelurus", "size": "Small","depth": "Epipelagic", "yod": 1801, "OneIn": 74},
            // Ginglymostomatidae | Orectolobiformes | Ginglymostoma | 2 species
            { "name": "Nurse Shark", "scientificName": "Ginglymostoma cirratum", "family": "Ginglymostomatidae", "order": "Orectolobiformes", "genus": "Ginglymostoma", "size": "Medium","depth": "Epipelagic", "yod": 1788, "OneIn": 99000000},
            { "name": "Pacific Nurse Shark", "scientificName": "Ginglymostoma unami", "family": "Ginglymostomatidae", "order": "Orectolobiformes", "genus": "Ginglymostoma", "size": "Medium","depth": "Epipelagic", "yod": 2015, "OneIn": 7300000},
            // Ginglymostomatidae | Orectolobiformes | Nebrius | 1 species
            { "name": "Tawny Nurse Shark", "scientificName": "Nebrius ferrugineus", "family": "Ginglymostomatidae", "order": "Orectolobiformes", "genus": "Nebrius", "size": "Medium","depth": "Epipelagic", "yod": 1831, "OneIn": 29000000},
            // Ginglymostomatidae | Orectolobiformes | Pseudoginglymostoma | 1 species
            { "name": "Short tail Nurse Shark", "scientificName": "Pseudoginglymostoma brevicaudatum", "family": "Ginglymostomatidae", "order": "Orectolobiformes", "genus": "Pseudoginglymostoma", "size": "Medium","depth": "Epipelagic", "yod": 1867, "OneIn": 4400},
            // Hemiscylliidae | Orectolobiformes | Chiloscyllium | 7 species
            { "name": "Arabian Carpetshark", "scientificName": "Chiloscyllium arabicum", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Chiloscyllium", "size": "Small","depth": "Epipelagic", "yod": 1980, "OneIn": 31000},
            { "name": "Burmese Bamboo Shark", "scientificName": "Chiloscyllium burmensis", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Chiloscyllium", "size": "Small","depth": "Epipelagic", "yod": 1983, "OneIn": 125000000},
            { "name": "Grey Bamboo Shark", "scientificName": "Chiloscyllium griseum", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Chiloscyllium", "size": "Small","depth": "Epipelagic", "yod": 1838, "OneIn": 55},
            { "name": "Hasselts Bamboo Shark", "scientificName": "Chiloscyllium hasselti", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Chiloscyllium", "size": "Small","depth": "Epipelagic", "yod": 1852, "OneIn": 68},
            { "name": "Slender Bamboo Shark", "scientificName": "Chiloscyllium indicum", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Chiloscyllium", "size": "Small","depth": "Epipelagic", "yod": 1789, "OneIn": 190},
            { "name": "White spotted Bamboo Shark", "scientificName": "Chiloscyllium plagiosum", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Chiloscyllium", "size": "Small","depth": "Epipelagic", "yod": 1830, "OneIn": 110000000},
            { "name": "Brown banded Bamboo Shark", "scientificName": "Chiloscyllium punctatum", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Chiloscyllium", "size": "Small","depth": "Epipelagic", "yod": 1838, "OneIn": 230000},
            // Hemiscylliidae | Orectolobiformes | Hemiscyllium | 9 species
            { "name": "Indonesian Speckled Carpetshark", "scientificName": "Hemiscyllium freycineti", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 1824, "OneIn": 220},
            { "name": "Cenderawasih Epaulette Shark", "scientificName": "Hemiscyllium galei", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 2008, "OneIn": 7700},
            { "name": "Papuan Epaulette Shark", "scientificName": "Hemiscyllium hallstromi", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 1967, "OneIn": 76},
            { "name": "Halmahera Epaulette Shark", "scientificName": "Hemiscyllium halmahera", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 2013, "OneIn": 58000},
            { "name": "Triton Epaulette Shark", "scientificName": "Hemiscyllium henryi", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 2008, "OneIn": 11000},
            { "name": "Leopard Epaulette Shark", "scientificName": "Hemiscyllium michaeli", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 2010, "OneIn": 63},
            { "name": "Epaulette Shark", "scientificName": "Hemiscyllium ocellatum", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Small","depth": "Epipelagic", "yod": 1788, "OneIn": 1800000},
            { "name": "Hooded Carpetshark", "scientificName": "Hemiscyllium strahani", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 1967, "OneIn": 250000},
            { "name": "Speckled Carpetshark", "scientificName": "Hemiscyllium trispeculare", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Small","depth": "Epipelagic", "yod": 1843, "OneIn": 4600},
            { "name": "Dudgeon's Walking Shark", "scientificName": "Hemiscyllium dudgeonae", "family": "Hemiscylliidae", "order": "Orectolobiformes", "genus": "Hemiscyllium", "size": "Tiny","depth": "Epipelagic", "yod": 2026, "OneIn": 600000061},
            // Orectolobidae | Orectolobiformes | Eucrossorhinus | 1 species
            { "name": "Tasselled Wobbegong", "scientificName": "Eucrossorhinus dasypogon", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Eucrossorhinus", "size": "Medium","depth": "Epipelagic", "yod": 1867, "OneIn": 80000000},
            // Orectolobidae | Orectolobiformes | Orectolobus | 10 species
            { "name": "Floral Banded Wobbegong", "scientificName": "Orectolobus floridus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 2008, "OneIn": 270000},
            { "name": "Banded Wobbegong", "scientificName": "Orectolobus halei", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 1940, "OneIn": 96},
            { "name": "Western Wobbegong", "scientificName": "Orectolobus hutchinsi", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 2006, "OneIn": 79},
            { "name": "Japanese Wobbegong", "scientificName": "Orectolobus japonicus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 1906, "OneIn": 48000000},
            { "name": "Indonesian Wobbegong", "scientificName": "Orectolobus leptolineatus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 2010, "OneIn": 25000},
            { "name": "Spotted Wobbegong", "scientificName": "Orectolobus maculatus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 1788, "OneIn": 78},
            { "name": "Ornate Wobbegong", "scientificName": "Orectolobus ornatus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 1883, "OneIn": 77},
            { "name": "Dwarf Spotted Wobbegong", "scientificName": "Orectolobus parvimaculatus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 2008, "OneIn": 300},
            { "name": "Network Wobbegong", "scientificName": "Orectolobus reticulatus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 2008, "OneIn": 28000000},
            { "name": "Northern Wobbegong", "scientificName": "Orectolobus wardi", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Orectolobus", "size": "Medium","depth": "Epipelagic", "yod": 1939, "OneIn": 39000},
            // Orectolobidae | Orectolobiformes | Sutorectus | 1 species
            { "name": "Cobbler Wobbegong", "scientificName": "Sutorectus tentaculatus", "family": "Orectolobidae", "order": "Orectolobiformes", "genus": "Sutorectus", "size": "Medium","depth": "Epipelagic", "yod": 1864, "OneIn": 5200},
            // Parascylliidae | Orectolobiformes | Cirrhoscyllium | 3 species
            { "name": "Barbel throat Carpetshark", "scientificName": "Cirrhoscyllium expolitum", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Cirrhoscyllium", "size": "Small","depth": "Epipelagic", "yod": 1913, "OneIn": 2300},
            { "name": "Taiwan Saddled Carpetshark", "scientificName": "Cirrhoscyllium formosanum", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Cirrhoscyllium", "size": "Small","depth": "Epipelagic", "yod": 1959, "OneIn": 14000},
            { "name": "Saddle Carpetshark", "scientificName": "Cirrhoscyllium japonicum", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Cirrhoscyllium", "size": "Small","depth": "Epipelagic", "yod": 1943, "OneIn": 620},
            // Parascylliidae | Orectolobiformes | Parascyllium | 5 species
            { "name": "Collared Carpetshark", "scientificName": "Parascyllium collare", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Parascyllium", "size": "Small","depth": "Epipelagic", "yod": 1888, "OneIn": 83},
            { "name": "Elongated Carpetshark", "scientificName": "Parascyllium elongatum", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Parascyllium", "size": "Small","depth": "Epipelagic", "yod": 2008, "OneIn": 41000},
            { "name": "Rusty Carpetshark", "scientificName": "Parascyllium ferrugineum", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Parascyllium", "size": "Small","depth": "Epipelagic", "yod": 1911, "OneIn": 73},
            { "name": "Ginger Carpetshark", "scientificName": "Parascyllium sparsimaculatum", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Parascyllium", "size": "Small","depth": "Epipelagic", "yod": 2002, "OneIn": 18000000},
            { "name": "Necklace Carpetshark", "scientificName": "Parascyllium variolatum", "family": "Parascylliidae", "order": "Orectolobiformes", "genus": "Parascyllium", "size": "Small","depth": "Epipelagic", "yod": 1853, "OneIn": 70},
            // Rhincodontidae | Orectolobiformes | Rhincodon | 1 species
            { "name": "Whale Shark", "scientificName": "Rhincodon typus", "family": "Rhincodontidae", "order": "Orectolobiformes", "genus": "Rhincodon", "size": "Giant","depth": "Epipelagic", "yod": 1828, "OneIn": 82},
            // Stegostomatidae | Orectolobiformes | Stegostoma | 1 species
            { "name": "Zebra Shark", "scientificName": "Stegostoma fasciatum", "family": "Stegostomatidae", "order": "Orectolobiformes", "genus": "Stegostoma", "size": "Medium","depth": "Epipelagic", "yod": 1783, "OneIn": 12000},
            // Ground Sharks | Carcharhiniformes | In Progress
            // Carcharhinidae | Carcharhiniformes | Carcharhinus | 37 species
            { "name": "Blacknose Shark", "scientificName": "Carcharhinus acronotus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1860, "OneIn": 900000},
            { "name": "Silvertip Shark", "scientificName": "Carcharhinus albimarginatus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Large","depth": "Epipelagic", "yod": 1837, "OneIn": 65},
            { "name": "Bignose Shark", "scientificName": "Carcharhinus altimus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1950, "OneIn": 1800},
            { "name": "Graceful Shark", "scientificName": "Carcharhinus amblyrhynchoides", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Small","depth": "Epipelagic", "yod": 1934, "OneIn": 920000},
            { "name": "Grey Reef Shark", "scientificName": "Carcharhinus amblyrhynchos", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1856, "OneIn": 88},
            { "name": "Blacktip Reef Shark", "scientificName": "Carcharhinus melanopterus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1824, "OneIn": 96},
            { "name": "Pigeye Shark", "scientificName": "Carcharhinus amboinensis", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 2100},
            { "name": "Borneo Shark", "scientificName": "Carcharhinus borneensis", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Small","depth": "Epipelagic", "yod": 1858, "OneIn": 500000000},
            { "name": "Copper Shark", "scientificName": "Carcharhinus brachyurus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1870, "OneIn": 310},
            { "name": "Spinner Shark", "scientificName": "Carcharhinus brevipinna", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 68000},
            { "name": "Nervous Shark", "scientificName": "Carcharhinus cautus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1945, "OneIn": 310000},
            { "name": "Pacific Smalltail Shark", "scientificName": "Carcharhinus cerdale", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Small","depth": "Epipelagic", "yod": 1898, "OneIn": 280000},
            { "name": "Coates Shark", "scientificName": "Carcharhinus coatesi", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Small","depth": "Epipelagic", "yod": 1939, "OneIn": 84},
            { "name": "Whitecheek Shark", "scientificName": "Carcharhinus dussumieri", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 53000},
            { "name": "Silky Shark", "scientificName": "Carcharhinus falciformis", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Large","depth": "Epipelagic", "yod": 1839, "OneIn": 700000},
            { "name": "Creek Whaler", "scientificName": "Carcharhinus fitzroyensis", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1943, "OneIn": 7500},
            { "name": "Galapagos Shark", "scientificName": "Carcharhinus galapagensis", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1905, "OneIn": 81},
            { "name": "Pondicherry Shark", "scientificName": "Carcharhinus hemiodon", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Small","depth": "Epipelagic", "yod": 1839, "OneIn": 85},
            { "name": "Humans Whaler Shark", "scientificName": "Carcharhinus humani", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 2014, "OneIn": 205000000},
            { "name": "Finetooth Shark", "scientificName": "Carcharhinus isodon", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 8300},
            { "name": "Smooth Tooth Blacktip Shark", "scientificName": "Carcharhinus leiodon", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1985, "OneIn": 3100},
            { "name": "Bull Shark", "scientificName": "Carcharhinus leucas", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 7200},
            { "name": "Blacktip Shark", "scientificName": "Carcharhinus limbatus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 87},
            { "name": "Oceanic Whitetip Shark", "scientificName": "Carcharhinus longimanus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Large","depth": "Epipelagic", "yod": 1861, "OneIn": 350},
            { "name": "Hardnose Shark", "scientificName": "Carcharhinus macloti", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 100000000},
            // Leaderboard PFP: Port Jackson Shark uses Shark19.png
            { "name": "Dusky Shark", "scientificName": "Carcharhinus obscurus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Large","depth": "Epipelagic", "yod": 1818, "OneIn": 97},
            { "name": "Lost Shark", "scientificName": "Carcharhinus obsoletus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 2019, "OneIn": 68000000},
            { "name": "Caribbean Reef Shark", "scientificName": "Carcharhinus perezi", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Large","depth": "Epipelagic", "yod": 1876, "OneIn": 12000000},
            { "name": "Sandbar Shark", "scientificName": "Carcharhinus plumbeus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Large","depth": "Epipelagic", "yod": 1827, "OneIn": 1500},
            { "name": "Smalltail Shark", "scientificName": "Carcharhinus porosus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Small","depth": "Epipelagic", "yod": 1839, "OneIn": 17000},
            { "name": "Blackspot Shark", "scientificName": "Carcharhinus sealei", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1913, "OneIn": 18000},
            { "name": "Night Shark", "scientificName": "Carcharhinus signatus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Mesopelagic", "yod": 1868, "OneIn": 100000},
            { "name": "Spottail Shark", "scientificName": "Carcharhinus sorrah", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1839, "OneIn": 370000},
            { "name": "Australian Blacktip Shark", "scientificName": "Carcharhinus tilstoni", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1950, "OneIn": 24000},
            { "name": "Indonesian Whaler Shark", "scientificName": "Carcharhinus tjutjot", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Carcharhinus", "size": "Medium","depth": "Epipelagic", "yod": 1852, "OneIn": 29000},
            // Carcharhinidae | Carcharhiniformes | Galeocerdo | 1 species
            { "name": "Tiger Shark", "scientificName": "Galeocerdo cuvier", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Galeocerdo", "size": "Large","depth": "Epipelagic", "yod": 1822, "OneIn": 33000},
            // Carcharhinidae | Carcharhiniformes | Glyphis | 3 species
            { "name": "Ganges Shark", "scientificName": "Glyphis gangeticus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Glyphis", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 94},
            { "name": "Northern River Shark", "scientificName": "Glyphis garricki", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Glyphis", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 98},
            { "name": "Speartooth Shark", "scientificName": "Glyphis glyphis", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Glyphis", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 93},
            // Carcharhinidae | Carcharhiniformes | Isogomphodon | 1 species
            { "name": "Daggernose Shark", "scientificName": "Isogomphodon oxyrhynchus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Isogomphodon", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 455000000},
            // Carcharhinidae | Carcharhiniformes | Lamiopsis | 2 species
            { "name": "Broadfin Shark", "scientificName": "Lamiopsis temmincki", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Lamiopsis", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 93000000},
            { "name": "Borneo Broadfin Shark", "scientificName": "Lamiopsis tephrodes", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Lamiopsis", "size": "Small","depth": "Mesopelagic", "yod": 1905, "OneIn": 69},
            // Carcharhinidae | Carcharhiniformes | Loxodon | 1 species
            { "name": "Sliteye Shark", "scientificName": "Loxodon macrorhinus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Loxodon", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 2900},
            // Carcharhinidae | Carcharhiniformes | Nasolamia | 1 species
            { "name": "Whitenose Shark", "scientificName": "Nasolamia velox", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Nasolamia", "size": "Small","depth": "Mesopelagic", "yod": 1898, "OneIn": 620000},
            // Carcharhinidae | Carcharhiniformes | Negaprion | 2 species
            { "name": "Sicklefin Lemon Shark", "scientificName": "Negaprion acutidens", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Negaprion", "size": "Medium","depth": "Epipelagic", "yod": 1837, "OneIn": 365000000},
            { "name": "Lemon Shark", "scientificName": "Negaprion brevirostris", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Negaprion", "size": "Medium","depth": "Epipelagic", "yod": 1868, "OneIn": 630},
            // Carcharhinidae | Carcharhiniformes | Prionace | 1 species
            { "name": "Blue Shark", "scientificName": "Prionace glauca", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Prionace", "size": "Large","depth": "Epipelagic", "yod": 1758, "OneIn": 290000},
            // Carcharhinidae | Carcharhiniformes | Rhizoprionodon | 7 species
            { "name": "Milk Shark", "scientificName": "Rhizoprionodon acutus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Rhizoprionodon", "size": "Small","depth": "Epipelagic", "yod": 1837, "OneIn": 64000000},
            { "name": "Brazilian Sharpnose Shark", "scientificName": "Rhizoprionodon lalandii", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Rhizoprionodon", "size": "Small","depth": "Epipelagic", "yod": 1839, "OneIn": 92},
            { "name": "Pacific Sharpnose Shark", "scientificName": "Rhizoprionodon longurio", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Rhizoprionodon", "size": "Small","depth": "Epipelagic", "yod": 1882, "OneIn": 2200},
            { "name": "Grey Sharpnose Shark", "scientificName": "Rhizoprionodon oligolinx", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Rhizoprionodon", "size": "Small","depth": "Epipelagic", "yod": 1964, "OneIn": 330000},
            { "name": "Caribbean Sharpnose Shark", "scientificName": "Rhizoprionodon porosus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Rhizoprionodon", "size": "Small","depth": "Epipelagic", "yod": 1861, "OneIn": 5100000},
            { "name": "Australian Sharpnose Shark", "scientificName": "Rhizoprionodon taylori", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Rhizoprionodon", "size": "Small","depth": "Epipelagic", "yod": 1915, "OneIn": 320000},
            { "name": "Atlantic Sharpnose Shark", "scientificName": "Rhizoprionodon terraenovae", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Rhizoprionodon", "size": "Small","depth": "Epipelagic", "yod": 1836, "OneIn": 89},
            // Carcharhinidae | Carcharhiniformes | Scoliodon | 2 species
            { "name": "Spadenose Shark", "scientificName": "Scoliodon laticaudus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Scoliodon", "size": "Small","depth": "Epipelagic", "yod": 1838, "OneIn": 260},
            { "name": "Pacific Spadenose Shark", "scientificName": "Scoliodon macrorhynchos", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Scoliodon", "size": "Small","depth": "Epipelagic", "yod": 1852, "OneIn": 1900},
            // Carcharhinidae | Carcharhiniformes | Triaenodon | 1 species
            { "name": "Whitetip Reef Shark", "scientificName": "Triaenodon obesus", "family": "Carcharhinidae", "order": "Carcharhiniformes", "genus": "Triaenodon", "size": "Medium","depth": "Epipelagic", "yod": 1837, "OneIn": 320},
            // Hemigaleidae | Carcharhiniformes | Chaenogaleus | 1 species
            { "name": "Hooktooth Shark", "scientificName": "Chaenogaleus macrostoma", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Chaenogaleus", "size": "Small","depth": "Mesopelagic", "yod": 1852, "OneIn": 75},
            // Hemigaleidae | Carcharhiniformes | Hemigaleus | 2 species
            { "name": "Australian Weasel Shark", "scientificName": "Hemigaleus australiensis", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Hemigaleus", "size": "Small","depth": "Mesopelagic", "yod": 2005, "OneIn": 90},
            { "name": "Sicklefin Weasel Shark", "scientificName": "Hemigaleus microstoma", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Hemigaleus", "size": "Small","depth": "Mesopelagic", "yod": 1852, "OneIn": 37000},
            // Hemigaleidae | Carcharhiniformes | Hemipristis | 1 species
            { "name": "Snaggletooth Shark", "scientificName": "Hemipristis elongata", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Hemipristis", "size": "Medium","depth": "Mesopelagic", "yod": 1871, "OneIn": 760000},
            // Hemigaleidae | Carcharhiniformes | Paragaleus | 4 species
            { "name": "Whitetip Weasel Shark", "scientificName": "Paragaleus leucolomatus", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Paragaleus", "size": "Small","depth": "Mesopelagic", "yod": 1985, "OneIn": 290},
            { "name": "Atlantic Weasel Shark", "scientificName": "Paragaleus pectoralis", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Paragaleus", "size": "Small","depth": "Mesopelagic", "yod": 1906, "OneIn": 99},
            { "name": "Slender Weasel Shark", "scientificName": "Paragaleus randalli", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Paragaleus", "size": "Small","depth": "Mesopelagic", "yod": 1996, "OneIn": 330},
            { "name": "Straighttooth Weasel Shark", "scientificName": "Paragaleus tengi", "family": "Hemigaleidae", "order": "Carcharhiniformes", "genus": "Paragaleus", "size": "Small","depth": "Mesopelagic", "yod": 1963, "OneIn": 600},
            // Leptochariidae | Carcharhiniformes | Leptocharias | 1 species
            { "name": "Barbeled Houndshark", "scientificName": "Leptocharias smithii", "family": "Leptochariidae", "order": "Carcharhiniformes", "genus": "Leptocharias", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 480000},
            // Pentanchidae | Carcharhiniformes | Apristurus | 47 species
            { "name": "White bodied Catshark", "scientificName": "Apristurus albisoma", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1999, "OneIn": 370},
            { "name": "Rough skin Catshark", "scientificName": "Apristurus ampliceps", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2008, "OneIn": 380},
            { "name": "White Ghost Catshark", "scientificName": "Apristurus aphyodes", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1998, "OneIn": 340},
            { "name": "Pinocchio Catshark", "scientificName": "Apristurus australis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2008, "OneIn": 2600},
            { "name": "Short belly Catshark", "scientificName": "Apristurus breviventralis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 2014, "OneIn": 360},
            { "name": "Brown Catshark", "scientificName": "Apristurus brunneus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1892, "OneIn": 7900},
            { "name": "Bighead Catshark", "scientificName": "Apristurus bucephalus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2008, "OneIn": 70000},
            { "name": "Hoary Catshark", "scientificName": "Apristurus canutus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1979, "OneIn": 400},
            { "name": "Flaccid Catshark", "scientificName": "Apristurus exsanguis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1999, "OneIn": 20000000},
            { "name": "Fedorovs Catshark", "scientificName": "Apristurus fedorovi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1985, "OneIn": 390},
            { "name": "Garricks Catshark", "scientificName": "Apristurus garricki", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2013, "OneIn": 62000},
            { "name": "Humpback Catshark", "scientificName": "Apristurus gibbosus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1985, "OneIn": 410},
            { "name": "Longfin Catshark", "scientificName": "Apristurus herklotsi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1934, "OneIn": 150000000},
            { "name": "Smallbelly Catshark", "scientificName": "Apristurus indicus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1906, "OneIn": 430},
            { "name": "Shortnose Demon Catshark", "scientificName": "Apristurus internatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1988, "OneIn": 480},
            { "name": "Broadnose Catshark", "scientificName": "Apristurus investigatoris", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1962, "OneIn": 36000},
            { "name": "Japanese Catshark", "scientificName": "Apristurus japonicus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1975, "OneIn": 440},
            { "name": "Longnose Catshark", "scientificName": "Apristurus kampae", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1972, "OneIn": 1500000},
            { "name": "Iceland Catshark", "scientificName": "Apristurus laurussonii", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1922, "OneIn": 500},
            { "name": "Longhead Catshark", "scientificName": "Apristurus longicephalus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1975, "OneIn": 530},
            { "name": "Flathead Catshark", "scientificName": "Apristurus macrorhynchus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1909, "OneIn": 26000},
            { "name": "Broadmouth Catshark", "scientificName": "Apristurus macrostomus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1985, "OneIn": 570000},
            { "name": "Ghost Catshark", "scientificName": "Apristurus manis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1979, "OneIn": 560},
            { "name": "Manocherians Catshark", "scientificName": "Apristurus manocheriani", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2021, "OneIn": 2800000},
            { "name": "Black Roughscale Catshark", "scientificName": "Apristurus melanoasper", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2004, "OneIn": 130000000},
            { "name": "Smalleye Catshark", "scientificName": "Apristurus microps", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1922, "OneIn": 19000000},
            { "name": "Small dorsal Catshark", "scientificName": "Apristurus micropterygeus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1986, "OneIn": 490},
            { "name": "Milkeye Catshark", "scientificName": "Apristurus nakayai", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2013, "OneIn": 420},
            { "name": "Largenose Catshark", "scientificName": "Apristurus nasutus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1959, "OneIn": 350000},
            { "name": "Ridge egg Catshark", "scientificName": "Apristurus ovicorrugatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 2023, "OneIn": 4000},
            { "name": "Smallfin Catshark", "scientificName": "Apristurus parvipinnis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1979, "OneIn": 510},
            { "name": "Fat Catshark", "scientificName": "Apristurus pinguis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1983, "OneIn": 780000},
            { "name": "Borneo Catshark", "scientificName": "Apristurus platyrhynchus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1909, "OneIn": 470},
            { "name": "Deepwater Catshark", "scientificName": "Apristurus profundorum", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1896, "OneIn": 3600},
            { "name": "Broadgill Catshark", "scientificName": "Apristurus riveri", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1944, "OneIn": 3700},
            { "name": "Saldanha Catshark", "scientificName": "Apristurus saldanha", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1925, "OneIn": 570},
            { "name": "Pale Catshark", "scientificName": "Apristurus sibogae", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1913, "OneIn": 1600},
            { "name": "South China Catshark", "scientificName": "Apristurus sinensis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 1981, "OneIn": 580},
            { "name": "Spongehead Catshark", "scientificName": "Apristurus spongiceps", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1905, "OneIn": 660},
            { "name": "Panama Ghost Catshark", "scientificName": "Apristurus stenseni", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1979, "OneIn": 28000},
            { "name": "Yangs Longnose Catshark", "scientificName": "Apristurus yangi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Small","depth": "Bathypelagic", "yod": 2017, "OneIn": 550},
            { "name": "Copy Catshark", "scientificName": "Apristurus iterum", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Mesopelagic", "yod": 2025, "OneIn": 600000065},
            { "name": "Arabian Slender Catshark", "scientificName": "Apristurus drona", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Apristurus", "size": "Tiny","depth": "Mesopelagic", "yod": 2026, "OneIn": 600000063},
            // Pentanchidae | Carcharhiniformes | Asymbolus | 9 species
            { "name": "Australian Spotted Catshark", "scientificName": "Asymbolus analis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Small","depth": "Mesopelagic", "yod": 1885, "OneIn": 25000000},
            { "name": "Blotched Catshark (Pentanchidae)", "scientificName": "Asymbolus funebris", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Small","depth": "Mesopelagic", "yod": 1999, "OneIn": 610},
            { "name": "Starry Catshark", "scientificName": "Asymbolus galacticus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 49000000},
            { "name": "Western Spotted Catshark", "scientificName": "Asymbolus occiduus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Small","depth": "Mesopelagic", "yod": 1999, "OneIn": 42000},
            { "name": "Pale spotted Catshark", "scientificName": "Asymbolus pallidus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Tiny","depth": "Mesopelagic", "yod": 1999, "OneIn": 520},
            { "name": "Dwarf Catshark (Parvus)", "scientificName": "Asymbolus parvus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Tiny","depth": "Mesopelagic", "yod": 1999, "OneIn": 44000},
            { "name": "Orange spotted Catshark", "scientificName": "Asymbolus rubiginosus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Small","depth": "Mesopelagic", "yod": 1999, "OneIn": 40000},
            { "name": "Variegated Catshark", "scientificName": "Asymbolus submaculatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Small","depth": "Mesopelagic", "yod": 1999, "OneIn": 6100000},
            { "name": "Gulf Catshark", "scientificName": "Asymbolus vincenti", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Asymbolus", "size": "Small","depth": "Mesopelagic", "yod": 1908, "OneIn": 3500},
            // Pentanchidae | Carcharhiniformes | Bythaelurus | 13 species
            { "name": "Arabian Catshark", "scientificName": "Bythaelurus alcockii", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1913, "OneIn": 540},
            { "name": "Bachs Catshark", "scientificName": "Bythaelurus bachi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2016, "OneIn": 1600000},
            { "name": "Dusky Catshark", "scientificName": "Bythaelurus canescens", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1878, "OneIn": 700},
            { "name": "Broadhead Catshark", "scientificName": "Bythaelurus clevai", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1987, "OneIn": 84000000},
            { "name": "New Zealand Catshark", "scientificName": "Bythaelurus dawsoni", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1971, "OneIn": 320000000},
            { "name": "Jaguar Catshark", "scientificName": "Bythaelurus giddingsi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2012, "OneIn": 1700},
            { "name": "Bristly Catshark", "scientificName": "Bythaelurus hispidus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1891, "OneIn": 265000000},
            { "name": "Spotless Catshark", "scientificName": "Bythaelurus immaculatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1982, "OneIn": 380000},
            { "name": "Sombre Catshark", "scientificName": "Bythaelurus incanus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2008, "OneIn": 650},
            { "name": "Mud Catshark", "scientificName": "Bythaelurus lutarius", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1972, "OneIn": 400000},
            { "name": "Duskysnout Catshark", "scientificName": "Bythaelurus naylori", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2015, "OneIn": 750},
            { "name": "Narrowhead Catshark", "scientificName": "Bythaelurus tenuicephalus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2015, "OneIn": 590},
            { "name": "Error Seamount Catshark", "scientificName": "Bythaelurus stewarti", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2018, "OneIn": 2000},
            { "name": "Vivaldis Catshark", "scientificName": "Bythaelurus vivaldii", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Bythaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2017, "OneIn": 810},
            // Pentanchidae | Carcharhiniformes | Cephalurus | 1 species
            { "name": "Lollipop Catshark", "scientificName": "Cephalurus cephalus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Cephalurus", "size": "Tiny","depth": "Bathypelagic", "yod": 1892, "OneIn": 9600000},
            // Pentanchidae | Carcharhiniformes | Figaro | 2 species
            { "name": "Australian Sawtail Catshark", "scientificName": "Figaro boardmani", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Figaro", "size": "Small","depth": "Bathypelagic", "yod": 1928, "OneIn": 2500},
            { "name": "Northern Sawtail Catshark", "scientificName": "Figaro striatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Figaro", "size": "Small","depth": "Bathypelagic", "yod": 2008, "OneIn": 32000000},
            // Pentanchidae | Carcharhiniformes | Galeus | 17 species
            { "name": "Antilles Catshark", "scientificName": "Galeus antillensis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Mesopelagic", "yod": 1979, "OneIn": 8500},
            { "name": "Roughtail Catshark", "scientificName": "Galeus arae", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1927, "OneIn": 360000},
            { "name": "Atlantic Sawtail Catshark", "scientificName": "Galeus atlanticus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1888, "OneIn": 5400},
            { "name": "Longfin Sawtail Catshark", "scientificName": "Galeus cadenati", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1966, "OneIn": 690},
            { "name": "Gecko Catshark", "scientificName": "Galeus eastmani", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Tiny","depth": "Bathypelagic", "yod": 1904, "OneIn": 720},
            { "name": "Philippines Sawtail Catshark", "scientificName": "Galeus friedrichi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 2022, "OneIn": 39000000},
            { "name": "Slender Sawtail Catshark", "scientificName": "Galeus gracilis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1993, "OneIn": 940},
            { "name": "Longnose Sawtail Catshark", "scientificName": "Galeus longirostris", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1987, "OneIn": 6500},
            { "name": "Blackmouth Catshark", "scientificName": "Galeus melastomus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1810, "OneIn": 1900000},
            { "name": "Southern Sawtail Catshark", "scientificName": "Galeus mincaronei", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 2001, "OneIn": 3100000},
            { "name": "Mouse Catshark", "scientificName": "Galeus murinus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Tiny","depth": "Bathypelagic", "yod": 1904, "OneIn": 31000000},
            { "name": "Broadfin Sawtail Catshark", "scientificName": "Galeus nipponensis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1975, "OneIn": 4300},
            { "name": "Peppered Catshark", "scientificName": "Galeus piperatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1966, "OneIn": 800},
            { "name": "African Sawtail Catshark", "scientificName": "Galeus polli", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1959, "OneIn": 770},
            { "name": "Phallic Catshark", "scientificName": "Galeus priapus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 2008, "OneIn": 760},
            { "name": "Blacktip Sawtail Catshark", "scientificName": "Galeus sauteri", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1909, "OneIn": 740},
            { "name": "Dwarf Sawtail Catshark", "scientificName": "Galeus schultzi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Tiny","depth": "Bathypelagic", "yod": 1979, "OneIn": 880},
            { "name": "Springers Sawtail Catshark", "scientificName": "Galeus springeri", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Galeus", "size": "Small","depth": "Bathypelagic", "yod": 1998, "OneIn": 2500000},
            // Pentanchidae | Carcharhiniformes | Halaelurus | 7 species
            { "name": "Speckled Catshark", "scientificName": "Halaelurus boesemani", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Halaelurus", "size": "Small","depth": "Mesopelagic", "yod": 1972, "OneIn": 38000000},
            { "name": "Blackspotted Catshark", "scientificName": "Halaelurus buergeri", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Halaelurus", "size": "Small","depth": "Mesopelagic", "yod": 1838, "OneIn": 10000},
            { "name": "Lined Catshark", "scientificName": "Halaelurus lineatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Halaelurus", "size": "Small","depth": "Mesopelagic", "yod": 1975, "OneIn": 790},
            { "name": "Indonesian Speckled Catshark", "scientificName": "Halaelurus maculosus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Halaelurus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 37000000},
            { "name": "Tiger Catshark", "scientificName": "Halaelurus natalensis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Halaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1904, "OneIn": 52000},
            { "name": "Quagga Catshark", "scientificName": "Halaelurus quagga", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Halaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1899, "OneIn": 430000},
            { "name": "Rusty Catshark", "scientificName": "Halaelurus sellus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Halaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2007, "OneIn": 870},
            // Pentanchidae | Carcharhiniformes | Haploblepharus | 4 species
            { "name": "Puffadder Shyshark", "scientificName": "Haploblepharus edwardsii", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Haploblepharus", "size": "Small","depth": "Mesopelagic", "yod": 1822, "OneIn": 770000},
            { "name": "Brown Shyshark", "scientificName": "Haploblepharus fuscus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Haploblepharus", "size": "Small","depth": "Mesopelagic", "yod": 1950, "OneIn": 57000000},
            { "name": "Natal Shyshark", "scientificName": "Haploblepharus kistnasamyi", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Haploblepharus", "size": "Small","depth": "Mesopelagic", "yod": 2006, "OneIn": 330000000},
            { "name": "Dark Shyshark", "scientificName": "Haploblepharus pictus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Haploblepharus", "size": "Small","depth": "Mesopelagic", "yod": 1838, "OneIn": 3500000},
            // Pentanchidae | Carcharhiniformes | Holohalaelurus | 5 species
            { "name": "Honeycomb Catshark", "scientificName": "Holohalaelurus favus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Holohalaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2006, "OneIn": 490000},
            { "name": "Grinning Catshark", "scientificName": "Holohalaelurus grennian", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Holohalaelurus", "size": "Small","depth": "Bathypelagic", "yod": 2006, "OneIn": 115000000},
            { "name": "Crying Catshark", "scientificName": "Holohalaelurus melanostigma", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Holohalaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1939, "OneIn": 61000000},
            { "name": "Whitespotted Catshark", "scientificName": "Holohalaelurus punctatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Holohalaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1914, "OneIn": 1200000},
            { "name": "Izak Catshark", "scientificName": "Holohalaelurus regani", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Holohalaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1922, "OneIn": 850},
            // Pentanchidae | Carcharhiniformes | Parmaturus | 6 species
            { "name": "White clasper Catshark", "scientificName": "Parmaturus albipenis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Parmaturus", "size": "Small","depth": "Bathypelagic", "yod": 2007, "OneIn": 860},
            { "name": "Campeche Catshark", "scientificName": "Parmaturus campechiensis", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Parmaturus", "size": "Small","depth": "Bathypelagic", "yod": 1979, "OneIn": 21000000},
            { "name": "Velvet Catshark", "scientificName": "Parmaturus lanatus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Parmaturus", "size": "Small","depth": "Bathypelagic", "yod": 2007, "OneIn": 5500000},
            { "name": "McMillans Catshark", "scientificName": "Parmaturus macmillani", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Parmaturus", "size": "Small","depth": "Bathypelagic", "yod": 1985, "OneIn": 710},
            { "name": "Salamander Catshark", "scientificName": "Parmaturus pilosus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Parmaturus", "size": "Small","depth": "Bathypelagic", "yod": 1906, "OneIn": 3000},
            { "name": "Filetail Catshark", "scientificName": "Parmaturus xaniurus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Parmaturus", "size": "Small","depth": "Bathypelagic", "yod": 1892, "OneIn": 42000000},
            // Pentanchidae | Carcharhiniformes | Pentanchus | 1 species
            { "name": "Onefin Catshark", "scientificName": "Pentanchus profundicolus", "family": "Pentanchidae", "order": "Carcharhiniformes", "genus": "Pentanchus", "size": "Tiny","depth": "Bathypelagic", "yod": 1912, "OneIn": 930},
            // Proscylliidae | Carcharhiniformes | Ctenacis | 1 species
            { "name": "Harlequin Catshark", "scientificName": "Ctenacis fehlmanni", "family": "Proscylliidae", "order": "Carcharhiniformes", "genus": "Ctenacis", "size": "Small","depth": "Mesopelagic", "yod": 1968, "OneIn": 780},
            // Proscylliidae | Carcharhiniformes | Eridacnis | 3 species
            { "name": "Cuban Ribbontail Catshark", "scientificName": "Eridacnis barbouri", "family": "Proscylliidae", "order": "Carcharhiniformes", "genus": "Eridacnis", "size": "Tiny","depth": "Bathypelagic", "yod": 1944, "OneIn": 890},
            { "name": "Pygmy Ribbontail Catshark", "scientificName": "Eridacnis radcliffei", "family": "Proscylliidae", "order": "Carcharhiniformes", "genus": "Eridacnis", "size": "Tiny","depth": "Bathypelagic", "yod": 1913, "OneIn": 830},
            { "name": "African Ribbontail Catshark", "scientificName": "Eridacnis sinuans", "family": "Proscylliidae", "order": "Carcharhiniformes", "genus": "Eridacnis", "size": "Tiny","depth": "Bathypelagic", "yod": 1957, "OneIn": 960},
            // Proscylliidae | Carcharhiniformes | Proscyllium | 2 species
            { "name": "Graceful Catshark", "scientificName": "Proscyllium habereri", "family": "Proscylliidae", "order": "Carcharhiniformes", "genus": "Proscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1904, "OneIn": 135000000},
            { "name": "Magnificent Catshark", "scientificName": "Proscyllium magnificum", "family": "Proscylliidae", "order": "Carcharhiniformes", "genus": "Proscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2004, "OneIn": 520000},
            // Pseudotriakidae | Carcharhiniformes | Gollum | 2 species
            { "name": "Slender Smoothhound", "scientificName": "Gollum attenuatus", "family": "Pseudotriakidae", "order": "Carcharhiniformes", "genus": "Gollum", "size": "Small","depth": "Bathypelagic", "yod": 1954, "OneIn": 6400},
            { "name": "Sulu Gollumshark", "scientificName": "Gollum suluensis", "family": "Pseudotriakidae", "order": "Carcharhiniformes", "genus": "Gollum", "size": "Small","depth": "Bathypelagic", "yod": 2011, "OneIn": 3400000},
            // Pseudotriakidae | Carcharhiniformes | Planonasus | 1 species
            { "name": "Dwarf False Catshark", "scientificName": "Planonasus parini", "family": "Pseudotriakidae", "order": "Carcharhiniformes", "genus": "Planonasus", "size": "Tiny","depth": "Bathypelagic", "yod": 2013, "OneIn": 820},
            // Pseudotriakidae | Carcharhiniformes | Pseudotriakis | 1 species
            { "name": "False Catshark", "scientificName": "Pseudotriakis microdon", "family": "Pseudotriakidae", "order": "Carcharhiniformes", "genus": "Pseudotriakis", "size": "Medium","depth": "Bathypelagic", "yod": 1868, "OneIn": 950},
            // Dichichthyidae | Carcharhiniformes | Dichichthys | 1 species
            { "name": "Roughback Bristle Shark", "scientificName": "Dichichthys satoi", "family": "Dichichthyidae", "order": "Carcharhiniformes", "genus": "Dichichthys", "size": "Small","depth": "Mesopelagic", "yod": 2024, "OneIn": 600000075},
            // Scyliorhinidae | Carcharhiniformes | Atelomycterus | 6 species
            { "name": "Bali Catshark", "scientificName": "Atelomycterus baliensis", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Atelomycterus", "size": "Small","depth": "Mesopelagic", "yod": 2005, "OneIn": 3800},
            { "name": "Spotted belly Catshark", "scientificName": "Atelomycterus erdmanni", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Atelomycterus", "size": "Small","depth": "Mesopelagic", "yod": 2015, "OneIn": 3300},
            { "name": "Banded Sand Catshark", "scientificName": "Atelomycterus fasciatus", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Atelomycterus", "size": "Small","depth": "Mesopelagic", "yod": 1993, "OneIn": 43000},
            { "name": "Australian Marbled Catshark", "scientificName": "Atelomycterus macleayi", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Atelomycterus", "size": "Small","depth": "Mesopelagic", "yod": 1939, "OneIn": 3900},
            { "name": "Coral Catshark", "scientificName": "Atelomycterus marmoratus", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Atelomycterus", "size": "Small","depth": "Mesopelagic", "yod": 1830, "OneIn": 4800},
            { "name": "Eastern Banded Catshark", "scientificName": "Atelomycterus marnkalha", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Atelomycterus", "size": "Small","depth": "Mesopelagic", "yod": 2007, "OneIn": 4900},
            // Scyliorhinidae | Carcharhiniformes | Aulohalaelurus | 2 species
            { "name": "Kanakorum Catshark", "scientificName": "Aulohalaelurus kanakorum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Aulohalaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1990, "OneIn": 30000000},
            { "name": "Australian Black spotted Catshark", "scientificName": "Aulohalaelurus labiosus", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Aulohalaelurus", "size": "Small","depth": "Bathypelagic", "yod": 1905, "OneIn": 105000000},
            // Scyliorhinidae | Carcharhiniformes | Cephaloscyllium | 18 species
            { "name": "Whitefin Swellshark", "scientificName": "Cephaloscyllium albipinnum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 4200},
            { "name": "Cooks Swellshark", "scientificName": "Cephaloscyllium cooki", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 840000},
            { "name": "Reticulated Swellshark", "scientificName": "Cephaloscyllium fasciatum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1966, "OneIn": 510000},
            { "name": "Formosa Swellshark", "scientificName": "Cephaloscyllium formosanum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1962, "OneIn": 5500},
            { "name": "Australian Reticulated Swellshark", "scientificName": "Cephaloscyllium hiscosellum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 5700},
            { "name": "Draughtsboard Shark", "scientificName": "Cephaloscyllium isabellum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Bathypelagic", "yod": 1788, "OneIn": 500000},
            { "name": "Australian Swellshark", "scientificName": "Cephaloscyllium laticeps", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1853, "OneIn": 2700},
            { "name": "Painted Swellshark", "scientificName": "Cephaloscyllium pictum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 920},
            { "name": "Sarawak Pygmy Swellshark", "scientificName": "Cephaloscyllium sarawakensis", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Tiny","depth": "Mesopelagic", "yod": 2005, "OneIn": 69000000},
            { "name": "Flagtail Swellshark", "scientificName": "Cephaloscyllium signourum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 48000},
            { "name": "Indian Swellshark", "scientificName": "Cephaloscyllium silasi", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1974, "OneIn": 5600},
            { "name": "Speckled Swellshark", "scientificName": "Cephaloscyllium speccum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 6700},
            { "name": "Stevens Swellshark", "scientificName": "Cephaloscyllium stevensi", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2011, "OneIn": 6300},
            { "name": "Balloon Shark", "scientificName": "Cephaloscyllium sufflans", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Bathypelagic", "yod": 1921, "OneIn": 2400},
            { "name": "Blotchy Swellshark", "scientificName": "Cephaloscyllium umbratile", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Bathypelagic", "yod": 1903, "OneIn": 55000},
            { "name": "Saddled Swellshark", "scientificName": "Cephaloscyllium variegatum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Bathypelagic", "yod": 2008, "OneIn": 60000000},
            { "name": "Swellshark", "scientificName": "Cephaloscyllium ventriosum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 1880, "OneIn": 5200},
            { "name": "Narrow bar Swellshark", "scientificName": "Cephaloscyllium zebrum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Cephaloscyllium", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 8200},
            // Scyliorhinidae | Carcharhiniformes | Poroderma | 2 species
            { "name": "Striped Catshark", "scientificName": "Poroderma africanum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Poroderma", "size": "Small","depth": "Mesopelagic", "yod": 1789, "OneIn": 120000000},
            { "name": "Leopard Catshark", "scientificName": "Poroderma pantherinum", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Poroderma", "size": "Small","depth": "Mesopelagic", "yod": 1838, "OneIn": 900},
            // Scyliorhinidae | Carcharhiniformes | Schroederichthys | 5 species
            { "name": "Narrowmouth Catshark", "scientificName": "Schroederichthys bivius", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Schroederichthys", "size": "Small","depth": "Mesopelagic", "yod": 1838, "OneIn": 5100},
            { "name": "Red spotted Catshark", "scientificName": "Schroederichthys chilensis", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Schroederichthys", "size": "Small","depth": "Mesopelagic", "yod": 1848, "OneIn": 6200},
            { "name": "Narrowtail Catshark", "scientificName": "Schroederichthys maculatus", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Schroederichthys", "size": "Small","depth": "Bathypelagic", "yod": 1966, "OneIn": 6300000},
            { "name": "Lizard Catshark", "scientificName": "Schroederichthys saurisqualus", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Schroederichthys", "size": "Small","depth": "Bathypelagic", "yod": 2001, "OneIn": 7000},
            { "name": "Slender Catshark", "scientificName": "Schroederichthys tenuis", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Schroederichthys", "size": "Small","depth": "Bathypelagic", "yod": 1966, "OneIn": 4200000},
            // Scyliorhinidae | Carcharhiniformes | Scyliorhinus | 15 species
            { "name": "Boa Catshark", "scientificName": "Scyliorhinus boa", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 1896, "OneIn": 47000000},
            { "name": "Smallspotted Catshark", "scientificName": "Scyliorhinus canicula", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Mesopelagic", "yod": 1758, "OneIn": 6100},
            { "name": "Yellowspotted Catshark", "scientificName": "Scyliorhinus capensis", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Mesopelagic", "yod": 1838, "OneIn": 69000},
            { "name": "West African Catshark", "scientificName": "Scyliorhinus cervigoni", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 1970, "OneIn": 3800000},
            { "name": "Comoro Catshark", "scientificName": "Scyliorhinus comoroensis", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 1988, "OneIn": 9300},
            { "name": "Brownspotted Catshark", "scientificName": "Scyliorhinus garmani", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Mesopelagic", "yod": 1934, "OneIn": 7600},
            { "name": "Freckled Catshark", "scientificName": "Scyliorhinus haeckelii", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Mesopelagic", "yod": 1907, "OneIn": 8700},
            { "name": "Whitesaddled Catshark", "scientificName": "Scyliorhinus hesperius", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 1966, "OneIn": 3700000},
            { "name": "Blotched Catshark (Scyliorhinidae)", "scientificName": "Scyliorhinus meadi", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 1966, "OneIn": 8000},
            { "name": "Chain Catshark", "scientificName": "Scyliorhinus retifer", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 1881, "OneIn": 6800},
            { "name": "Nursehound", "scientificName": "Scyliorhinus stellaris", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Mesopelagic", "yod": 1758, "OneIn": 46000},
            { "name": "Izu Catshark", "scientificName": "Scyliorhinus tokubee", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 1992, "OneIn": 140000000},
            { "name": "Cloudy Catshark", "scientificName": "Scyliorhinus torazame", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Mesopelagic", "yod": 1908, "OneIn": 410000},
            { "name": "Dwarf Catshark (Torrei)", "scientificName": "Scyliorhinus torrei", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Tiny","depth": "Bathypelagic", "yod": 1936, "OneIn": 41000000},
            { "name": "Dark freckled Catshark", "scientificName": "Scyliorhinus ugoi", "family": "Scyliorhinidae", "order": "Carcharhiniformes", "genus": "Scyliorhinus", "size": "Small","depth": "Bathypelagic", "yod": 2015, "OneIn": 8600},
            // Sphyrnidae | Carcharhiniformes | Eusphyra | 1 species
            { "name": "Winghead Shark", "scientificName": "Eusphyra blochii", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Eusphyra", "size": "Medium","depth": "Epipelagic", "yod": 1816, "OneIn": 91000000},
            // Sphyrnidae | Carcharhiniformes | Sphyrna | 8 species
            { "name": "Shovelbill Shark", "scientificName": "Sphyrna alleni", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Small","depth": "Epipelagic", "yod": 2024, "OneIn": 7100},
            { "name": "Scalloped Bonnethead", "scientificName": "Sphyrna corona", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Medium","depth": "Epipelagic", "yod": 1940, "OneIn": 2000000},
            { "name": "Carolina Hammerhead", "scientificName": "Sphyrna gilberti", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Medium","depth": "Epipelagic", "yod": 2013, "OneIn": 390000000},
            { "name": "Scalloped Hammerhead", "scientificName": "Sphyrna lewini", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Large","depth": "Epipelagic", "yod": 1834, "OneIn": 9100},
            { "name": "Scoophead Hammerhead", "scientificName": "Sphyrna media", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Large","depth": "Epipelagic", "yod": 1940, "OneIn": 77000},
            { "name": "Great Hammerhead", "scientificName": "Sphyrna mokarran", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Large","depth": "Epipelagic", "yod": 1837, "OneIn": 67000},
            { "name": "Bonnethead Shark", "scientificName": "Sphyrna tiburo", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Small","depth": "Epipelagic", "yod": 1758, "OneIn": 71000},
            { "name": "Smalleye Hammerhead", "scientificName": "Sphyrna tudes", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Large","depth": "Epipelagic", "yod": 1822, "OneIn": 7400},
            { "name": "Smooth Hammerhead", "scientificName": "Sphyrna zygaena", "family": "Sphyrnidae", "order": "Carcharhiniformes", "genus": "Sphyrna", "size": "Large","depth": "Epipelagic", "yod": 1758, "OneIn": 36000000},
            // Triakidae | Carcharhiniformes | Furgaleus | 1 species
            { "name": "Whiskery Shark", "scientificName": "Furgaleus macki", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Furgaleus", "size": "Medium","depth": "Epipelagic", "yod": 1943, "OneIn": 8400},
            // Triakidae | Carcharhiniformes | Galeorhinus | 1 species
            { "name": "Tope Shark", "scientificName": "Galeorhinus galeus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Galeorhinus", "size": "Medium","depth": "Mesopelagic", "yod": 1758, "OneIn": 38000},
            // Triakidae | Carcharhiniformes | Gogolia | 1 species
            { "name": "Sailback Houndshark", "scientificName": "Gogolia filewoodi", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Gogolia", "size": "Small","depth": "Mesopelagic", "yod": 1973, "OneIn": 8900},
            // Triakidae | Carcharhiniformes | Hemitriakis | 6 species
            { "name": "Deepwater Sicklefin Houndshark", "scientificName": "Hemitriakis abdita", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Hemitriakis", "size": "Small","depth": "Mesopelagic", "yod": 1993, "OneIn": 6700},
            { "name": "Ocellated Topeshark", "scientificName": "Hemitriakis complicofasciata", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Hemitriakis", "size": "Small","depth": "Mesopelagic", "yod": 2004, "OneIn": 8100},
            { "name": "Sicklefin Houndshark", "scientificName": "Hemitriakis falcata", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Hemitriakis", "size": "Small","depth": "Mesopelagic", "yod": 1993, "OneIn": 2900000},
            { "name": "Indonesian Houndshark", "scientificName": "Hemitriakis indroyonoi", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Hemitriakis", "size": "Small","depth": "Mesopelagic", "yod": 2009, "OneIn": 50000000},
            { "name": "Japanese Topeshark", "scientificName": "Hemitriakis japanica", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Hemitriakis", "size": "Small","depth": "Mesopelagic", "yod": 1839, "OneIn": 7800},
            { "name": "Whitefin Topeshark", "scientificName": "Hemitriakis leucoperiptera", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Hemitriakis", "size": "Small","depth": "Mesopelagic", "yod": 1923, "OneIn": 10000000},
            // Triakidae | Carcharhiniformes | Hypogaleus | 1 species
            { "name": "Blacktip Tope", "scientificName": "Hypogaleus hyugaensis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Hypogaleus", "size": "Medium","depth": "Mesopelagic", "yod": 1939, "OneIn": 9200},
            // Triakidae | Carcharhiniformes | Iago | 3 species
            { "name": "Longnose Houndshark", "scientificName": "Iago garricki", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Iago", "size": "Small","depth": "Mesopelagic", "yod": 1979, "OneIn": 9500},
            { "name": "Bigeye Houndshark", "scientificName": "Iago omanensis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Iago", "size": "Small","depth": "Mesopelagic", "yod": 1939, "OneIn": 8800},
            { "name": "Indian Houndshark", "scientificName": "Iago gopalakrishnani", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Iago", "size": "Tiny","depth": "Mesopelagic", "yod": 2025, "OneIn": 600000076},
            // Triakidae | Carcharhiniformes | Mustelus | 28 species
            { "name": "Andaman Smoothhound", "scientificName": "Mustelus andamanensis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 2021, "OneIn": 86000000},
            { "name": "Whitemargin Fin Houndshark", "scientificName": "Mustelus albipinnis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 2005, "OneIn": 9800},
            { "name": "Gummy Shark", "scientificName": "Mustelus antarcticus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Mesopelagic", "yod": 1870, "OneIn": 9700},
            { "name": "Starry Smoothhound", "scientificName": "Mustelus asterias", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1821, "OneIn": 45000},
            { "name": "Grey Smoothhound", "scientificName": "Mustelus californicus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1864, "OneIn": 53000000},
            { "name": "Dusky Smoothhound", "scientificName": "Mustelus canis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Mesopelagic", "yod": 1815, "OneIn": 9400},
            { "name": "Caribbean Smoothhound", "scientificName": "Mustelus canis insularis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1997, "OneIn": 390000},
            { "name": "Sharptooth Smoothhound", "scientificName": "Mustelus dorsalis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1864, "OneIn": 72000},
            { "name": "Striped Smoothhound", "scientificName": "Mustelus fasciatus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1913, "OneIn": 9000},
            { "name": "Spotless Smoothhound", "scientificName": "Mustelus griseus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1908, "OneIn": 49000},
            { "name": "Brown Smoothhound", "scientificName": "Mustelus henlei", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1863, "OneIn": 600000},
            { "name": "Smalleye Smoothhound", "scientificName": "Mustelus higmani", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Mesopelagic", "yod": 1963, "OneIn": 290000000},
            { "name": "Spotted Estuary Smoothhound", "scientificName": "Mustelus lenticulatus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1932, "OneIn": 57000},
            { "name": "Sicklefin Smoothhound", "scientificName": "Mustelus lunulatus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1882, "OneIn": 9600},
            { "name": "Starspotted Smoothhound", "scientificName": "Mustelus manazo", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1854, "OneIn": 66000},
            { "name": "Mangalore Houndshark", "scientificName": "Mustelus mangalorensis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 2011, "OneIn": 74000},
            { "name": "Speckled Smoothhound", "scientificName": "Mustelus mento", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1877, "OneIn": 81000},
            { "name": "Dwarf Smoothhound", "scientificName": "Mustelus minicanis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1997, "OneIn": 415000000},
            { "name": "Arabian Smoothhound", "scientificName": "Mustelus mosis", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1899, "OneIn": 210000000},
            { "name": "Common Smoothhound", "scientificName": "Mustelus mustelus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1758, "OneIn": 50000},
            { "name": "Narrowfin Smoothhound", "scientificName": "Mustelus norrisi", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1939, "OneIn": 79000},
            { "name": "Whitespotted Smoothhound", "scientificName": "Mustelus palumbes", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1957, "OneIn": 54000},
            { "name": "Blackspotted Smoothhound", "scientificName": "Mustelus punctulatus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 1827, "OneIn": 51000},
            { "name": "Australian Grey Smoothhound", "scientificName": "Mustelus ravidus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 2006, "OneIn": 1200},
            { "name": "Western Spotted Gummy Shark", "scientificName": "Mustelus stevensi", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 4500000},
            { "name": "Eastern Spotted Gummy Shark", "scientificName": "Mustelus walkeri", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Mesopelagic", "yod": 2008, "OneIn": 6900000},
            { "name": "Humpback Smoothhound", "scientificName": "Mustelus whitneyi", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Small","depth": "Epipelagic", "yod": 1973, "OneIn": 3600000},
            { "name": "Whitefin Smoothhound", "scientificName": "Mustelus widodoi", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Mustelus", "size": "Medium","depth": "Epipelagic", "yod": 2006, "OneIn": 590000},
            // Triakidae | Carcharhiniformes | Scylliogaleus | 1 species
            { "name": "Flapnose Houndshark", "scientificName": "Scylliogaleus quecketti", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Scylliogaleus", "size": "Small","depth": "Mesopelagic", "yod": 1902, "OneIn": 47000},
            // Triakidae | Carcharhiniformes | Triakis | 5 species
            { "name": "Sharpfin Houndshark", "scientificName": "Triakis acutipinna", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Triakis", "size": "Small","depth": "Epipelagic", "yod": 1968, "OneIn": 64000},
            { "name": "Spotted Houndshark", "scientificName": "Triakis maculata", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Triakis", "size": "Small","depth": "Epipelagic", "yod": 1867, "OneIn": 13000},
            { "name": "Sharptooth Houndshark", "scientificName": "Triakis megalopterus", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Triakis", "size": "Small","depth": "Epipelagic", "yod": 1839, "OneIn": 56000},
            { "name": "Banded Houndshark", "scientificName": "Triakis scyllium", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Triakis", "size": "Small","depth": "Epipelagic", "yod": 1839, "OneIn": 870000},
            { "name": "Leopard Shark", "scientificName": "Triakis semifasciata", "family": "Triakidae", "order": "Carcharhiniformes", "genus": "Triakis", "size": "Small","depth": "Epipelagic", "yod": 1855, "OneIn": 91000},
        ];

function hasRequiredClassification(species) {
    return ["name", "family", "order", "genus"].every(field => {
        const value = species?.[field];
        return typeof value === "string" && value.trim() && value.trim().toLowerCase() !== "unknown";
    });
}

// Make available globally
window.sharks = sharks.filter(hasRequiredClassification);
console.log("sharks.js loaded, window.sharks length:", window.sharks ? window.sharks.length : undefined);

const scientificNamesSettingKey = "sharkdleShowScientificNames";

function getShowScientificNames() {
    try {
        return localStorage.getItem(scientificNamesSettingKey) !== "false";
    } catch {
        return true;
    }
}

function getVisibleScientificName(species) {
    return getShowScientificNames() ? species.scientificName || "" : "";
}

function getSpeciesScientificNameMarkup(species) {
    const scientificName = getVisibleScientificName(species);
    if (!scientificName) return "";

    const label = document.createElement("small");
    label.className = "species-scientific-name";
    label.textContent = scientificName;
    return label.outerHTML;
}

if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", () => {
    const scientificNamesToggle = document.getElementById("show-scientific-names-toggle");
    if (!scientificNamesToggle) return;
    scientificNamesToggle.checked = getShowScientificNames();
    scientificNamesToggle.addEventListener("change", () => {
        localStorage.setItem(scientificNamesSettingKey, String(scientificNamesToggle.checked));
    });
});
