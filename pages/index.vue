<template>
  <section class="h-screen w-screen relative text-center">
    <img class="absolute z-0 object-cover object-center h-screen w-screen" src="@/assets/images/da465aa15acdd84de8687aa450df1300.jpeg" alt="hero-violin"/>
    <div class="relative z-10" style="top:55%; transform:translateY(-55%);">
    <h1>
      <span class="font-italic text-h-orange text-9xlb font-extralight"><em>Welcome</em></span><br/>
      <span class="font-regular text-menu text-8xl">in the world of MIR</span>
    </h1>
      <p class="font-italic text-menu text-3xl font-extralight opacity-50 mt-2">Lorem ipsum</p>
    </div>
    <p class="relative z-10 font-italic text-menu text-3xl font-extralight opacity-50" style="bottom:-70%;">Scroll</p>
  </section>

  <section class="bg-web-back py-16">
    <div class="h-[70vh] w-[90vw] flex m-auto gap-2 justify-between align-center">
      <div class="w-1/5 ml-24 flex flex-col gap-24">
        <p class="text-2.5xl font-regular text-braun">Start by publishing your instruments
          to create a
          globally-tiered archive of tools under the guidance of industry experts to create the largest digital archive from past to future</p>
        <ButtonCta content="Subscribe now &rarr;" color="braun"/>
      </div>
      <div class="w-3/5 h-full flex gap-12 align-center">
        <InstrumentCard />
      </div>
    </div>
  </section>

  <section class="bg-web-back py-16 text-center">
    <div class="h-[80vh] w-[90vw] m-auto flex flex-col align-center justify-center">
      <h2>
        <span class="font-italic text-h-orange text-9xlb font-extralight mr-4"><em>Top</em></span>
        <span class="font-regular text-h-orange text-9xlb">Instruments</span>
      </h2>
      <div>
        <ul class="flex gap-4 mt-16">
          <SliderItem instrument="Spruce Violin" author="Anthony Edwards"/>
          <SliderItem instrument="Ebony Viola" author="Rudy Gobert"/>
          <SliderItem instrument="Willow Cello" author="Mike Conley"/>
          <SliderItem instrument="Maple Double Bass" author="Naz Reid"/>
        </ul>
      </div>
    </div>
  </section>

  <section class="bg-chocolate py-8">
    <div class="w-[90vw] m-auto">
      <HomeNav section="Archive" subSection="Instrument Makers"/>
      <HomeNav section="Archive" subSection="Collectionists"/>
      <HomeNav section="Guide &" subSection="Rules"/>
    </div>
  </section>

  <section class="bg-chocolate py-16">
    <div class="w-[90vw] h-[70vh] m-auto align-center justify-center">
      <Slide />
    </div>
  </section>

  <section class="bg-web-back pb-16 pt-20">
    <div class="w-[80vw] m-auto align-center justify-center">
      <h2 class="mb-10">
        <span class="font-italic text-braun text-9xlb mr-4"><em>Subscription</em></span>
        <span class="font-regular text-braun text-9xlb">Plans</span>
      </h2>
      <p class="text-slate-950 w-full text-0.5xl font-light">Puoi caricare foto dettagliate, fornire descrizioni e impostare prezzi. Gli acquirenti possono cercare strumenti per tipo, marca e prezzo, e ci sono funzionalità come recensioni, consigli sulla manutenzione e una community musicale.</p>
      <div class="flex w-full gap-4 pt-16">
        <SubPlan name="Visitor" :price=199 :checked=4 />
        <SubPlan name="Instrument Maker" :price=299 :checked=8 />
        <SubPlan name="Collectionist" :price=399 :checked=10 />
      </div>
    </div>
  </section>

  <section class="bg-web-back py-16">
    <div class="w-[80vw] m-auto flex flex-col align-center justify-center pb-8">
      <h2 class="font-italic text-9xlb text-braun pt-8 pb-12">Questions?</h2>
      <form class="w-[50%]">
        <div class="flex flex-col gap-4">
          <div class="flex gap-4 w-full">
            <div class="flex flex-col w-2/4">
              <label for="name-surname" class="text-slate-950 font-light pl-1">Nome e Cognome</label>
              <input type="text" id="name-surname" class="p-2 rounded bg-white" style="border: #D4712F solid 1px" placeholder="es.: Mario Rossi"/>
            </div>
            <div class="flex flex-col w-2/4">
              <label for="email" class="text-slate-950 font-light pl-1">Email</label>
              <input type="text" id="email" class="p-2 rounded bg-white" style="border: #D4712F solid 1px" placeholder="es.: test@gmail.com"/>
            </div>
          </div>
          <div class="flex flex-col">
            <label for="message" class="text-slate-950 font-light pl-1">Messaggio</label>
            <textarea type="text" id="message" class="p-2 rounded bg-white" style="border: #D4712F solid 1px" placeholder="es.: Il tuo messaggio"/>
          </div>
          <div class="flex flex-col mt-4 px-2">
            <label class="text-sm"><input type="checkbox"/> Accetto e dichiaro di aver letto e compreso le politiche del sito.</label>
            <label class="text-sm"><input type="checkbox"/> Iscrivendoti, accetti i nostri Termini di Utilizzo e la nostra Informativa sulla Privacy.</label>
          </div>
        </div>
        <div class="py-8 w-full text-end">
          <ButtonWeb content="Send" color="braun"/>
        </div>
      </form>
    </div>
  </section>

  <Footer />
</template>
<script setup lang="ts">
</script>