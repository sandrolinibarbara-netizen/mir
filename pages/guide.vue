<script setup lang="ts">

</script>

<template>
  <section class="w-[90vw] pt-24 m-auto pb-16">
    <H2 title-italic="Terms & " title-reg="Conditions" class="pt-8 pb-12" color-italic="braun" color-reg="braun"/>
    <div class="pb-12">
      <p class="font-regular">
        ART. 1<br/>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a consequat sapien, at sodales augue. Nullam pellentesque non elit quis lobortis.
        Praesent rhoncus metus porta sagittis lacinia. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sed massa nec ex convallis iaculis a auctor eros.
        Vivamus efficitur odio eu semper volutpat. Aliquam non magna est. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
        Pellentesque egestas dui tortor, vitae blandit leo tristique nec. Suspendisse ac diam quis nunc sagittis aliquam. Nulla viverra, felis eget auctor sodales,
        leo lectus auctor leo, vel dapibus odio dui ac tellus. Nam ut placerat ex. Vivamus tempus erat ligula, quis mattis nisi feugiat id. Nam vel eros tempor, consequat
        orci ac, maximus metus. Suspendisse et tellus pretium urna semper rutrum.<br/>
        <br/>
        ART. 2<br/>
        Phasellus id tincidunt justo. Nam id consectetur nunc, at bibendum tortor. Etiam tristique sapien vitae justo feugiat, vel egestas augue molestie.
        Sed suscipit enim tortor, et consectetur lacus pulvinar vel. Sed volutpat mi ut metus maximus mollis. Integer aliquet felis pharetra mi semper malesuada.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br/>
        <br/>
        ART. 3<br/>
        Ut consectetur ligula eget convallis molestie. Curabitur consectetur erat et convallis iaculis. Vestibulum ante ipsum primis in faucibus orci luctus et
        ultrices posuere cubilia curae; Praesent auctor tortor eu turpis cursus facilisis. Maecenas sed eros ut arcu volutpat semper non a dolor. Suspendisse a ante
        feugiat, commodo quam sit amet, maximus est. Cras sodales suscipit maximus. Fusce fringilla eros eget est mollis porttitor. Vivamus pellentesque, tellus at
        vestibulum hendrerit, lectus odio luctus tortor, eu scelerisque dui nisl a tortor. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.<br/>
        <br/>
        ART. 4<br/>
        Cras id sem nec quam suscipit vestibulum. Morbi convallis risus a rhoncus accumsan. Praesent laoreet lacus eros, vel faucibus lectus hendrerit vitae. Curabitur eleifend fringilla justo,
        eu posuere enim vulputate sed. Curabitur vel arcu erat. Aenean vehicula, leo ac gravida faucibus, nunc nibh suscipit mauris, nec volutpat leo dolor sit amet urna. Aliquam condimentum
        fermentum auctor. Nam sit amet ipsum et dolor laoreet sagittis eget quis urna. Integer tristique aliquam libero vitae aliquam.<br/>
        <br/>
        ART. 5<br/>
        Nam porta dolor quis ligula finibus vulputate. Mauris tempus nisl aliquam, mollis nibh ac, accumsan sapien. Cras euismod dolor a leo rhoncus ornare non id arcu. Aenean erat purus,
        tempus maximus sodales tincidunt, vestibulum vitae tortor. Ut ac tincidunt massa. Morbi in libero elit. Sed ut lorem ac massa ullamcorper tincidunt. Orci varius natoque penatibus et
        magnis dis parturient montes, nascetur ridiculus mus. Morbi hendrerit finibus enim vel varius. Proin condimentum sapien nec porta venenatis. Donec lobortis aliquam leo, consectetur
        fermentum velit posuere at. Donec pulvinar lectus in magna tempor dignissim. Duis urna dolor, ultricies vel iaculis at, tristique nec dolor.
      </p>
    </div>
    <div class="flex min-[840px]:flex-row flex-col double-accordion">
      <div class="min-[840px]:w-2/4 w-full">
        <Accordion question="How do I subscribe?" item-classes="pt-4 w-full" body-classes="pt-6" :border-bottom="true">
          <p>Duis congue enim vel sapien sagittis, quis ultricies sapien sagittis. Praesent eget eros eget massa blandit euismod nec sit amet libero. Pellentesque auctor vehicula turpis.
            Phasellus scelerisque turpis quis posuere ultrices. Sed accumsan, leo sit amet aliquam egestas, nisi lorem pulvinar turpis, in tempus tellus enim at sapien. Donec varius libero
            id ante tincidunt tincidunt. Integer rutrum tempor nulla, iaculis aliquet turpis viverra sit amet.</p>
        </Accordion>

        <Accordion question="Why does my subscription have to be approved?" item-classes="pt-4 w-full" body-classes="pt-6" :border-bottom="true">
          <p>Sed euismod vel purus vitae ultrices. Nullam in ultrices ante. Ut quis sapien a elit commodo lacinia. Sed sed nulla in lorem tincidunt tincidunt nec sit amet justo. Proin eu ante mi.
            Ut porta risus vitae ex auctor, vitae auctor diam volutpat. Suspendisse in condimentum ante. Quisque sit amet erat ante. Etiam semper malesuada turpis a semper. Praesent nec vehicula justo.
            Curabitur at massa orci. Vivamus posuere cursus purus, nec consequat libero tristique eget. Cras nec felis ac urna rhoncus rutrum ut id augue. Curabitur finibus felis quis mauris bibendum
            tincidunt volutpat et orci. Duis lobortis neque ac aliquam commodo.</p>
        </Accordion>
      </div>

      <Accordion question="How do I pay?" item-classes="pt-4 min-[840px]:w-2/4 w-full" body-classes="pt-6" :border-bottom="true">
        <p>Phasellus ut mattis nibh. Maecenas vel massa neque. Proin varius augue et mattis mollis. Morbi mi ex, aliquet et risus ac, finibus rutrum metus. Praesent elementum quam sed leo sodales,
          id ultrices augue sodales. Sed a nibh ut nibh volutpat fringilla. Ut commodo turpis sed augue tempus, eu egestas purus molestie. Ut malesuada magna a malesuada congue. Nunc sit amet pulvinar risus.
        </p>
      </Accordion>
    </div>
  </section>

</template>

<style scoped lang="scss">
  @media all and (min-width:840px) {
    .double-accordion {
      gap: 1rem;
    }
  }
</style>