class Pizza{
    nazwa;
    sosPomidorowy;
    szynka;
    salami;
    ser;
    pomidory;
    pieczarki;
    rukola;
    cebulkaBiala;
    cebulkaCzerwona;
    papryka;
    ananas;
    oliwkiCzarne;
    oliwkiZielone;
    kukurydza;
    oregano;
    sosy;

    constructor(nazwa, sosPomidorowy, szynka, salami, ser, pomidory, pieczarki, rukola, cebulkaBiala, cebulkaCzerwona, papryka, ananas, oliwkiCzarne, oliwkiZielone, kukurydza, oregano, sosy){
        this.nazwa = nazwa
        this.sosPomidorowy = sosPomidorowy
        this.szynka = szynka
        this.salami = salami
        this.ser = ser
        this.pomidory = pomidory
        this.pieczarki = pieczarki
        this.rukola = rukola
        this.cebulkaBiala = cebulkaBiala
        this.cebulkaCzerwona = cebulkaCzerwona
        this.papryka = papryka
        this.ananas = ananas
        this.oliwkiCzarne = oliwkiCzarne
        this.oliwkiZielone = oliwkiZielone
        this.kukurydza = kukurydza
        this.oregano = oregano
        this.sosy = sosy
    }
}

let capricciosa = new Pizza("capricciosa", true, true,  false, true, false, true,  false, false, false, false, false, true,  false, false, true, false)
let diavola = new Pizza("diavola", true, false, true,  true, false, false, false, false, false, true,  false, false, false, false, true, false)
let fiesta = new Pizza("fiesta", true, true,  false, true, false, false, false, false, true,  true,  false, false, false, true,  true, false)
let hawajska = new Pizza("hawajska", true, true,  false, true, false, false, false, false, false, false, true,  false, false, false, true, false)
let margherita = new Pizza("margherita", true, false, false, true, false, false, false, false, false, false, false, false, false, false, true, false)
let prosciutto = new Pizza("prosciutto", true, true,  false, true, false, false, false, false, false, false, false, false, false, false, true, false)
let rucola = new Pizza("rucola", true, false, true,  true, false, false, true,  false, false, false, false, false, false, false, true, false)
let wegetarianska = new Pizza("wegetarianska", true, false, false, true, true,  false, true,  false, false, true,  false, false, false, true,  true, false)
let custom = new Pizza("custom", true, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false)

let przypisanePizze = {
    "capricciosa": capricciosa,
    "diavola": diavola,
    "fiesta": fiesta,
    "hawajska": hawajska,
    "margherita": margherita,
    "prosciutto": prosciutto,
    "rucola": rucola,
    "wegetarianska": wegetarianska,
    "custom": custom
}