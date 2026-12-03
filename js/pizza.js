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

let capricciosa = new Pizza("Capricciosa", true, true,  false, true, false, true,  false, false, false, false, false, true,  false, false, true, false)
let diavola = new Pizza("Diavola", true, false, true,  true, false, false, false, false, false, true,  false, false, false, false, true, false)
let fiesta = new Pizza("Fiesta", true, true,  false, true, false, false, false, false, true,  true,  false, false, false, true,  true, false)
let hawajska = new Pizza("Hawajska", true, true,  false, true, false, false, false, false, false, false, true,  false, false, false, true, false)
let margherita = new Pizza("Margherita", true, false, false, true, false, false, false, false, false, false, false, false, false, false, true, false)
let prosciutto = new Pizza("Prosciutto", true, true,  false, true, false, false, false, false, false, false, false, false, false, false, true, false)
let rucola = new Pizza("Rucola", true, false, true,  true, false, false, true,  false, false, false, false, false, false, false, true, false)
let wegetarianska = new Pizza("Wegetarianska", true, false, false, true, true,  false, true,  false, false, true,  false, false, false, true,  true, false)
let custom = new Pizza("Custom", true, false, false, false, false, false, false, false, false, false, false, false, false, false, true, false)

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