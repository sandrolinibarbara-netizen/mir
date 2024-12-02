<script setup lang="ts">

</script>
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
        <ButtonCta to="/signup" content="Sign up now &rarr;" color="braun"/>
      </div>
      <div class="w-3/5 h-full flex gap-12 align-center">
        <InstrumentCard />
      </div>
    </div>
  </section>

  <section class="bg-web-back py-16 text-center">
    <div class="h-[80vh] w-[90vw] m-auto flex flex-col align-center justify-center">
      <H2 title-italic="Top" title-reg="Instruments" class="pt-8 pb-12" color-italic="h-orange" color-reg="h-orange" :thin='true'/>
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
      <HomeNav section="Archive" subSection="Collectors"/>
      <HomeNav section="Guide &" subSection="Rules"/>
    </div>
  </section>

  <section class="bg-chocolate py-16">
    <div class="w-[90vw] h-[70vh] m-auto align-center justify-center">
      <Slide>
        <p class="w-2/4 font-regular text-menu text-1.5xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Suspendisse est purus, eleifend nec porttitor in, consequat ut nisl.
          Nullam augue dolor, efficitur vel mi in, elementum commodo nisi.
          In urna eros, ornare sed rutrum ut, lobortis sit amet quam.
          Integer a risus quis tellus pulvinar efficitur. Nam tincidunt ligula nisl, nec auctor ipsum efficitur at.
          Vestibulum ultricies dui vel ipsum sollicitudin, at dapibus ex porta. Vestibulum id aliquam magna, nec commodo lorem.
          Vestibulum vitae risus tellus. Etiam fermentum lectus ultricies lorem dictum, at rhoncus metus consequat.
        </p>
      </Slide>
    </div>
  </section>

  <section class="bg-web-back pb-16 pt-20">
    <div class="w-[80vw] m-auto align-center justify-center">
      <H2 title-italic="Subscription" title-reg="Plans" class="pt-8 pb-12" color-italic="braun" color-reg="braun"/>
      <p class="text-slate-950 w-full text-0.5xl font-light">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a consequat sapien, at sodales augue. Nullam pellentesque non elit quis lobortis.
        Praesent rhoncus metus porta sagittis lacinia. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <div class="flex w-full gap-4 pt-16">
        <SubPlan name="Visitor" :price=199 :checked=4 />
        <SubPlan name="Instrument Maker" :price=299 :checked=8 />
        <SubPlan name="Collector" :price=399 :checked=10 />
      </div>
    </div>
  </section>

  <section class="bg-web-back py-16">
    <div class="w-[80vw] m-auto flex flex-col align-center justify-center pb-8">
     <ContactForm title="Questions?" title-align="center"/>
    </div>
  </section>

</template>
