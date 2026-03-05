<script setup lang="ts">

  definePageMeta({
    layout: 'backoffice',
    middleware: 'auth'
  });

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">TUTORIAL</h3>

    <div class="font-regular">
      <h4 class="sub">STEP 1</h4>
      <p class="padding-left">
        To create a new instrument, you need to enter the user profile section by clicking on your profile button in the upper
        right corner of the homepage, click on “Instrument List” and then click on “Add an instrument”. <br/>
        Choose the instrument you want to create and click on “Next.”<br/>
        Once the instrument entry page is open, you can upload a maximum of 6 good quality photos and all instrument specifications.<br/>
        Once every piece of information is entered, click “Next”.<br/>
        On the next page, you will be able to add a video link from any page or website. Click “Next.”<br/>
        On the next page, it will be possible to add an audio file. Click “Next.”<br/>
        On the next and final page, check that all the information is correct, then click “Submit”.<br/>
        Now the instrument has been taken over by MIR.
      </p>

      <video controls class="w-full rounded py-8">
        <source src="@/assets/videos/instrument-creation.mov"/>
      </video>

      <h4 class="sub mt-4">STEP 2</h4>
      <p class="padding-left">MIR will review the instrument, and once approved it will be possible to publish it.
      </p>

      <video controls class="w-full rounded py-8">
        <source src="@/assets/videos/instrument-approval.mov"/>
      </video>

      <h4 class="sub mt-4">STEP 3</h4>
      <p class="padding-left">Once approved by MIR, to publish the instrument you have to go to the user
        profile section by clicking on your profile button in the upper
        right corner of the homepage, click on “Instrument List” and then select the approved instrument<br/>
        In the box titled 'Status', click 'Ok' in order to publish the instrument.
      </p>

      <video controls class="w-full rounded py-8">
        <source src="@/assets/videos/instrument-publishing.mov"/>
      </video>

      <h4 class="sub mt-4">STEP 4</h4>
      <p class="padding-left">The instrument will now be visible on your personal page.
      </p>
</div>
  </div>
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
</style>