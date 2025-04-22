<script setup lang="ts">
  const tab = ref();
</script>

<template>
  <section class="w-[90vw] pt-24 m-auto pb-16">
    <H2 title-italic="Terms & " title-reg="Conditions" class="pt-8 pb-12" color-italic="braun" color-reg="braun"/>

    <v-tabs
        v-model="tab"
        align-tabs="start"
        class="mt-4"
    >
      <v-tab :value="1">English</v-tab>
      <v-tab :value="2">Italiano</v-tab>
    </v-tabs>

    <v-tabs-window v-model="tab" class="w-full my-12 px-2">
      <v-tabs-window-item :value=1>
        <div class="font-regular">
        <h3 class="section">A) VISITOR</h3>
        <h4 class="sub">ACCESS TO ONLINE SERVICES OF THE PORTAL MIRWEB.IT CONTRACT</h4>
        <h5 class="article">Art. 1 – Recitals</h5>
        <ul class="padding-left">
          <li>1.1. The registration on the website mirweb.it with the procedure referred to therein and in particularly with the final “I agree” and/or in any event, the access and use of the services provided by the portal mirweb.it requires the prior approval of the General Conditions set out below. Therefore, the user/visitor is to be deemed to have read, understood and accepted the conditions and the access to online services contract will be completed. In case the compulsory personal data provided from the User/Visitor were wrong, incomplete, fictitious or non-existent, even after a subsequent control, MIR S.r.l. will preserve the right not to activate, to suspend or to terminate the Service in any moment without giving any prior notice.</li>
          <li>1.2. M.I.R. S.r.l. and the new registered User accept all the General Conditions, they both acknowledge and agree that the selected User identification and the related Password are the only appropriate means to identify the User/Visitor entering the Services and for the entire duration of the Contract.</li>
          <li>1.3. The User/Visitor is responsible for maintaining the confidentiality of the password for the entire duration of the Contract and is solely responsible for any damage caused by any such unauthorised access and use of the password and/or the User Identification.</li>
        </ul>

      <h5 class="article">Art. 2 – Subject-matter</h5>
      <ul class="padding-left">
        <li>2.1. The terms and the conditions here below described concern the services provided by the Musical Instruments Register S.R.L. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Trento e Trieste n.148, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449.</li>
      </ul>

      <h5 class="article">Art. 3 – Description, nature and contents of the provided services</h5>
      <ul class="padding-left">
        <li>3.1. M.I.R. S.r.l. puts at its online Users/Visitors’ disposal a database concerning the art of making instruments and, more generally, the musical instruments. Information provided by luthiers, makers of musical instruments and private and public collectors has been organized, catalogued and incorporated into a specific database, divided into the different consultation sections.</li>
        <li>3.2. M.I.R. S.r.l. provides no assurance about the completeness, accuracy and reliability of the technical, esthetical and descriptive contents of the database information. M.I.R. S.r.l. has only an obligation of means by making available the information collected and undertakes only to verify the identity of the subjects providing the information.</li>
        <li>3.3. M.I.R. S.r.l. reserves the right to refuse to allow certain information to be available and at its sole discretion to delete information on the site without giving any prior notice and any explanation. It will not consider any economic claims coming from the Users and/or any other third party.</li>
      </ul>

      <h5 class="article">Art. 4 – Protection of intellectual and industrial property rights (Copyright and related rights)</h5>
      <ul class="padding-left">
        <li>4.1. The ownership of the copyright and of any other intellectual and industrial property rights, excluding licensed software, concerning the design, the graphic, the images, the content, all the programmes to process the information and the source codes and the database on the site mirweb.it are owned by M.I.R. S.r.l..</li>
        <li>4.2. The services provided by M.I.R. S.r.l. include contents owned by M.I.R. S.r.l. and/or licensed by third parties expressly identified and they are all protected by copyright, the law on trade marks, on patents and other specific laws. M.I.R. S.r.l is the owner of all the rights and/or the only licensee for the contents and the services on the site mirweb.it.
        It is categorically prohibited to modify, copy, publish, distribute, licence, sell and/or directly or indirectly exploit in any way the contents of the site mirweb.it.</li>
        <li>4.3. Through the services provided by M.I.R. S.r.l., the User/Visitor is allowed only to see, take a copy and download the database contents on the website only for personal use and only in order to obtain specific information. Therefore, the User/Visitor is strictly prohibited to use the contents taken from the site mirweb.it for commercial, business, promotional, professional and/or educational purposes, even if free of charge and/or non-profit-making.</li>
        <li>4.4. Any total or partial reproduction and/or utilization, copying or distribution of mirweb.it site contents for any use in discrepancy with the information contained in the present General Conditions, either free of charge or for commercial, professional or business purposes, is forbidden without the express authorisation of M.I.R. S.r.l.</li>
        <li>4.5 Trade names, drawings, photos, brands or any distinctive symbols used on the website are owned exclusively by M.I.R. S.r.l. and shall not be used without the prior written consent of M.I.R. S.r.l.
        Any hyperlinks to this site carried out using its own brand and/or distinctive symbols are also prohibited without the prior written consent of M.I.R. S.r.l.</li>
      </ul>

      <h5 class="article">Art. 5 – Processing of personal data (Privacy)</h5>
      <ul class="padding-left">
        <li>5.1. Consent
        <br/>Using and consulting the site mirweb.it, the User/Visitor expressively approves this Privacy Policy and is giving the consent for the processing of the data for the purposes described below.
        </li>
        <li>5.2. Processing of personal data
          <br/>This Privacy Policy is provided to ensure satisfactory compliance with its law obligations concerning personal data protection, that is the General Data Protection Regulation (EU) 2016/679 (hereinafter referred to as GDPR) and with the measures of the Personal Data Protection Supervisor Authority. Furthermore, the controller M.I.R. S.r.l believes that the privacy of its users is a fundamental element to be safeguarded in the context of its business and would, therefore, wish to provide any information to the interested party in order to ensure appropriate security of the personal data and to monitor the actual use of personal data.
        </li>
        <li>5.2.1. Controller of data processing
          <br/>The Data controller is Musical Instruments Register S.r.l. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Trento e Trieste n. 148, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449  in the person of its legal representative pro tempore domiciled at the registered office of the company.
        </li>
        <li>5.2.2. Place of data processing
          <br/>Data processing connected with the web services of the site mirweb.it takes place at the registered office of Musical Instruments Register S.r.l., in (26100) Cremona (Italia), Viale Trento e Trieste n. 148.
          No data/information collected through consultation of the Site mirweb.it will be communicated and/or shared to third parties. Personal data provided by Users/Visitors who request dispatch of informative material are used only for the purpose indicated at point 5.
        </li>
        <li>5.2.3. Purposes and methods of data processing
        <br/>Personal data provided by the User/Visitor are used towards fulfilling their requests and requirements. Data is used towards dealing with the registration, consultation, purchase and use of the services provided by M.I.R. S.r.l.
        While browsing our website, it is possible to have access to online services, entering personal data provided via electronic forms. Personal data may be used only for the purpose of fulfilling the service requested.
        The computer systems and software procedures used to operate this website acquire, during their normal operation, some personal data whose transmission is implicit in the use of Internet communication protocols. This category of data includes:
        <ul class="padding-left">
          <li>- the IP addresses;</li>
          <li>- the URI (Uniform Resource Identifier) addresses of the requested resources;</li>
          <li>- the operating system used by the User/Visitor;</li>
          <li>- and other parameters relating to the user’s IT environment.</li>
        </ul>
        These data are used only to obtain anonymous statistical information on the use of the site and to check its correct functioning. The data could be used to ascertain responsibility in case of hypothetical computer crimes against the site.
        </li>
        <li>5.2.4. Data provided voluntarily by the User/Visitor
          <br/>While browsing our website, the User/Visitor may provide personal data to have access to the requested services, for example sending an email or a contact request. The sender’s email address or other personal data will be subsequently acquired by M.I.R. S.r.l. and processed in order to reply to requests or to provide the requested service. Personal data provided by the User/Visitor will be transferred to third parties only in case it is necessary to comply with the User’s requests.
        </li>
        <li>5.2.5. Cookies
          <br/>While browsing our website, technical cookies can be installed on the User/Visitor’s device and the purpose to their use is to optimize the navigation and operation of the site.
        </li>
        <li>5.2.6. Rights of the interested parties
          <br/>Pursuant to the European legislation 679/2016 (GDPR) and to the Art. 7 of Legislative Decree 30 June 2003, within the limits and in accordance with the procedures laid down by the legislation, the User has the right:
        <ul class="padding-left">
          <li>- to object, in whole or in part, for legitimate reasons, to the processing of personal data concerning the User provided for the purposes of commercial information or for sending advertising materials or direct selling or for carrying out market research or commercial communication;</li>
          <li>- to request access to the personal data;</li>
          <li>- to know the origin of the personal data;</li>
          <li>- to have such data communicated in an intelligible form;</li>
          <li>- to have information about the logic applied, the purposes and methods of data processing;</li>
          <li>- to request correction, rectification, update, integration, erasure or transformation of your data in anonymous form or to obtain blocking of data processed in violation of the law, including those whose retention is unnecessary for the purposes for which the data were collected or subsequently processed;</li>
          <li>- to obtain in a structured, commonly used and automatically readable form at the sole cost of the eventual record personal data concerning you provided to a data controller, in case of consent-based processing;</li>
          <li>- right to lodge a complaint with the Supervisory Authority (Privacy Guarantor) for any alleged violation of the Regulation;</li>
          <li>- more generally, to enforce the rights recognised by legal regulations in force.</li>
        </ul>
          In case of processing personal data on the basis of legitimate interests, the rights of the data subjects should be ensured (except the right to data portability which regulations do not foresee), in particular the right to object to the processing that can be exercised by sending a request to the Data controller. Requests shall be addressed to the Data controller, as above indicated.
        </li>
      </ul>

      <h5 class="article">Art. 6 – Contract duration and termination</h5>
      <p class="padding-left">
        The contract shall enter into force when M.I.R. S.R.L. allows the access to the services provided on the site mirweb.it, following the procedures described hereto.
      </p>

      <h5 class="article">Art. 7– Limitation of liability</h5>
      <ul class="padding-left">
        <li>7.1. M.I.R. S.r.l. shall not be liable for any delay or failure in performance of the contract terms whether caused in whole or in part by unforeseeable events or force majeure.</li>
        <li>7.2. M.I.R. S.r.l. shall not be responsible towards the User/Visitor, except where fraud or gross negligence,  for any delay or failure in connection with or related to the use of the Internet caused by events beyond its control or its providers’ control.</li>
        <li>7.3. M.I.R. S.r.l. shall not be responsible for any damage, loss or costs incurred by the User/Visitor as a result of the non-performance of the contract for reasons not attributable to M.I.R. S.r.l., as then the User/Visitor shall be entitled to receive a full refund of the payment made and of any extra charges.</li>
      </ul>

      <h5 class="article">Art. 8 – Right of withdrawal</h5>
      <ul class="padding-left">
        <li>8.1. The User/Visitor has the right to cancel the contract within a period of 14 (fourteen) days starting from the day the User has been allowed to receive access to the online services provided on the site mirweb.it, following the procedures described hereto.</li>
        <li>8.2.  Notification of withdrawal shall be delivered to M.I.R. S.r.l. within the period of time above specified in order for the withdrawal period to start. To avail of the right of withdrawal it is required to provide an explicit declaration.</li>
        <li>8.3. Upon receipt of the withdrawal communication sent by the User, the Parties will be released from their mutual obligations.</li>
      </ul>

      <h5 class="article">Art. 9 – Notifications and claims</h5>
      <ul class="padding-left">
        <li>9.1. Written notifications addressed to M.I.R. S.r.l. and any claims shall only be considered valid if they are sent to the following address: M.I.R. S.r.l., Viale Trento e Trieste n. 148, 26100 Cremona (Italy) or submitted by email to the address info@mirweb.it</li>
        <li>9.2. The User/Visitor is required to indicate on the registration form the domicile or residence, the phone number and an email address to receive any notifications from  M.I.R. S.r.l.</li>
      </ul>

      <h5 class="article">Art. 10 – Transferability</h5>
      <p class="padding-left">
        This Contract may not be transferred by the User/Visitor without prior written consent of M.I.R. S.r.l. Any transfer or assignment made without prior written consent shall be null, void and of no effect.
      </p>

      <h5 class="article">Art. 11 – Applicable law and original version.</h5>
      <p class="padding-left">
        The contract is governed by the Italian law and the text in Italian shall constitute the sole authentic text, even if it has been translated also in other languages to facilitate the consultation for the User/Visitor.
      </p>

      <h5 class="article">Art. 12 – Competent Court</h5>
      <p class="padding-left">
        Both Parties agree and acknowledge that all disputes arising out of or in connection with this Contract, shall be finally settled under the rules of the Cremona Court (Italy).
      </p>

      <h3 class="section mt-8">B) INSTRUMENT MAKER - COLLECTOR</h3>
      <h4 class="sub">SERVICE CONTRACT FOR EXHIBITORS ON THE PORTAL MIRWEB.IT</h4>
      <h5 class="article">Art. 1 - Subject-matter</h5>
      <p class="padding-left">
        1.1. This Contract applies to trade relations between M.I.R. S.r.l. and the Exhibitors (art. 2.2) for data entering and processing on the database published on the website mirweb.it (art. 2.1).
      </p>

      <h5 class="article">Art. 2 - Terms</h5>
      <ul class="padding-left">
        <li>2.1. M.I.R. is the database on the website mirweb.it  related to manufacture of instruments and, more generally, the market of musical instruments. It is managed by Musical Instruments Register S.r.l., shortly known as the acronym M.I.R. S.R.L., company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Trento e Trieste n. 148, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449.</li>
        <li>2.2. The Exhibitor is authorized to insert instruments into the MIR database in order to publish them on the portal mirweb.it by requiring the registration. Subjects belonging to the following categories are entitled to become exhibitors:</li>
        <li>
          <ul class="padding-left">
            <li>2.2.1 Bowed and plucked string instrument luthier
            <p class="padding-left">Experienced professionals with proven experience who have:</p>
              <ul class="padding-left">
                <li>- Documentation required by the country in which they have their workshop/studio (for example, VAT number and Chamber of Commerce in Italy, VAT number or the equivalent for other European/extra European countries);</li>
                <li>- Membership to professional associations or registers in countries where documentation stated above is not required.</li>
              </ul>
            </li>

            <li>2.2.2 Guitar / bass guitar luthiers
              <p class="padding-left">Experienced professionals with proven experience, as set out in the previous point (bowed string/string instrument luthiers).</p>
            </li>

            <li>2.2.3. Other instrument makers (wind instruments, keyboard instruments, etc.)
            <p class="padding-left">Experienced professionals with proven experience who have:</p>
              <ul class="padding-left">
                <li>- Documentation required by the country in which they have their workshop/studio (for example VAT number and Chamber of Commerce in Italy, VAT number or the equivalent for other European/extra European countries);</li>
                <li>- Membership to professional associations or registers in countries where documentation stated above is not required.</li>
              </ul>
            </li>

            <li>2.2.4. Conservatories, Foundations, Collectors
              <p class="padding-left">The owner (either public or private) is required to be in possession of the authenticity certificate or a letter or documentation for every instrument of any collection stating for certain the origin and the authenticity of the instrument in question.
                In the absence of such documentation:</p>
              <ul class="padding-left">
                <li>- MIR experts will be working in order to provide an evaluation/cataloguing of the instruments;</li>
                <li>- MIR preserves the right to accept the registration.</li>
              </ul>
              <p class="padding-left">
                If required, the ownership of the instruments can remain anonymous and MIR undertakes to preserve the strictest confidentiality.
              </p>
            </li>
          </ul>
        </li>
      </ul>

      <h5 class="article">Art. – 3. Description, nature and contents of the provided services</h5>
      <ul class="padding-left">
        <li>
          3.1. M.I.R. S.r.l. puts at Exhibitors' disposal a space into a database concerning the art of making instruments and, more generally, the musical instruments.
          Personal and professional data, picture of instruments, their origin, technical and aesthetic features and any other information useful to identify the instruments exhibited shall be provided
          by the Exhibitor and will be accessible to the Visitor.
        </li>
        <li>
          3.2. MIR S.r.l.'s role does not go beyond the processing of information provided by Exhibitors that has been organized, catalogued and
          incorporated into a specific database, divided into the different consultation sections.
        </li>
        <li>
          3.3. M.I.R. S.r.l. provides no assurance about the completeness, accuracy and reliability of the technical, esthetical and descriptive
          contents of the database information. M.I.R. S.r.l. has only an obligation of means by making available the information collected and undertakes only to
          verify the identity of the subjects providing the information. Therefore, the Exhibitor is solely responsible for the correctness, authenticity and veracity of the information provided, which must be attributed only to the Exhibitor.
        </li>
        <li>
          3.4. M.I.R. S.r.l. reserves the right to refuse to allow certain information to be available and at its sole discretion to delete information on the site without giving any prior notice and any explanation. It will not consider any economic claims coming from the Exhibitors and/or any other third party.
        </li>
      </ul>

      <h5 class="article">Art. – 4 How to register Exhibitors</h5>
      <ul class="padding-left">
        <li>4.1. The registration of Exhibitors on the mirweb.it site takes place through the procedure indicated below.</li>
        The access and use of the services provided by the portal mirweb.it requires the prior approval of the General Conditions set out below. Therefore, the User/Visitor is to be deemed to have read, understood and accepted the conditions.  In case the compulsory personal data provided from the Exhibitor were wrong, incomplete, fictitious or non-existent, even after a subsequent control, MIR S.r.l. will preserve the right not to activate, to suspend or to terminate the Service in any moment without giving any prior notice, without prejudice to the possibility of seeking a judicial review to protect their own rights and interests.
        <li>4.2.  M.I.R. S.r.l. and the new registered Exhibitor accept all the General Conditions, they both acknowledge and agree that the selected Exhibitor identification and the related Password are the only appropriate means to identify the Exhibitor accessing the online services.</li>
        <li>4.3. The Exhibitor is responsible for maintaining the confidentiality of the password for the entire duration of the Contract and is solely responsible for any damage caused by any such unauthorised access and use of the password and/or the User Identification.</li>
        <li>4.4. The registration of a “New User” on the portal can be carried out both as a natural and legal person.</li>
        <li>4.5. The Exhibitor concerned to carry out the registration is requested to click on the button “SIGN UP”, to choose in the dialog box the right category and to fill in the registration form. Subsequently, the Exhibitor is required to confirm:
          <ul class="padding-left">
            <li>- the approval of the privacy regulations;</li>
            <li>- to have read in full the “Terms and conditions”, the “Registration requirements” and “How to register”.</li>
          </ul>
        </li>
        <li>
          In the registration form
          <br/>Natural persons are required to insert:
          <ul class="padding-left">
            <li>- an identification document (identity card, passport, driving licence);</li>
            <li>- a profile picture;</li>
            <li>- a short CV for the profile.</li>
          </ul>
        </li>

        <li>Legal persons are required to insert:
          <ul class="padding-left">
            <li>- company and/or firm’s logo;</li>
            <li>- chamber of commerce company registration and/or an equivalent document;</li>
            <li>- a short CV for the profile.</li>
          </ul>
        </li>

        <li>4.6. After having received the filled in forms and the required information, M.I.R. S.r.l. will send to the Exhibitor an email with the authorization to access the portal within one working day in order to have the possibility to register the instruments on the portal.</li>
        <li>4.7. The Exhibitor will be allowed a reasonable period to register the instruments built during the previous years. Once the time is expired, the annual limitation will come into play according to the category and instruments have to be registered as detailed below.</li>
      </ul>

      <h5 class="article">Art. 5 – How to insert data into the category of “Bowed/ plucked string instrument luthiers”</h5>
      <ul class="padding-left">
          <li>5.1. It is requested to insert for each instrument 3 high-definition photos (front/back/head-headstock) in order to recognize it unequivocally and to appreciate the construction qualities. In case of low-resolution photos MIR guarantees neither the correct printing of the certificate nor an appropriate view on the portal.</li>
          <li>5.2. Concerning the instruments inserted by the maker luthier, it is requested that the instruments comply with the deontological principles of handcrafted manufacturing. For the registration of new instruments, the luthier is obliged to respect the following annual limit: 12 violins and violas - 10 cellos - 8 double basses - 15 guitars - 80 bows. In case of construction in the same year of instruments belonging to two or more categories, this limit shall not exceed the amount of 10 instruments.</li>
        </ul>

      <h5 class="article">Art. 6 –  How to insert data into the category of “Guitar/ bass guitar luthiers”</h5>
      <p class="padding-left">
          6.1. It is requested to insert for each instrument 3 high-definition photos with the same features as specified above in the section of bowed/ plucked string instruments  in order to recognize it unequivocally and to appreciate the construction qualities. The maximum limit is 15 for each year of construction.
        </p>

      <h5 class="article">Art. 7 – How to insert data into the category of “Other instrument makers” ( wind instruments and keyboard)</h5>
      <p class="padding-left">
        7.1. It is requested to insert for each instrument 3 high-definition photos  in order to recognize it unequivocally and to appreciate the construction qualities. The maximum limit is 20 instruments for each year of construction.
      </p>

      <h5 class="article">Art. 8 – How to insert data into the category “Musicians, Conservatories, Foundations, Collectors”</h5>
      <p class="padding-left">
        8.1. It is requested to insert for each instrument 3 high-definition photos  in order to recognize it unequivocally and to appreciate the construction qualities, an authenticity certificate and documentation proving times and methods of acquisition. The maximum limit is 20 instruments for each year of construction.
      </p>

      <h5 class="article">Art. 9 – Protection of intellectual and industrial property rights (Copyright and related rights)</h5>
      <ul class="padding-left">
        <li>9.1. Exhibitors are required to release MIR S.r.l. from any liability related to copyrights and any other intellectual and industrial property rights concerning the design, graphic, images, texts. source and contents of the information provided. Therefore, Exhibitors shall be themselves the holders of the mentioned above rights and/or shall be free to dispose of their rights.</li>
        <li>9.2. By signing this contract, Exhibitors are required to licence  M.I.R. S.R.L the economical use of copyrights and any intellectual or industrial property rights concerning the design, graphich, images, texts, sources and contents of the information provided, in so far as it relates solely to the possibility of keeping them in the database over and beyond the duration of this contract. Therefore, Exhibitors shall declare to be aware that third parties will be allowed to refer to information provided by themselves also beyond the duration of the contract, upon payment of a fee exclusively to M.I.R. S.R.L., and Exhibitors shall renounce any economic request and claim in this regard.</li>
        <li>9.3. M.I.R. S.r.l. ensures that Visitors authorized to access information on the portal mirweb.it, are allowed only to see, take a copy and download the database contents on the website only for personal use and only in order to obtain specific information. Therefore, the User/Visitor is strictly prohibited to use the contents taken from the site mirweb.it for commercial, business, promotional, professional and/or educational purposes, even if free of charge and/or non-profit-making. Any total or partial reproduction and/or utilization, copying or distribution of mirweb.it site contents, either free of charge or for commercial, professional or business purposes, is forbidden.</li>
      </ul>

      <h5 class="article">Art. 10- Processing of personal data (Privacy)</h5>
      <ul class="padding-left">
        <li>10.1. Consent
        <br/>Using the services provided on the site mirweb.it implies the approval of this Privacy Policy and the consent for the processing of the data for the purposes described below.</li>
        <li>10.2. - Processing of personal data
        <br/>This Privacy Policy is provided to ensure satisfactory compliance with its law obligations concerning personal data protection, that is the General Data Protection Regulation (EU) 2016/679 (hereinafter referred to as GDPR) and with the measures of the Personal Data Protection Supervisor Authority. Furthermore, the controller M.I.R. S.r.l believes that the privacy of its users is a fundamental element to be safeguarded in the context of its business and would, therefore, wish to provide any information to the interested party in order to ensure appropriate security of the personal data and to monitor the actual use of personal data.</li>
        <li>
          <ul class="padding-left">
            <li>
              10.2.1. Controller of data processing
              <br/>The Data controller is Musical Instruments Register S.r.l. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Trento e Trieste n. 148, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449 in the person of its legal representative pro tempore domiciled at the registered office of the company.
            </li>
            <li>10.2.2. Place of data processing
              <br/>Data processing connected with the web services of the site mirweb.it takes place at the registered office of Musical Instruments Register S.r.l., in (26100) Cremona (Italy), Viale Trento e Trieste n. 148.
              Personal data provided by the Exhibitor using the services on the site  mirweb.it are used only to provide the requested service and will be communicated and/or shared to third parties just in case it is necessary for that purpose.
              Personal data are processed by automatic systems. M.I.R. S.r.l.shall take appropriate safety measures to prevent loss of data, illegal or improper use and unauthorized access.
            </li>
            <li>
              10.2.3. Purposes and methods of data processing
        <br/>Personal data provided by the Exhibitors are used towards fulfilling their requests and requirements. Data is used towards dealing with the registration, consultation, purchase and use of the services provided by M.I.R. S.r.l.
        While browsing our website, it is possible to have access to online services, entering personal data provided via electronic forms. Personal data may be used only for the purpose of fulfilling the service requested.
        The computer systems and software procedures used to operate this website acquire, during their normal operation, some personal data whose transmission is implicit in the use of Internet communication protocols. This category of data includes:
        <ul class="padding-left">
          <li>- the IP addresses;</li>
          <li>- the URI (Uniform Resource Identifier) addresses of the requested resources;</li>
          <li>- the operating system used by the User/Visitor;</li>
          <li>- and other parameters relating to the user’s IT environment.</li>
        </ul>
        These data are used only to obtain anonymous statistical information on the use of the site and to check its correct functioning. The data could be used to ascertain responsibility in case of hypothetical computer crimes against the site.
            </li>
            <li>
              10.2.4. Data provided voluntarily by the User/Visitor
              <br/>While browsing our website, the Exhibitor may provide personal data to have access to the requested services, for example sending an email or a contact/service request. The sender’s email address or other personal data will be subsequently acquired by M.I.R. S.r.l. and processed in order to reply to requests or to provide the requested service. Personal data provided by the Exhibitor will be transferred to third parties only in case it is necessary to comply with the User’s requests.
            </li>
            <li>
              10.2.5. Cookies
              <br/>While browsing our website, technical cookies can be installed on the Exhibitor’s device and the purpose to their use is to optimize the navigation and operation of the site and the inserting of information into the database.
            </li>
            <li>
              10.2.6.  Rights of the interested parties
        <br/>Pursuant to the European legislation 679/2016 (GDPR) and to the Art. 7 of Legislative Decree 30 June 2003, within the limits and in accordance with the procedures laid down by the legislation, the User has the right:
        <ul class="padding-left">
          <li>- to object, in whole or in part, for legitimate reasons, to the processing of personal data concerning the User provided for the purposes of commercial information or for sending advertising materials or direct selling or for carrying out market research or commercial communication;</li>
          <li>- to request access to your personal data;</li>
          <li>- to know the origin of the personal data;</li>
          <li>- to have such data communicated in an intelligible form;</li>
          <li>- to have information about the logic applied, the purposes and methods of data processing;</li>
          <li>- to request correction, rectification, update, integration, erasure or transformation of your data in anonymous form or to obtain blocking of data processed in violation of the law, including those whose retention is unnecessary for the purposes for which the data were collected or subsequently processed;</li>
          <li>- to obtain in a structured, commonly used and automatically readable form at the sole cost of the eventual record personal data concerning you provided to a data controller, in case of consent-based processing;</li>
          <li>- right to lodge a complaint with the Supervisory Authority (Privacy Guarantor) for any alleged violation of the Regulation;</li>
          <li>- more generally, to enforce the rights recognised by legal regulations in force.</li>
        </ul>
          In case of processing personal data on the basis of legitimate interests, the rights of the data subjects should be ensured (except the right to data portability which regulations do not foresee), in particular the right to object to the processing that can be exercised by sending a request to the Data controller. Requests shall be addressed to the Data controller, as above indicated.
            </li>
          </ul>
        </li>
      </ul>

      <h5 class="article">Art. 11–  Contract duration and termination</h5>
      <p class="padding-left">
        The contract shall enter into force when M.I.R. S.R.L. allows the Exhibitor the access to the services provided on the site mirweb.it, following the procedures described hereto.
      </p>

      <h5 class="article">Art. 12 – Limitation of liability</h5>
      <ul class="padding-left">
        <li>12.1. M.I.R. S.r.l. shall not be liable for any delay or failure in performance of the contract terms whether caused in whole or in part by unforeseeable events or force majeure.</li>
          <li>12.2. M.I.R. S.r.l. shall not be responsible towards the Exhibitor, except where fraud or gross negligence, for any delay or failure in connection with or related to the use of the Internet caused by events beyond its control or its providers’ control.</li>
            <li>12.3 M.I.R. S.r.l. shall not be responsible for any damage, loss or costs incurred by the Exhibitor as a result of the non-performance of the contract for reasons not attributable to M.I.R. S.r.l., as then the Exhibitor shall be entitled to receive a full refund of the payment made and of any extra charges.</li>
      </ul>

      <h5 class="article">Art. 13 - Right of withdrawal</h5>
      <ul class="padding-left">
        <li>13.1. The Exhibitor has the right to cancel the contract within a period of 14 (fourteen) days starting from the day the Exhibitor has been allowed to receive access to the online services provided on the site mirweb.it, following the procedures described hereto.</li>
          <li>13.2.  Notification of withdrawal shall be delivered to M.I.R. S.r.l. within the period of time above specified in order for the withdrawal period to start. To avail of the right of withdrawal, it is required to provide an explicit declaration.</li>
            <li>13.3. Upon receipt of the withdrawal communication sent by the Exhibitor, the Parties will be released from their mutual obligations.</li>
      </ul>

      <h5 class="article">Art. 14 – Notifications and claims</h5>
      <ul class="padding-left">
        <li>14.1. Written notifications addressed to M.I.R. S.r.l. and any claims shall only be considered valid if they are sent to the following address: M.I.R. S.r.l., Viale Trento e Trieste n. 148, 26100 Cremona (Italy) or submitted by email to the address info@mirweb.it</li>
          <li>14.2. The Exhibitor is required to indicate on the registration form the domicile or residence, the phone number and an email address to receive any notification from  M.I.R. S.r.l.</li>
      </ul>

      <h5 class="article">Art. 15 – Transferability</h5>
      <p class="padding-left">
        This Contract may not be transferred by the Exhibitor without prior written consent of M.I.R. S.r.l. Any transfer or assignment made without prior written consent shall be null, void and of no effect.
      </p>

      <h5 class="article">Art. 16 – Applicable law and original version.</h5>
      <p class="padding-left">
        The contract is governed by the Italian law and the text in Italian shall constitute the sole authentic text., even if it has been translated also in other languages to facilitate the consultation for the Exhibitors.
      </p>

      <h5 class="article">Art. 17 – Competent Court</h5>
      <p class="padding-left">
        Both Parties agree and acknowledge that all disputes arising out of or in connection with this Contract, shall be finally settled under the rules of the Cremona Court (Italy).
      </p>

      <h3 class="section mt-8">C) ANCILLARY SERVICES</h3>
      <h4 class="sub">FURTHER SERVICES FOR EXHIBITORS ON THE PORTAL MIRWEBSITE.EU</h4>
      <p class="padding-left">
        M.I.R. S.r.l. put at Collector and, more generally, Exhibitors’ disposal the following further ancillary services:
      </p>
      <ul class="padding-left">
        <li>- support and generic advice for the evaluation, identification and cataloguing of the information, included graphic and photographic elements, which will be published on the site mirweb.it;</li>
          <li>- support for data and information entering directly provided by M.I.R. S.R.L.. Each registered instrument will be assigned a unique ID (not replicable).</li>
      </ul>
    </div>
      </v-tabs-window-item>
      <v-tabs-window-item :value=2>
        <div class="font-regular">
          <h3 class="section">A) VISITORE</h3>
          <h4 class="sub">CONTRATTO DI ACCESSO AI SERVIZI ONLINE DEL PORTALE MIRWEB.IT</h4>
          <h5 class="article">Art. 1 – Premesse</h5>
          <ul class="padding-left">
            <li>1.1. La registrazione sul sito www.mirweb.it, mediante la procedura ivi indicata ed, in
              particolare, con la scelta dell’opzione finale “Accetto” e/o comunque, in ogni caso, l’accesso e
              l’utilizzo dei servizi forniti dal portale www.mirweb.it, implica la completa approvazione
              delle Condizioni Generali qui di seguito analiticamente elencate, che, pertanto, si ritengo
              dall’Utente/Visitatore lette, comprese ed accettate e così determinandosi la
              conclusione/perfezionamento del Contratto di accesso ai servizi erogati. Nell’ipotesi in cui i
              dati personali obbligatori forniti dall'Utente/Visitatore risultassero, anche da un
              controllo successivo, errati, non completi, fittizi o non esistenti, M.I.R. S.r.l. si riserva
              la facoltà di non attivare, di sospendere o di terminare il Servizio in qualsiasi momento
              senza alcun preavviso.</li>
            <li>1.2. M.I.R. S.r.l. e l’Utente che si registra al servizio, accettando tutte le presenti
              Condizioni Generali, riconoscono e convengono che l’UserID prescelto e la connessa
              Password costituiscono i soli mezzi idonei a identificare l’Utente/Visitatore al momento
              dell'accesso ai Servizi e per tutta la durata del Contratto.</li>
            <li>1.3. L’Utente/Visitatore si assume l’obbligo di conservare la password con diligenza,
              mantenendola segreta per tutta la durata dell'abbonamento e sarà, comunque, esclusivamente
              responsabile di qualsiasi danno causato dalla conoscenza, ovvero dall'utilizzo, della password
              e/o della UserID da parte di soggetti terzi.</li>
          </ul>

          <h5 class="article">Art. 2 – Oggetto</h5>
          <ul class="padding-left">
            <li>2.1. I termini e le condizioni qui di seguito descritte regolano la fornitura di servizi
              erogati dalla Musical Instruments Register S.R.L.(per brevità anche indicata con il solo
              acronimo M.I.R. S.R.L.), società di diritto italiano, con sede legale in (26100)
              Cremona (Italia), Viale Trento e Trieste n.148 , P. IVA, Codice Fiscale e Numero di Iscrizione al
              Registro delle Imprese: 01709200198, REA: CR – 195449.</li>
          </ul>

          <h5 class="article">Art. 3 – Descrizione, natura e contenuti dei servizi erogati</h5>
          <ul class="padding-left">
            <li>3.1. M.I.R. S.r.l. pone a disposizione dei propri Utenti/Visitatori online una banca dati attinente
              alla liuteria e, più in generale, al mercato degli strumenti musicali. Tale servizio è reso possibile
              mediante l’elaborazione di informazioni “grezze” - fornite da liutai, da costruttori di strumenti
              musicali e da collezionisti (privati e pubblici) - che vengono solo organizzate, catalogate e
              incorporate in uno specifico data base suddiviso nelle rispettive sezioni di consultazione.</li>
            <li>3.2. M.I.R. S.r.l. non fornisce nessuna garanzia sulla veridicità, esattezza e completezza del
              contenuto tecnico, estetico e descrittivo delle informazioni presenti nel proprio data base.
              Limitandosi a fornire un’obbligazioni di mezzi che si sostanzia nella messa a disposizione delle
              informazioni raccolte. M.I.R. S.r.l. si impegna esclusivamente ad operare un verifica
              sull’identità dei soggetti che forniscono le informazioni oggetto di consultazione.</li>
            <li>3.3. M.I.R. S.r.l. non solo si riserva il diritto di rifiutare la pubblicazione di determinate
              informazioni ma anche, a suo insindacabile giudizio, di eliminare quelle già presenti nel proprio
              sito, senza preavviso, senza dover addurre alcuna spiegazione e senza alcun riconoscimento di
              eventuali pretese economiche o di altra natura provenienti dagli Utenti e/o comunque promosse
              da qualsivoglia soggetto terzo.</li>
          </ul>

          <h5 class="article">Art. 4 – Tutela del Diritto Intellettuale e Industriale (Copyright e Diritto d’Autore)</h5>
          <ul class="padding-left">
            <li>4.1. La titolarità dei diritti d’autore e di ogni altro diritto della proprietà intellettuale o industriale,
              ad esclusione dei software gestiti con licenza, applicabile sul design, sulla grafica, sulle
              immagini, sugli scritti e sui contenuti, su tutti i programmi per elaboratore e sulla relativa
              documentazione, sui codici sorgente nonché sulla banca dati del sito www.mirweb.it spettano a M.I.R. S.r.l.</li>
            <li>4.2. I servizi erogati da M.I.R. S.r.l. prevedono contenuti di proprietà della stessa e/o ad essa
              concessi in licenza da soggetti terzi espressamente identificati e sono tutti protetti da copyright,
              dalla legge sui marchi commerciali, sui brevetti, sul diritto d’autore e da altre specifiche leggi.
              M.I.R. S.r.l. possiede tutti i diritti e/o ne è esclusiva licenziataria sui contenuti e sui servizi del
              sito www.mirweb.it. È assolutamente proibito modificare, riprodurre, alterare, pubblicare,
              diffondere, distribuire, concedere in licenza, vendere e/o comunque direttamente o
              indirettamente sfruttare in qualsiasi modo i contenuti del sito www.mirweb.it.</li>
            <li>4.3. I servizi erogati da M.I.R. S.r.l. autorizzano l’Utente/Visitatore solo a prendere visione,
              estrarne copia e scaricare i contenuti del data base presenti sul sito esclusivamente per un
              utilizzo personale e al solo fine di ottenere specifiche informazioni. È pertanto fatto
              assolutamente divieto 5/Visitatore di utilizzare i contenuti estratti dal sito www.mirweb.it
              per scopi commerciali, imprenditoriali, pubblicitari, professionali e/o divulgativi anche se
              effettuati a titolo gratuito e/o privo di lucro.</li>
            <li>4.4. È altresì vietata qualsiasi riproduzione e/o uso, copia o ridistribuzione per qualsivoglia
              utilizzo, sia a titolo gratuito che per finalità commerciali, professionali o imprenditoriali di tutto
              o in parte il contenuto del sito www.mirweb.it effettuati in difformità alle prescrizioni tutte
              contenute nelle presenti Condizioni Generali e, comunque, senza la preventiva autorizzazione
              scritta di M.I.R. S.r.l.</li>
            <li>4.5 I Marchi, i disegni, le riproduzioni fotografiche, i loghi e qualsiasi altro segno distintivo
              contenuto ed utilizzato nel sito www.mirweb.it sono di esclusiva titolarità di M.I.R. S.r.l.
              e non possono essere in alcun modo utilizzati senza la preventiva autorizzazione scritta di
              quest’ultima. Sono altresì vietati qualsiasi tipologia di collegamenti ipertestuali c.d. “link” al
              suddetto sito effettuati mediante riproposizione dei propri loghi e/o segni distintivi senza il
              preventivo consenso scritto di M.I.R. S.r.l.</li>
          </ul>

          <h5 class="article">Art. 5 – Trattamento dei dati personali (Privacy)</h5>
          <ul class="padding-left">
            <li>5.1. Consenso
              <br/>L’utilizzo e la consultazione del sito www.mirweb.it implica da parte degli
              Utenti/Visitatori l’approvazione esplicita della presente informativa privacy ed il consenso al
              trattamento dei loro dati personali secondo le modalità e le finalità di seguito descritte.
            </li>
            <li>5.2. Informativa sul trattamento dei dati personali
              <br/>Questa informativa viene fornita non solo per adempiere agli obblighi previsti dalla normativa
              in materia di protezione dei dati personali, ovvero: Regolamento UE 2016/679 (anche per
              brevità indicato nel prosieguo come GDPR), D.lgs. 196/2003, cosi come aggiornato dal D.lgs.
              101/2018 (Codice per la protezione dei dati personali) e i provvedimenti dell’Autorità Garante
              per la protezione dei dati personali – ma anche perché M.I.R. S.r.l., titolare del trattamento,
              crede che la tutela dei dati personali sia un valore fondamentale della propria attività e desidera
              pertanto fornire ogni informazione all’interessato al fine di consentire una piena tutela della
              propria riservatezza ed un effettivo controllo sull’utilizzo che vien fatto dei suoi dati personali.
            </li>
            <li>5.2.1. Titolare del trattamento
              <br/>Il Titolare del trattamento è Musical Instruments Register S.r.l. (per brevità
              anche indicata con il solo acronimo M.I.R. S.r.l.), società di diritto italiano,
              con sede legale in (26100) Cremona (Italia), Viale Trento e Trieste n. 148, P. IVA, Codice
              Fiscale e Numero di Iscrizione al Registro delle Imprese: 01709200198, REA:
              CR – 195449 M.I.R. S.r.l. nella persona del legale rappresentante pro tempore
              domiciliato per la carica presso la sede legale della società.
            </li>
            <li>5.2.2. Luogo del trattamento dati
              <br/>I trattamenti dati connessi ai servizi web del sito www.mirweb.it, hanno
              luogo e titolo presso la Sede Legale di Musical Instruments Register S.r.l., in
              (26100) Cremona (Italia), Viale Trento e Trieste n. 148. Nessuna informazione/dato derivante
              dall'utilizzo/consultazione del sito servizio web www.mirweb.it verrà
              comunicato e/o diffuso. I dati personali forniti dagli Utenti/Visitatori che
              inoltrano richieste di invio di materiale informativo sono utilizzati al solo fine  di eseguire il servizio o la prestazione richiesta e sono comunicati a terzi nel
              solo caso in cui ciò sia a tal fine necessario. I dati personali sono trattati con
              strumenti automatizzati, M.I.R. S.r.l. adotta tutte le adeguate misure di
              sicurezza per prevenire la perdita dei dati, usi illeciti o e accessi non
              autorizzati.
            </li>
            <li>5.2.3. Finalità e tipologia del Trattamento
              <br/>I dati personali comunicati dagli Utenti/Visitatori sono trattati per soddisfare le
              richieste dei medesimi attraverso la registrazione, l’iscrizione, la consultazione
              e l’acquisto e l’utilizzo dei servizi erogati da M.I.R. S.r.l.
              Durante l'utilizzo/consultazione del nostro sito web, è possibile usufruire di
              servizi tramite l'inserimento di dati personali mediante moduli
              elettronici, tratteremo questi dati solo per la finalità propria e strettamente
              pertinente al servizio richiesto ed utilizzato. Di seguito le tipologie dei dati
              trattati durante l'utilizzo del nostro sito web.
              I sistemi informatici e le procedure software adottate per il funzionamento di
              questo sito web, acquisiscono durante la normale navigazione/consultazione,
              alcuni dati personali che vengono poi trasmessi implicitamente nell'uso dei
              protocolli di comunicazione Internet. In questa categoria di dati rientrano:
              <ul class="padding-left">
                <li>- l'indirizzo IP;</li>
                <li>- gli indirizzi in notazione URI (Uniform Resource Identifier);</li>
                <li>- il sistema operativo utilizzato dall'utente/visitatore;</li>
                <li>- altri parametri dell'ambiente informatico dell’utente/visitatore.</li>
              </ul>
              Questi dati vengono utilizzati a fini statistici sull'uso del nostro sito web da
              parte degli Utenti/Visitatori mantenendone l'anonimato, ma gli stessi dati
              potrebbero essere utilizzati per l’accertamento di responsabilità in caso di
              ipotetici reati informatici ai danni del nostro sito web.
            </li>
            <li>5.2.4. Dati forniti volontariamente dagli Utenti/Visitatori
              <br/>Gli Utenti/Visitatori, collegandosi al nostro sito web, possono inviare i propri
              dati personali per accedere a determinati servizi. Possono, per esempio, effettuare
              richieste in posta elettronica, richieste di contatto o richiesta di servizi; questo
              comporta l’acquisizione da parte di M.I.R. S.r.l. dell’indirizzo del mittente
              e/o di altri eventuali dati personali che verranno trattati esclusivamente per
              rispondere alla richiesta effettuata o per la fornitura del servizio richiesto. I dati
              personali forniti dagli Utenti/Visitatori verranno comunicati a terzi solo nel
              caso in cui questo sia necessario per ottemperare alle richieste degli stessi
              Utenti/Visitatori.
            </li>
            <li>5.2.5. Cookies
              <br/>Durante la navigazione/consultazione del nostro sito web possono essere
              installati alcuni cookies sul computer/device dell’Utente/Visitatore, tali cookies
              sono esclusivamente di tipo tecnico, necessari per rendere migliore
              l’esperienza di navigazione/consultazione.
            </li>
            <li>5.2.6. Diritti degli interessati
              <br/>Ai sensi del Regolamento europeo 679/2016 (GDPR) e dell’art. 7 del D. Lgs. 30
              giugno 2003, n.196, l’Utente può, secondo le modalità e nei limiti previsti dalla vigente
              normativa, esercitare i seguenti diritti:
              <ul class="padding-left">
                <li>- opporsi in tutto o in parte, per motivi legittimi al trattamento dei dati personali che lo
                  riguardano ai fini di invio di materiale pubblicitario o di vendita diretta o per il
                  compimento di ricerche di mercato o di comunicazione commerciale;</li>
                <li>- richiedere la conferma dell’esistenza di dati personali che lo riguardano (diritto di accesso);</li>
                <li>- conoscerne l’origine;</li>
                <li>- riceverne comunicazione intelligibile;</li>
                <li>- avere informazioni circa la logica, le modalità e le finalità del trattamento;</li>
                <li>- richiederne l’aggiornamento, la rettifica, l’integrazione, la cancellazione, la
                  trasformazione in forma anonima, il blocco dei dati trattati in violazione di legge, ivi
                  compresi quelli non più necessari al perseguimento degli scopi per i quali sono stati raccolti;</li>
                <li>- nei casi di trattamento basato su consenso, ricevere al solo costo dell’eventuale
                  supporto, i suoi dati forniti al titolare, in forma strutturata e leggibile da un elaboratore
                  di dati e in un formato comunemente usato da un dispositivo elettronico;</li>
                <li>- il diritto di presentare un reclamo all’Autorità di controllo (Garante Privacy);</li>
                <li> - nonché, più in generale, esercitare tutti i diritti che gli sono riconosciuti dalle vigenti
                  disposizioni di legge.</li>
              </ul>
              Nel caso in cui i dati siano trattati in base ai legittimi interessi sono comunque garantiti
              i diritti degli interessati al trattamento (tranne il diritto alla portabilità che non è previsto
              dalle norme), in particolare il diritto di opposizione al trattamento che può essere
              esercitato inviando una richiesta al titolare del trattamento.
              Le richieste vanno rivolte al Titolare del trattamento cosi come sopra identificato.
            </li>
          </ul>

          <h5 class="article">Art. 6 – Durata e validità del contratto</h5>
          <p class="padding-left">
            Il presente contratto entra in vigore dal momento della registrazione presso il sito
            www.mirwebsiteue.ue, secondo le modalità ivi descritte.
          </p>

          <h5 class="article">Art. 7 – Limitazione di responsabilità</h5>
          <ul class="padding-left">
            <li>7.1. M.I.R. S.r.l. non potrà ritenersi responsabile per eventuali disservizi, ritardi,
              ovvero impossibilità di esecuzione del Contratto, in tutto o in parte derivanti dal caso
              fortuito o da forza maggiore.</li>
            <li>7.2. M.I.R. S.r.l. non potrà ritenersi responsabile verso l’Utente/Visitatore, salvo il caso
              di dolo o colpa grave, per disservizi o malfunzionamenti conseguenti o connessi
              all’utilizzo della rete internet al di fuori del controllo proprio o dei propri fornitori.</li>
            <li>7.3. M.I.R. S.r.l. non sarà inoltre responsabile per gli eventuali danni, perdite e costi
              subiti dall’Utente/Visitatore a seguito della mancata esecuzione del contratto per cause
              non imputabili a M.I.R. S.r.l., avendo, in tal caso, l’Utente/Visitatore diritto
              esclusivamente alla restituzione integrale del prezzo corrisposto e degli eventuali oneri
              accessori sostenuti.</li>
          </ul>

          <h5 class="article">Art. 8 – Diritto di recesso</h5>
          <ul class="padding-left">
            <li>8.1. L’Utente/Visitatore ha il diritto di recedere dal Contratto, solo se rientra tra i
              soggetti espressamente indicati dal Codice del Consumo (D.Lgs 206/2005), senza
              alcuna penalità e senza specificarne il motivo, entro il termine di 14 (quattordici)
              giorni, decorrenti dal giorno della conclusione dello stesso corrispondente alla data di
              perfezionamento della registrazione del contratto secondo le modalità indicate nel
              punto 1.1. Il diritto di recesso è escluso nel caso in cui il contratto sia stato eseguito
              completamente da entrambe le parti, o anche solo da M.I.R. S.r.l., su espressa richiesta
              dell’Utente/ Visitatore, anteriormente allo scadere del sopra indicato termine di
              esercizio del suddetto diritto di recesso. Si intende eseguito il contratto nel momento di
              inizio della consultazione e dell’utilizzo dei servizi erogati da M.I.R. S.r.l.</li>
            <li>8.2. Il periodo di 14 giorni ha inizio dalla data di conclusione del contratto ai sensi
              dell’art. 52 del D.Lgs 206/2005 (Codice del Consumo). Affinché il limite temporale
              per il recesso possa essere considerato rispettato è necessario che la notifica di recesso
              sia recapitata a M.I.R. S.r.l. entro la scadenza del sopra indicato termine di recesso.
              L’esercizio del diritto di recesso dovrà avvenire mediante dichiarazione esplicita.</li>
            <li>8.3. A seguito della ricezione della comunicazione di recesso da parte
              dell’Utente/Visitatore, le parti del Contratto saranno sciolte dai reciprochi obblighi.</li>
          </ul>

          <h5 class="article">Art. 9 – Comunicazioni e Reclami</h5>
          <ul class="padding-left">
            <li>9.1. Le comunicazioni scritte dirette a M.I.R. S.r.l. e gli eventuali reclami saranno
              ritenute valide unicamente ove inviate al seguente indirizzo: (26100) Cremona (Italia),
              Viale Trento e Trieste n. 148., oppure tramite e-mail al seguente indirizzo: info@mirweb.it</li>
            <li>9.2. L’Utente/Visitatore è tenuto ad indicare nel modulo di registrazione la propria
              residenza o domicilio, il numero telefonico o l’indirizzo di posta elettronica al quale
              richiede che vengano inviate le comunicazioni di M.I.R. S.r.l. indirizzate al medesimo,
              ai fini della efficacia delle stesse.</li>
          </ul>

          <h5 class="article">Art. 10 – Cedibilità</h5>
          <p class="padding-left">
            Il Contratto non è cedibile da parte dell’Utente/ Visitatore se non con l’espresso,
            preventivo, consenso scritto di M.I.R. S.r.l. La cessione avvenuta senza l’osservanza
            di quanto prescritto nel presente punto resterà ad ogni effetto inefficace fra le parti.
          </p>

          <h5 class="article">Art. 11 – Legge Applicabile e versione originale</h5>
          <p class="padding-left">
            Il contratto è regolato dalla legge italiana e il testo in italiano è l’unico che farà fede,
            anche se per comodità di consultazione dei Visitatori/Utenti il medesimo è stato
            tradotto in altre lingue.
          </p>

          <h5 class="article">Art. 12 – Foro Competente</h5>
          <p class="padding-left">
            Per tutte le controversie relative al presente contratto le Parti stabiliscono e riconoscono la
            competenza del Foro di Cremona.
          </p>

          <h3 class="section mt-8">B) COSTRUTTORE - COLLEZIONISTA</h3>
          <h4 class="sub">CONTRATTO DI SERVIZI PER I SOGGETTI ESPOSITORI SUL PORTALE MIRWEB.IT</h4>
          <h5 class="article">Art. 1 - Oggetto</h5>
          <p class="padding-left">
            1.1. Il presente contratto regola i rapporti tra M.I.R. S.r.l. e i soggetti espositori (art. 2.2) per
            l’immissione e la gestione dei dati nella banca dati pubblicata sul portale www.mirweb.it
            (art. 2.1).
          </p>

          <h5 class="article">Art. 2 - Definizioni</h5>
          <ul class="padding-left">
            <li>2.1. M.I.R. è la banca dati presente sul sito internet www.mirweb.it attinente alla liuteria e,
              più in generale, al mercato degli strumenti musicali. È gestita da Musical Instruments Register
              S.r.l. ovvero, per brevità, M.I.R. S.r.l., società di diritto italiano, con sede legale in (26100)
              Cremona (Italia), Viale Trento e Trieste n. 148, P. IVA, Codice Fiscale e Numero di Iscrizione al Registro
              delle Imprese: 01709200198, REA: CR – 195449.</li>
            <li>2.2. Espositore è il soggetto che, attraverso la sottoscrizione di un abbonamento, è autorizzato a
              immettere dati nella banca dati di MIR per la pubblicazione dei medesimi sul portale
              www.mirweb.it. Sono abilitati a divenire espositori i soggetti rientranti nelle seguenti
              categorie:</li>
            <li>
              <ul class="padding-left">
                <li>2.2.1 Liutai ad arco/pizzico
                  <p class="padding-left">Professionisti di comprovata esperienza in possesso di:</p>
                  <ul class="padding-left">
                    <li>- Documentazione richiesta nel paese di appartenenza dove è situato il
                      laboratorio/atelier (ad es. partita IVA, numero di iscrizione alla Camera di Commercio
                      in Italia, indicativo fiscale o equivalente per i paesi europei e/o extraeuropei);</li>
                    <li>- Iscrizione ad associazioni o albo professionisti per paesi dove quanto sopra non è
                      richiesto.</li>
                  </ul>
                </li>

                <li>2.2.2 Liutai chitarre/bassi elettrici
                  <p class="padding-left">Professionisti di comprovata e documentata esperienza, in linea con quanto previsto
                    al punto precedente (liutai arco/pizzico).</p>
                </li>

                <li>2.2.3. Costruttori altri strumenti (fiati, tastiere ecc.)
                  <p class="padding-left">Professionisti di comprovata esperienza in possesso di:</p>
                  <ul class="padding-left">
                    <li>- Documentazione richiesta nel paese di appartenenza dove hanno laboratorio/atelier
                      (ad es. partita IVA, numero di iscrizione alla Camera di Commercio in Italia,
                      indicativo fiscale o equivalente per i paesi europei e/o extraeuropei);</li>
                    <li>- Iscrizione ad associazioni o albo professionisti per paesi dove quanto sopra non è
                      richiesto.</li>
                  </ul>
                </li>

                <li>2.2.4. Musicisti, Conservatori, Fondazioni, Collezionisti
                  <p class="padding-left">Soggetti proprietari di strumenti musicali certificati compresi nelle categorie precedenti.</p>
                  <p class="padding-left">Il proprietario (sia esso pubblico o privato) è tenuto a essere in possesso del certificato di autenticità oppure di una lettera o documentazione per ciascuno strumento della collezione che attesti con certezza la provenienza e l’autenticità dello strumento in questione.
                    In assenza di tale documentazione:</p>
                    <ul class="padding-left">
                      <li>- gli esperti di MIR si occuperanno di fornire una valutazione/catalogazione degli strumenti;</li>
                      <li>- MIR si riserva il diritto di accettare la registrazione.</li>
                    </ul>
                    <p class="padding-left">
                      Se richiesto, la proprietà degli strumenti può rimanere anonima e MIR si impegna a garantire la massima riservatezza.
                    </p>
                </li>
              </ul>
            </li>
          </ul>

          <h5 class="article">Art. – 3. Descrizione, natura e contenuti dei servizi erogati agli Espositori</h5>
          <ul class="padding-left">
            <li>
              3.1. M.I.R. S.r.l. pone a disposizione degli Espositori uno spazio all’interno di una banca dati,
              accessibile ai Visitatori, in cui inserire dati personali, professionali, fotografie di strumenti ed
              ogni altro elemento che l’Espositore stesso ritenga utile e idoneo a identificare gli strumenti
              esposti, la loro provenienza, le loro qualità tecniche ed estetiche.
            </li>
            <li>
              3.2. MIR S.r.l. si limita all’elaborazione delle informazioni “grezze” fornite dagli Espositori,
              che vengono solo organizzate, catalogate e incorporate in uno specifico data base suddiviso
              nelle rispettive sezioni di consultazione.
            </li>
            <li>
              3.3. M.I.R. non fornisce ai Visitatori nessuna garanzia sulla veridicità, esattezza e completezza
              del contenuto tecnico, estetico e descrittivo delle informazioni presenti nel proprio data base.
              Limitandosi a fornire un’obbligazione di mezzi che si sostanzia nella messa a disposizione delle
              informazioni raccolte. Conseguentemente M.I.R. si impegna esclusivamente ad operare un
              verifica sull’identità dei soggetti che forniscono le informazioni oggetto di consultazione.
              Pertanto la correttezza, la genuinità e la veridicità delle informazioni fornite dagli Espositori
              sono di esclusiva loro responsabilità e, solo ad essi, devono essere ricondotte e imputate.</li>
            <li>
              3.4. M.I.R. non solo si riserva il diritto di rifiutare la pubblicazione di determinate informazioni
              ma anche, nell’ipotesi in cui le stesse risultino evidentemente false, artefatte, incomplete e/o non
              corrette, di eliminare quelle già presenti nel proprio sito, senza preavviso, senza senza alcun
              riconoscimento di eventuali pretese economiche o di altra natura provenienti dagli Espositori
              e/o comunque promosse da qualsivoglia soggetto terzo.
            </li>
          </ul>

          <h5 class="article">Art. – 4 Modalità di registrazione degli Espositori</h5>
          <ul class="padding-left">
            <li>4.1 La registrazione degli Espositori sul sito www.mirweb.it avviene mediante la procedura
              di seguito indicata.
              L’accesso e l’utilizzo dei servizi forniti dal portale www.mirweb.it implica la completa
              approvazione delle Condizioni Generali del presente contratto che, pertanto, si ritengono
              dall’Espositore lette, comprese ed accettate. Nell’ipotesi in cui i dati personali obbligatori forniti
              dall'Espositore risultassero, anche da un controllo successivo, errati, non completi, fittizi o non
              esistenti, M.I.R. S.r.l. si riserva la facoltà di non attivare, di sospendere o di terminare il Servizio
              in qualsiasi momento senza alcun preavviso, fatta salva la possibilità di agire in qualsivoglia
              sede giurisdizionale per la tutela dei propri diritti ed interessi.</li>
            <li>4.2. M.I.R. S.r.l. e l’Espositore che si registra al servizio, accettando tutte le presenti Condizioni
              Generali, riconoscono e convengono che l’UserID fornito e la connessa Password costituiscono
              i soli mezzi idonei a identificare l’Espositore nel preciso momento in cui accede al servizio.</li>
            <li>4.3. L’Espositore si assume l’obbligo di conservare la password con diligenza, mantenendola
              segreta per tutta la durata dell'abbonamento e sarà, comunque, esclusivamente responsabile di
              qualsiasi danno causato dalla conoscenza, ovvero dall'utilizzo, della password e/o della UserID
              da parte di soggetti terzi.</li>
            <li>4.4. La registrazione sul Portale di un “Nuovo Utente” può essere effettuata sia in qualità di
              persona fisica che in qualità di persona giuridica.</li>
 <li class="font-italic">4.5. L’Espositore interessato a effettuare la registrazione è invitato a cliccare sul pulsante “SIGN UP”, a scegliere nella finestra di dialogo la categoria corretta e a compilare il modulo di registrazione. Successivamente, all’Espositore è richiesto di confermare:
              <ul class="padding-left">
                <li>- l’accettazione delle norme sulla privacy;</li>
                <li>- di aver letto integralmente i “Termini e condizioni”, i “Requisiti di registrazione” e la sezione “Come registrarsi”.</li>
              </ul>
            </li>
            <li>
             Nel form di registrazione
              <br/>Le persone fisiche devono inserire:
              <ul class="padding-left">
                <li>- una foto di un documento (carta identità-passaporto);</li>
                <li>- una foto da inserire nel profilo;</li>
                <li>- un breve curriculum da inserire nel profilo.</li>
              </ul>
            </li>

            <li>Le persone giuridiche devono inserire:
              <ul class="padding-left">
                <li>- il logo della società e/o dell’impresa;</li>
                <li>- visura camerale dell’impresa e/o documento equipollente;</li>
                <li>- a short CV for the profile.</li>
              </ul>
            </li>

            <li>4.6. In seguito all’invio dei moduli e delle informazioni richieste, M.I.R. S.r.l., entro un giorno
              lavorativo e tramite mail, invierà al richiedente Espositore l’autorizzazione a procedere al
              versamento della quota relativa al servizio dal medesimo scelto ed indicato nel modulo di
              adesione.</li>
            <li>4.7. Dal momento dell’effettivo accredito del versamento della quota, l’Espositore sarà abilitato
              ad accedere al portale per l’inserimento dei propri dati e, al medesimo, sarà inviata copia della
              fattura elettronica relativa al pagamento effettuato. Più precisamente MIR fornirà all’Espositore
              le credenziali di accesso allo spazio web del portale allo stesso dedicato ed egli dovrà procedere
              personalmente all’inserimento dei propri dati, salvo che non intenda avvalersi del servizio di
              assistenza di M.I.R. S.r.l.</li>
          </ul>

          <h5 class="article">Art. 5 – Modalità di inserimento dati relative alla sola categoria “Liutai ad arco/pizzico”</h5>
          <ul class="padding-left">
            <li>5.1. Per ogni singolo strumento dovranno essere inserite numero 3 immagini (fronte/retro/testa)
              di qualità professionale, tale da acconsentirne un’inequivocabile riconoscimento ed un idoneo
              apprezzamento delle qualità costruttive. Nell’ipotesi d’inserimento d’immagini aventi basse
              risoluzioni e/o realizzate in modo non professionale, M.I.R. S.r.l. non potrà garantire una
              corretta stampa del relativo certificato e neppure una corretta visone sul portale.</li>
            <li>5.2. Per quanto attiene l’inserimento operato da Liutai Costruttori, l’iter costruttivo di ogni
              strumento pubblicato dovrà rispettare i principi deontologici e qualitativi di una liuteria
              artigianale. In particolare, ogni singolo liutaio, potrà inserire, per anno di costruzione, il
              seguente numero di strumenti: - violini e viole n. 12 – violoncelli n. 10 – contrabassi n. 8 –
              chitarre n. 15. Tale limite, nel caso di costruzione nel medesimo anno di strumenti appartenenti
              a due o più delle categorie sopra indicate, non potrà superare il totale di n. 10.</li>
          </ul>

          <h5 class="article">Art. 6 –  Modalità di inserimento dati relative alla sola categoria “Liutai chitarre/bassi
            elettrici”</h5>
          <p class="padding-left">
            6.1. Per ogni singolo strumento dovranno essere inserite numero 3 immagini
            (fronte/retro/paletta) di qualità professionale, tale da acconsentirne un’inequivocabile
            riconoscimento ed un idoneo apprezzamento delle qualità costruttive. Il limite massimo di
            inserimento è pari a n. 15 strumenti per anno di costruzione.
          </p>

          <h5 class="article">Art. 7 – Modalità di inserimento dati relative alla sola categoria “Costruttori altri
            strumenti (fiati, tastiere ecc.)”</h5>
          <p class="padding-left">
            7.1. Per ogni singolo strumento dovranno essere inserite numero 3 immagini di qualità
            professionale, tale da acconsentirne un’inequivocabile riconoscimento ed un idoneo apprezzamento delle qualità costruttive. Il limite massimo d’inserimento è pari a n. 20 strumenti
            per anno di costruzione.
          </p>

          <h5 class="article">Art. 8 – Modalità di inserimento dati relative alla sola categoria “Musicisti, Conservatori,
            Fondazioni, Collezionisti”</h5>
          <p class="padding-left">
            8.1. Per ogni singolo strumento dovranno essere inseriti: numero 3 immagini di qualità
            professionale, tale da acconsentirne un’inequivocabile riconoscimento ed un idoneo
            apprezzamento delle qualità costruttive; un certificato di autenticità; la documentazione
            comprovante i tempi e le modalità di acquisizione.
          </p>

          <h5 class="article">Art. 9 – Tutela e Licenza dei Diritti Intellettuali e Industriali (Copyright e Diritto d’Autore)</h5>
          <ul class="padding-left">
            <li>9.1. Gli Espositori, si obbligano a manlevare MIR S.r.l. in merito a qualsivoglia responsabilità
              derivante dalla titolarità dei diritti d’autore e di ogni altro diritto della proprietà intellettuale o
              industriale applicabile sul design, sulla grafica, sulle immagini, sugli scritti, sulle fonti e sui
              contenuti delle informazioni da loro fornite. Pertanto gli Espositori dovranno essere
              direttamente titolari dei diritti sopra descritti e/o averne la legittima e legale disponibilità.</li>
            <li>9.2. Gli Espositori, con la sottoscrizione del presente contratto, si obbligano a concedere in
              licenza a M.I.R. S.R.L. che, con la sua sottoscrizione, accetta, lo sfruttamento economico dei
              diritti d’autore e di ogni altro diritto della proprietà intellettuale o industriale applicabile sul
              design, sulla grafica, sulle immagini, sugli scritti, sulle fonti e sui contenuti delle informazioni
              da loro fornite, limitatamente alla sola possibilità di mantenerle nel proprio data base anche
              successivamente al termine di durata del presente contratto. Pertanto gli Espositori dichiarano
              espressamente di essere edotti che la consultazione delle informazioni tutte da loro fornite sarà
              accessibile da soggetti terzi previo pagamento di un corrispettivo di esclusiva pertinenza di
              M.I.R. S.r.l., ciò anche successivamente al termine di durata del presente contratto,
              rinunciando a qualsivoglia richiesta e pretesa economica a riguardo.</li>
            <li>9.3. M.I.R. S.r.l. assicura che i Visitatori, abilitati ad accedere alle informazioni pubblicate sul
              portale www.mirweb.it, potranno solo prendere visione, estrarne copia e scaricare i
              contenuti del data base esclusivamente per un utilizzo personale e al solo fine di ottenere
              specifiche informazioni. Pertanto è fatto assolutamente divieto per i Visitatori utilizzare i
              contenuti estratti dal sito www.mirweb.it per scopi commerciali, imprenditoriali,
              pubblicitari, professionali e/o divulgativi anche se effettuati a titolo gratuito e/o privo di lucro. È
              altresì vietato ai Visitatori qualsiasi riproduzione e/o uso, copia o ridistribuzione per
              qualsivoglia utilizzo, sia a titolo gratuito che per finalità commerciali, professionali o
              imprenditoriali di tutto o in parte il contenuto del sito www.mirweb.it.</li>
          </ul>

          <h5 class="article">Art. 10- Trattamento dei dati personali (Privacy)</h5>
          <ul class="padding-left">
            <li>10.1. Consenso
              <br/>La fruizione dei servizi erogati dal sito www.mirweb.it implica da parte degli Espositori
              l’approvazione esplicita della presente informativa privacy ed il consenso al trattamento dei loro
              dati personali secondo le modalità e le finalità di seguito descritte.</li>
            <li>10.2. - Informativa sul trattamento dei dati personali
              <br/>Questa informativa viene fornita non solo per adempiere agli obblighi previsti dalla normativa
              in materia di protezione dei dati personali, ovvero: Regolamento UE 2016/679 (anche per
              brevità indicato nel prosieguo come GDPR), D.lgs. 196/2003, cosi come aggiornato dal D.lgs.
              101/2018 (Codice per la protezione dei dati personali) e i provvedimenti dell’Autorità Garante
              per la protezione dei dati personali – ma anche perché M.I.R. S.r.l., titolare del trattamento,
              crede che la tutela dei dati personali sia un valore fondamentale della propria attività e desidera
              pertanto fornire ogni informazione all’interessato al fine di consentire una piena tutela della
              propria riservatezza ed un effettivo controllo sull’utilizzo che vien fatto dei suoi dati personali.</li>
            <li>
              <ul class="padding-left">
                <li>
                  10.2.1. Titolare del trattamento
                  <br/>Il Titolare del trattamento è Musical Instruments Register S.r.l. (per brevità
                  anche indicata con il solo acronimo M.I.R. S.r.l.), società di diritto italiano,
                  con sede legale in (26100) Cremona (Italia), Viale Trento e Trieste n. 148, P. IVA, Codice
                  Fiscale e Numero di Iscrizione al Registro delle Imprese: 01709200198, REA:
                  CR – 195449 M.I.R. S.r.l. nella persona del legale rappresentante pro tempore
                  domiciliato per la carica presso la sede legale della società.
                </li>
                <li>10.2.2. Luogo del trattamento dati
                  <br/>I trattamenti dati connessi ai servizi web del sito www.mirweb.it, hanno
                  luogo e titolo presso la Sede Legale di Musical Instruments Register S.r.l., in
                  (26100) Cremona (Italia), Viale Trento e Trieste n. 148.
                  I dati personali forniti dagli Espositori che usufruiscono dei servizi erogati dal
                  sito www.mirweb.it sono utilizzati al solo fine di eseguire il servizio o la
                  prestazione richiesta e sono comunicati a terzi nel solo caso in cui ciò sia a tal
                  fine necessario.
                  I dati personali sono trattati con strumenti automatizzati, M.I.R. S.r.l. adotta
                  tutte le adeguate misure di sicurezza per prevenire la perdita dei dati, usi illeciti
                  o e accessi non autorizzati.</li>
                <li>
                  10.2.3. Finalità e tipologia del Trattamento
                  <br/>I dati personali comunicati dagli Espositori sono trattati per soddisfare le
                  richieste dei medesimi attraverso la registrazione, l’iscrizione, l’acquisto e
                  l’utilizzo dei servizi erogati da M.I.R. S.r.l.
                  Durante l'utilizzo/consultazione del nostro sito web, è possibile usufruire di
                  servizi tramite l'inserimento di dati personali mediante moduli
                  elettronici, tratteremo questi dati solo per la finalità propria e strettamente
                  pertinente al servizio richiesto ed utilizzato. Di seguito le tipologie dei dati
                  trattati durante l'utilizzo del nostro sito web.
                  I sistemi informatici e le procedure software adottate per il funzionamento di
                  questo sito web, acquisiscono durante la normale navigazione/consultazione,
                  alcuni dati personali che vengono poi trasmessi implicitamente nell'uso dei
                  protocolli di comunicazione Internet. In questa categoria di dati rientrano:<ul class="padding-left">
                    <li>- l'indirizzo IP;</li>
                    <li>- gli indirizzi in notazione URI (Uniform Resource Identifier);</li>
                    <li>- il sistema operativo utilizzato dall'utente/visitatore;</li>
                    <li>- altri parametri dell'ambiente informatico dell’utente/visitatore.</li>
                  </ul>
                  Questi dati vengono utilizzati a fini statistici sull'uso del nostro sito web da
                  parte degli Espositori mantenendone l'anonimato, ma gli stessi dati
                  potrebbero essere utilizzati per l’accertamento di responsabilità in caso di
                  ipotetici reati informatici ai danni del nostro sito web.
                </li>
                <li>
                  10.2.4. Dati forniti volontariamente dagli Espositori
                  <br/>Gli Espositori, collegandosi al nostro sito web, possono inviare i propri dati
                  personali per accedere a determinati servizi. Possono, per esempio, effettuare
                  richieste in posta elettronica, richieste di contatto o richiesta di servizi; questo
                  comporta l’acquisizione da parte di M.I.R. S.r.l. dell’indirizzo del mittente
                  e/o di altri eventuali dati personali che verranno trattati esclusivamente per
                  rispondere alla richiesta effettuata o per la fornitura del servizio richiesto. I dati
                  personali forniti dagli Espositori verranno comunicati a terzi solo nel caso
                  in cui questo sia necessario per ottemperare alle richieste degli stessi
                  Espositori.
                </li>
                <li>
                  10.2.5. Cookies
                  <br/>Durante la navigazione/consultazione del nostro sito web possono essere
                  installati alcuni cookies sul computer/device dell’Espositore, tali cookies
                  sono esclusivamente di tipo tecnico, necessari per rendere migliore
                  l’esperienza di navigazione/consultazione e/op di inserimento nel data base
                  delle informazioni oggetto del servizio erogato.
                </li>
                <li>
                  10.2.6. Diritti degli interessati
                  <br/>Ai sensi del Regolamento europeo 679/2016 (GDPR) e dell’art. 7 del D. Lgs. 30
                  giugno 2003, n.196, l’Utente può, secondo le modalità e nei limiti previsti dalla vigente
                  normativa, esercitare i seguenti diritti:
                  <ul class="padding-left">
                    <li>- opporsi in tutto o in parte, per motivi legittimi al trattamento dei dati personali che lo
                      riguardano ai fini di invio di materiale pubblicitario o di vendita diretta o per il
                      compimento di ricerche di mercato o di comunicazione commerciale;</li>
                    <li>- richiedere la conferma dell’esistenza di dati personali che lo riguardano (diritto di accesso);</li>
                    <li>- conoscerne l’origine;</li>
                    <li>- riceverne comunicazione intelligibile;</li>
                    <li>- avere informazioni circa la logica, le modalità e le finalità del trattamento;</li>
                    <li>- richiederne l’aggiornamento, la rettifica, l’integrazione, la cancellazione, la
                      trasformazione in forma anonima, il blocco dei dati trattati in violazione di legge, ivi
                      compresi quelli non più necessari al perseguimento degli scopi per i quali sono stati raccolti;</li>
                    <li>- nei casi di trattamento basato su consenso, ricevere al solo costo dell’eventuale
                      supporto, i suoi dati forniti al titolare, in forma strutturata e leggibile da un elaboratore
                      di dati e in un formato comunemente usato da un dispositivo elettronico;</li>
                    <li>- il diritto di presentare un reclamo all’Autorità di controllo (Garante Privacy);</li>
                    <li> - nonché, più in generale, esercitare tutti i diritti che gli sono riconosciuti dalle vigenti
                      disposizioni di legge.</li></ul>
                  Nel caso in cui i dati siano trattati in base ai legittimi interessi sono comunque garantiti
                  i diritti degli interessati al trattamento (tranne il diritto alla portabilità che non è previsto
                  dalle norme), in particolare il diritto di opposizione al trattamento che può essere
                  esercitato inviando una richiesta al titolare del trattamento.
                  Le richieste vanno rivolte al Titolare del trattamento cosi come sopra indicato.
                </li>
              </ul>
            </li>
          </ul>

          <h5 class="article">Art. 11–  Durata e validità del contratto</h5>
          <p class="padding-left">
            Il presente contratto entra in vigore dal momento dell’autorizzazione da parte di M.I.R.
            S.R.L. al versamento del corrispettivo previsto per consentire agli Espositori di accedere ai
            servizi erogati dalsito www.mirwebsiteue.eu, secondo le modalità ivi descritte.
          </p>

          <h5 class="article">Art. 12 – Limitazione di responsabilità</h5>
          <ul class="padding-left">
            <li>12.1. M.I.R. S.r.l. non potrà ritenersi responsabile per eventuali disservizi, ritardi,
              ovvero impossibilità di esecuzione del Contratto, in tutto o in parte derivanti dal caso
              fortuito o da forza maggiore.</li>
            <li>12.2. M.I.R. S.r.l. non potrà ritenersi responsabile verso l’Espositore, salvo il caso di
              dolo o colpa grave, per disservizi o malfunzionamenti conseguenti o connessi
              all’utilizzo della rete internet al di fuori del controllo proprio o dei propri fornitori.</li>
            <li>12.3 M.I.R. S.r.l. non sarà inoltre responsabile per gli eventuali danni, perdite e costi
              subiti dall’Espositore a seguito della mancata esecuzione del contratto per cause non
              imputabili a M.I.R. S.r.l., avendo, in tal caso, l’Espositore diritto esclusivamente alla
              restituzione integrale del prezzo corrisposto e degli eventuali oneri accessori sostenuti.</li>
          </ul>

          <h5 class="article">Art. 13 - Diritto di recesso</h5>
          <ul class="padding-left">
            <li>13.1. L’Espositore ha il diritto di recedere dal Contratto, esclusivamente se rientra tra i soggetti
              espressamente indicati dal Codice del Consumo (D.Lgs 206/2005) e pertanto solo se soggetto
              privato persona fisica che agisce per scopi estranei all’attività imprenditoriale,
              commerciale, artigianale o professionale eventualmente svolta, senza alcuna penalità e
              senza specificarne il motivo, entro il termine di 14 (quattordici) giorni, decorrenti dal giorno
              della conclusione dello stesso corrispondente al momento dell’autorizzazione da parte di M.I.R. S.r.l. al versamento del corrispettivo previsto per consentire all’Espositore di accedere ai
              servizi erogati dal sito www.mirwebsiteue.eu, secondo le modalità ivi descritte. Il diritto di
              recesso è escluso nel caso in cui il contratto sia stato eseguito completamente da entrambe le
              parti, o anche solo da M.I.R. S.r.l., su espressa richiesta dell’Espositore, anteriormente allo
              scadere del sopra indicato termine di esercizio del suddetto diritto di recesso. Si intende eseguito
              il contratto nel momento dell’abilitazione dell’Espositore all’inserimento delle informazioni.</li>
            <li>13.2. Il periodo di 14 giorni ha inizio dalla data di conclusione del contratto ai sensi
              dell’art. 52 del D.Lgs 206/2005 (Codice del Consumo). Affinché il limite temporale
              per il recesso possa essere considerato rispettato è necessario che la notifica di recesso
              sia recapitata a M.I.R. S.r.l. entro la scadenza del sopra indicato termine di recesso.
              L’esercizio del diritto di recesso dovrà avvenire mediante dichiarazione esplicita.</li>
            <li>13.3. A seguito della ricezione della comunicazione di recesso da parte dell’Espositore,
              le parti del Contratto saranno sciolte dai reciprochi obblighi.</li>
          </ul>

          <h5 class="article">Art. 14 – Comunicazioni e Reclami</h5>
          <ul class="padding-left">
            <li>14.1. Le comunicazioni scritte dirette a M.I.R. S.r.l. e gli eventuali reclami saranno
              ritenute valide unicamente ove inviate al seguente indirizzo: (26100) Cremona (Italia),
              Viale Trento e Trieste n. 148., oppure tramite e-mail al seguente indirizzo: info@mirweb.it</li>
            <li>14.2. L’Espositore è tenuto ad indicare nel modulo di registrazione la propria residenza
              o domicilio, il numero telefonico o l’indirizzo di posta elettronica al quale richiede che
              vengano inviate le comunicazioni di M.I.R. S.r.l. indirizzate al medesimo, ai fini della
              efficacia delle stesse.</li>
          </ul>

          <h5 class="article">Art. 15 – Cedibilità</h5>
          <p class="padding-left">
            Il Contratto non è cedibile da parte dell’Espositore se non con l’espresso,
            preventivo, consenso scritto di M.I.R. S.r.l. La cessione avvenuta senza l’osservanza
            di quanto prescritto nel presente punto resterà ad ogni effetto inefficace fra le parti.
          </p>

          <h5 class="article">Art. 16 – Legge Applicabile e versione originale</h5>
          <p class="padding-left">
            Il contratto è regolato dalla legge italiana e il testo in italiano è l’unico che farà fede,
            anche se per comodità di consultazione degli Espositori il medesimo è stato tradotto in
            altre lingue.
          </p>

          <h5 class="article">Art. 17 – Foro Competente</h5>
          <p class="padding-left">
            Per tutte le controversie relative al presente contratto le Parti stabiliscono e riconoscono la
            competenza del Foro di Cremona (Italia).
          </p>

          <h3 class="section mt-8">C) SERVIZI ACCESSORI</h3>
          <h4 class="sub">ULTERIORI SERVIZI PER I SOGGETTI ESPOSITORI SUL PORTALE MIRWEB.IT</h4>
          <p class="padding-left">
            M.I.R. S.r.l. pone a disposizione dei Collezionisti e, più in generale, degli Espositori, alcuni
            ulteriori servizi accessori che si sostanziano nelle seguenti attività:
          </p>
          <ul class="padding-left">
            <li>- assistenza e consulenza generica nella valutazione, individuazione e catalogazione
              delle informazioni, ivi comprese le componenti grafiche e fotografiche, oggetto di
              pubblicazione sul sito mirweb.it;</li>
            <li>- assistenza nell’inserimento dei dati e delle informazioni fornite dall’Espositore che sarà
              dunque operato direttamente da M.I.R. S.r.l. che, ad ogni singolo strumento inserito,
              assegnerà inoltre uno specifico ID identificativo (non replicabile).</li>
          </ul>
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
  padding-left: 1rem
}
  @media all and (min-width:840px) {
    .double-accordion {
      gap: 1rem;
    }
  }
</style>