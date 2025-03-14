<script setup lang="ts">

  definePageMeta({
    layout: 'backoffice',
    middleware: 'auth'
  });

</script>

<template>
  <div class="flex flex-col gap-4 py-16">
    <h3 class="font-regular text-3xl pb-4 pl-2">TUTORIAL</h3>
    <video controls class="w-full rounded pb-8">
      <source src="@/assets/videos/7095746-hd_1366_720_50fps.mp4" type="video/mp4"/>
    </video>
    <div class="font-regular">
      <h4 class="sub">STEP 1</h4>
      <p class="padding-left">Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Proin ornare diam ipsum, vel tempor nisl fringilla a. Nulla ut vehicula nisi.
        Praesent ut consequat dui, at congue ipsum. Cras facilisis lacinia aliquam.
        Etiam convallis sagittis consequat. Maecenas auctor, justo sed feugiat dapibus,
        lectus enim convallis urna, quis venenatis est justo a sapien. In laoreet nibh
        a blandit fermentum. In eget velit at quam condimentum consectetur. Nunc vehicula
        nunc at augue condimentum iaculis. Morbi nec laoreet dui.
      </p>

      <h4 class="sub mt-4">STEP 2</h4>
      <p class="padding-left">Nam finibus eros in elit iaculis, et dapibus turpis egestas.
        Proin sit amet volutpat eros. Nulla eget dapibus dolor. Etiam vel est ac ex interdum
        fringilla quis at metus. Phasellus eu sapien in leo imperdiet maximus ultricies vitae ex.
        Donec at pellentesque tortor. Etiam ac arcu vulputate eros euismod vulputate. Fusce magna
        mi, auctor ac consequat a, fermentum eu leo. Suspendisse molestie elementum nulla iaculis convallis.
        Praesent quis venenatis enim, nec finibus arcu. Sed ac tempor odio. Praesent aliquet et arcu quis molestie.
        Sed semper nibh id semper dictum. Maecenas ac leo elit. Phasellus at vehicula nunc.
      </p>

      <h4 class="sub mt-4">STEP 3</h4>
      <p class="padding-left">Vivamus interdum, sem sed ornare aliquet, metus enim iaculis erat,
        ac porttitor nunc enim id nibh. Quisque vestibulum urna vel mollis mattis. Etiam gravida neque
        non hendrerit lacinia. Maecenas tincidunt neque a neque venenatis, ut tristique justo maximus. Ut
        lobortis interdum dolor, nec suscipit lacus tempus quis. Duis mauris nisl, scelerisque non ultricies
        in, hendrerit sed nisl. Nam ultrices risus massa, a interdum elit hendrerit a. Suspendisse volutpat lacinia
        tincidunt. Proin ut lorem mi. Phasellus placerat scelerisque pharetra. Quisque at augue ligula.
      </p>

      <h4 class="sub mt-4">STEP 4</h4>
      <p class="padding-left">Integer tempor rhoncus malesuada. Phasellus ultricies a purus quis ultricies.
        Vestibulum ipsum ex, aliquet ac odio quis, auctor ornare orci. Sed sit amet quam neque. Aenean vulputate
        condimentum erat, ut convallis lorem egestas vel. Aliquam maximus elit leo, venenatis consectetur ex dignissim sed.
        Duis ut sapien at lorem luctus condimentum ac non dui. Curabitur eget imperdiet metus. Donec ac ullamcorper justo.
        Pellentesque dignissim consequat sollicitudin. Etiam interdum mauris eu accumsan porta. Pellentesque porta bibendum
        turpis, sed dignissim quam varius ac. Aenean sed dui dapibus, pretium dui in, vestibulum tellus. Aenean fringilla
        lacus in interdum semper.
      </p>

      <h4 class="sub mt-4">STEP 5</h4>
      <p class="padding-left">Mauris condimentum nisl ullamcorper ornare faucibus. Suspendisse nunc massa, vehicula ac
        ipsum elementum, consectetur rhoncus quam. Aliquam mattis est quis nunc rutrum, eu pretium odio tincidunt.
        Proin laoreet ornare nisi eu mollis. Nam a lectus eget sapien gravida feugiat. Aliquam quis arcu quis ligula
        blandit bibendum. Duis ante nibh, imperdiet a nisi sit amet, mollis pellentesque odio. Pellentesque pretium
        facilisis elementum. Mauris porttitor sodales nisl, eget efficitur est varius sed. Cras ipsum sem, mollis eget
        aliquet nec, commodo vel augue. Donec imperdiet libero eget semper semper. Suspendisse nec viverra diam, sit
        amet convallis sapien. Sed iaculis, nibh eu faucibus vestibulum, urna ex tristique dui, ut auctor ligula diam
        eget ante. Donec vehicula eget sem ac convallis. Nam tellus tellus, finibus a diam ut, sagittis vulputate quam.
        Maecenas rutrum felis eget tempor pellentesque.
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