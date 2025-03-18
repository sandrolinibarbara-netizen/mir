<script setup lang="ts">
  const tab = ref();
</script>

<template>
  <section class="w-[90vw] pt-24 m-auto pb-16">
    <H2 title-italic="What is a " title-reg="Tag" class="pt-8 pb-12" color-italic="braun" color-reg="braun"/>
    <div class="wrapper">
      <iframe class="rounded mx-auto max-h-[70vh]" src="https://www.youtube.com/embed/wPV2yev14bU?si=LWgeFBye4vDshI4x" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    </div>
      <v-tabs
        v-model="tab"
        align-tabs="start"
        class="mt-8"
    >
      <v-tab :value="1">English</v-tab>
      <v-tab :value="2">Italiano</v-tab>
    </v-tabs>

    <v-tabs-window v-model="tab" class="w-full my-12 px-2">
      <v-tabs-window-item :value=1>
        <div class="font-regular">
          <h4 class="sub">WHAT IS AN NFC TAG?</h4>
          <p class="padding-left">NFC tags are microchips with an antenna, which can hold information and be read quickly and easily by an NFC-enabled cell phone or tablet. (NFC stands for Near Field Communication and means, literally, proximity communication.)
          In fact, NFC technology enables connectivity secure wireless between two devices, with associated data exchange.
          The exchange takes place safely and quickly. In the case of smartphones, it is sufficient to bring them close together The security lies precisely in the proximity that the devices must maintain.
          Physically, they are tiny chips (integrated circuits) connected to an antenna. The chip has a unique code and a memory part. The antenna allows the chip to interact with an NFC reader, such as an NFC smartphone.
          They do not require direct power supply. In fact, they are activated by the magnetic field of the NFC sensor of the cell phone. They do not require any direct power supply because they are activated directly by the magnetic field of the NFC sensor of the cell phone or device that reads them. A Tag can therefore stick to an object for years and continue to function without any problems.
          All NFC Tags have a unique code, called the UID (Unique ID), located in a part of the memory that is not modifiable. Through the UID, it is therefore possible to uniquely associate an NFC Tag with an instrument, previously entered by the luthier on the portal.
          </p>

          <h4 class="sub mt-4">MEMORY</h4>
          <p class="padding-left">The available memory of NFC tags varies by chip type, but generally in the most popular ones it is less than 1 kilobyte. This may appear to be a limitation, but in reality it only takes a few bytes to achieve amazing functions, thanks in part to the NDEF standard, the data format for NFC encoded by the NFC Forum. For our use, this is simply a transcription of a URL that links to a web page on MIR's portal.
          The Tag, thus programmed, can be applied to any object, as well as inserted into the instrument. With this feature, TAGs are similar to a QR Code, but they have a greater data capacity, and do not require, at least for Android, any application to be read. In addition, the memory of an NFC Tag is divided into several blocks, which can be used for the development of more complex applications (e.g., inventoried).
          </p>

          <h4 class="sub mt-4">WHAT FORMAT THEY HAVE AND WHAT THEY ARE MADE OF</h4>
          <p class="padding-left">They are in the form of discs with very small sizes (discs with diameters starting from 10mm and h.1.9mm or even 120 μm± 15µm), made of different materials (aluminum, nylon, PP), with an operating temperature from -35°C to 70°C.
          </p>
          <h6 class="article">NB. For instruments (e.g., electric guitars) with metal components</h6>
          <p class="more-padd-left">One of the common problems with all NFC Tags is that they do not work when placed over a metal surface. For this, special tags, called shielded (or anti-metal) tags, have been made that can be applied to metal or any lat conductor.</p>

          <h4 class="sub mt-4">HOW AND WHERE CAN IT BE APPLIED?</h4>
          <p class="padding-left">Tags are adhesive. They have adhesive that an anti-corrosive is particularly resistant to weather, humidity and temperature changes and are very easy to apply
          </p>

          <h4 class="sub mt-4">BY WHOM IT IS PROGRAMMED AND WHEN IT CAN BE ENTERED INTO THE INSTRUMENT</h4>
          <p class="padding-left">The TAG is programmed by MIR and then we will be responsible for sending pre-programmed quantities to luthiers who have requested them at the time of registration on MIR. The luthier , when inserting the TAG into the instrument and consequently registering it on the portal, will have to scrupulously respect the chronology of TAGs received. Automatically , when the registration of the instrument on the portal is finished, the functionality can immediately be verified.
          For those who will have requested it, the TAG can be placed also on the certificate that the luthier produces himself. The recommended location is under one of the photographs on the certificate that accompanies the (in label format) instrument. We send a pair with the same indicative code will, of course, as the one inserted in the instrument. Again, it is recommended that the chronology indicated by us be strictly adhered to.
          </p>

          <h4 class="sub mt-4">PASSWORD LOCK</h4>
          <p class="padding-left">The Tag is also called "locked" and can no longer be overwritten. It is locked with a password and can be reprogrammed only by those who know the password.
          </p>
          <h4 class="sub mt-4">HOW MUCH DOES A TAG COST (to be inserted in the instrument and/or on the certificate)</h4>
          <p class="padding-left">The TAG already pre-set by MIR has a unit cost of € 20.00 (VAT EXCLUDED) per piece.
          </p>
          <h4 class="sub mt-4">How to enable/disable NFC on my cell phone?</h4>
          <p class="padding-left">Normally all cell phones have NFC enabled by default. Otherwise, it takes only a few simple steps:</p>
          <ul class="padding-left">Android: Settings > Wireless and Networks > (Other) > NFC
            <li>Windows Phone: App List > Settings > Tap and Share > NFC Sharing</li>
            <li>Huawei - OPPO: Settings > Device connection > NFC > ON</li>
            <li>IPhone: caution! NFC works only with an iPhone 7 or newer. Settings > Control center > Additional controls > NFC</li>
          </ul>
          <p class="padding-left">For information on NFC Tag compatible Mobile Phones and Tablets ask MIR for information at <strong>info@mirweb.it</strong></p>
        </div>
      </v-tabs-window-item>
      <v-tabs-window-item :value=2>
        <div class="font-regular">
          <h4 class="sub">COSA È UN TAG NFC?</h4>
          <p class="padding-left">I Tag NFC sono dei microchip con un'antenna, che possono contenere informazioni ed essere letti in modo semplice e rapido da un cellulare o un tablet dotato di NFC. (NFC è l'acronimo di Near Field Communication e significa, letteralmente,comunicazione di prossimità).
            La tecnologia NFC consente infatti una connettività wireless sicura tra due dispositivi, con relativo scambio di dati.
            Lo scambio avviene in totale sicurezza e in modo veloce. Nel caso di smartphone, è sufficiente avvicinarli La sicurezza è data proprio dalla vicinanza che devono mantenere i dispositivi.
            Fisicamente sono dei minuscoli chip(circuiti integrati)collegati a un'antenna. Il chip ha un codice univoco e una parte di memoria. L'antenna permette al chip di interagire con un lettore NFC, come ad esempio uno smartphone NFC.
            Non richiedono alimentazione diretta. Vengono infatti attivati dal campo magnetico del sensore NFC del cellulare. Non necessitano di alcuna alimentazione diretta, perché vengono attivati direttamente dal campo magnetico del sensore NFC del cellulare o del dispositivo che li legge. Un Tag può quindi rimanere incollato a un oggetto per anni e continuare a funzionare senza problemi.
            Tutti i Tag NFC sono dotati di un codice univoco, chiamato UID (Unique ID), localizzato in una parte della memoria che non è modificabile. Tramite l'UID, è possibile quindi associare in maniera univoca un Tag NFC ad uno strumento, precedentemente inserito dal liutaio sul portale.
          </p>

          <h4 class="sub mt-4">MEMORIA</h4>
          <p class="padding-left">La memoria disponibile dei Tag NFC varia in base al tipo di chip, ma in genere in quelli più diffusi è inferiore a 1 kilobyte. Questo può apparire come un limite, ma in realtà bastano pochi byte per ottenere funzioni sorprendenti, anche grazie allo standard NDEF, il formato di dati per l'NFC codificato dall'NFC Forum. Per il nostro utilizzo si tratta semplicemente della trascrizione di un URL che rimanda a una pagina web del portale di MIR.
            Il Tag, così programmato, può essere applicato a un qualsiasi oggetto, oltre che inserito nello strumento.Con questa funzione, i TAG sono simili a un QR Code, ma sono dotati di una maggiore capacità di dati, e non richiedono, almeno per Android, alcuna applicazione per essere letti. Inoltre, la memoria di un Tag NFC è suddivisa in diversi blocchi, che possono essere utilizzati per lo sviluppo di applicazioni più complesse (ad esempio inventariato).
          </p>

          <h4 class="sub mt-4">CHE FORMATO HANNO E DI COSA SONO FATTI</h4>
          <p class="padding-left">Hanno forma di dischetti con misure contenutissime (dischetti di diametro a partire da 10 mm e h.1,9 mm o anche 120 μm ± 15µm), fatti di materiali diversi (alluminio, nylon, PP), con una temperatura di funzionamento da da -35°C a 70°C.</p>
          <h6 class="article">NB. Per strumenti (ad es. chitarre elettriche) con componenti in metallo</h6>
          <p class="more-padd-left">Uno dei problemi comuni a tutti i Tag NFC è che non funzionano se posizionati sopra una superficie metallica. Per questo, sono stati realizzati dei Tag appositi, chiamati schermati (o anti-metal), che possono essere applicati sul metallo o qualsiasi latro conduttore.</p>

          <h4 class="sub mt-4">COME E DOVE PUÒ ESSERE APPLICATO?</h4>
          <p class="padding-left">I Tag sono adesivi. Sono sono dotati di una colla anticorrosiva particolarmente resistente alle intemperie, all’umidità e agli sbalzi di temperatura e sono di facilissima applicazione.</p>

          <h4 class="sub mt-4">DA CHI È PROGRAMMATO E QUANDO PUÒ ESSERE INSERITO NELLO STRUMENTO</h4>
          <p class="padding-left">Il TAG viene programmato da MIR e poi sarà nostra cura spedirne quantitativi già programmati ai liutai che ne hanno fatto richiesta al momento della iscrizione su MIR. Il liutaio , nel momento dell’inserimento del TAG nello strumento e di conseguenza dell’iscrizione dello stesso sul portale, dovrà scrupolosamente rispettare la cronologia dei TAG ricevuti. Automaticamente , finita la registrazione dello strumento sul portale, potrà immediatamente essere verificata la funzionalità.
            Per chi ne avrà fatto richiesta, il TAG può essere inserito (in formato etichetta) anche sul certificato che il liutaio produce autonomamente. La posizione consigliata è sotto una delle fotografie del certificato che accompagna lo strumento. Ovviamente sarà nostra cura inviarne una coppia con lo stesso codice indicativo di quello inserito nello strumento. Anche in questo caso si consiglia di rispettare rigorosamente la cronologia da noi indicata.
          </p>

          <h4 class="sub mt-4">BLOCCO CON PASSWORD</h4>
          <p class="padding-left">Il Tag si dice anche “bloccato” e non può più essere sovrascritto. E’ bloccato con una password e può essere riprogrammato solo da chi conosce la password.
          </p>
          <h4 class="sub mt-4">QUANTO COSTA UN TAG (da inserire nello strumento e/o sul certificato)</h4>
          <p class="padding-left">Il TAG già preimpostato da MIR ha un costo unitario di € 20,00 (IVA ESCLUSA) al pezzo.
          </p>
          <h4 class="sub mt-4">Come fare per attivare/disattivare l'NFC sul mio cellulare?</h4>
          <p class="padding-left">Normalmente tutti i cellulari hanno NFC attivato default. Altrimenti bastano pochi e semplici passaggi:</p>
          <ul class="padding-left">Android: Impostazioni > Wireless e Reti > (Altro) > NFC
            <li>Windows Phone: Elenco delle app > Impostazioni > Tocca e condividi > Condivisione NFC</li>
            <li>Huawei - OPPO: Impostazioni > Connessione dispositivo > NFC > ON</li>
            <li>IPhone: attenzione! NFC funziona solo con un iPhone7 o più recente. Impostazioni > Centro di controllo > Ulteriori controlli > NFC</li>
          </ul>
          <p class="padding-left">Per informazioni sui Cellulari e Tablet compatibili con Tag NFC chiedere informazioni a MIR all’indirizzo <strong>info@mirweb.it</strong></p>
        </div>
      </v-tabs-window-item>
    </v-tabs-window>

<!--    <div class="flex min-[840px]:flex-row flex-col double-accordion">-->
<!--      <div class="min-[840px]:w-2/4 w-full">-->
<!--        <Accordion question="How do I subscribe?" item-classes="pt-4 w-full" body-classes="pt-6" :border-bottom="true">-->
<!--          <p>Duis congue enim vel sapien sagittis, quis ultricies sapien sagittis. Praesent eget eros eget massa blandit euismod nec sit amet libero. Pellentesque auctor vehicula turpis.-->
<!--            Phasellus scelerisque turpis quis posuere ultrices. Sed accumsan, leo sit amet aliquam egestas, nisi lorem pulvinar turpis, in tempus tellus enim at sapien. Donec varius libero-->
<!--            id ante tincidunt tincidunt. Integer rutrum tempor nulla, iaculis aliquet turpis viverra sit amet.</p>-->
<!--        </Accordion>-->

<!--        <Accordion question="Why does my subscription have to be approved?" item-classes="pt-4 w-full" body-classes="pt-6" :border-bottom="true">-->
<!--          <p>Sed euismod vel purus vitae ultrices. Nullam in ultrices ante. Ut quis sapien a elit commodo lacinia. Sed sed nulla in lorem tincidunt tincidunt nec sit amet justo. Proin eu ante mi.-->
<!--            Ut porta risus vitae ex auctor, vitae auctor diam volutpat. Suspendisse in condimentum ante. Quisque sit amet erat ante. Etiam semper malesuada turpis a semper. Praesent nec vehicula justo.-->
<!--            Curabitur at massa orci. Vivamus posuere cursus purus, nec consequat libero tristique eget. Cras nec felis ac urna rhoncus rutrum ut id augue. Curabitur finibus felis quis mauris bibendum-->
<!--            tincidunt volutpat et orci. Duis lobortis neque ac aliquam commodo.</p>-->
<!--        </Accordion>-->
<!--      </div>-->
<!--      <Accordion question="How do I pay?" item-classes="pt-4 min-[840px]:w-2/4 w-full" body-classes="pt-6" :border-bottom="true">-->
<!--        <p>Phasellus ut mattis nibh. Maecenas vel massa neque. Proin varius augue et mattis mollis. Morbi mi ex, aliquet et risus ac, finibus rutrum metus. Praesent elementum quam sed leo sodales,-->
<!--          id ultrices augue sodales. Sed a nibh ut nibh volutpat fringilla. Ut commodo turpis sed augue tempus, eu egestas purus molestie. Ut malesuada magna a malesuada congue. Nunc sit amet pulvinar risus.-->
<!--        </p>-->
<!--      </Accordion>-->
<!--    </div>-->
  </section>

</template>

<style scoped lang="scss">
.section {
  font-size: 1.5rem;
  font-weight: 800
}
.sub {
  font-weight: 600;
  font-size: 1.15rem;
  padding-left: 0.25rem
}
.article {
  padding-left: 0.5rem
}
.padding-left {
  padding-left: 0.5rem
}
.more-padd-left {
  padding-left: 0.75rem
}

.wrapper {
  position: relative;
  padding-bottom: 45%;
  padding-top: 25px;
  height: 0;
}
.wrapper iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

  @media all and (min-width:840px) {
    .double-accordion {
      gap: 1rem;
    }
  }
</style>