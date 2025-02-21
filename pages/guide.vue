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
      <v-tab :value="2">Français</v-tab>
    </v-tabs>

    <v-tabs-window v-model="tab" class="w-full my-12 px-2">
      <v-tabs-window-item :value=1>
        <div class="font-regular">
        <h3 class="section">A) VISITOR</h3>
        <h4 class="sub">ACCESS TO ONLINE SERVICES OF THE PORTAL MIRWEBSITE.EU CONTRACT</h4>
        <h5 class="article">Art. 1 – Recitals</h5>
        <ul class="padding-left">
          <li>1.1. The registration on the website mirwebsite.eu with the procedure referred to therein and in particularly with the final “I agree” and/or in any event, the access and use of the services provided by the portal mirwebsite.eu requires the prior approval of the General Conditions set out below. Therefore, the user/visitor is to be deemed to have read, understood and accepted the conditions and the access to online services contract will be completed. In case the compulsory personal data provided from the User/Visitor were wrong, incomplete, fictitious or non-existent, even after a subsequent control, MIR S.r.l. will preserve the right not to activate, to suspend or to terminate the Service in any moment without giving any prior notice.</li>
          <li>1.2. M.I.R. S.r.l. and the new registered User accept all the General Conditions, they both acknowledge and agree that the selected User identification and the related Password are the only appropriate means to identify the User/Visitor entering the Services and for the entire duration of the Contract.</li>
          <li>1.3. The User/Visitor is responsible for maintaining the confidentiality of the password for the entire duration of the Contract and is solely responsible for any damage caused by any such unauthorised access and use of the password and/or the User Identification.</li>
        </ul>

      <h5 class="article">Art. 2 – Subject-matter</h5>
      <ul class="padding-left">
        <li>2.1. The terms and the conditions here below described concern the services provided by the Musical Instruments Register S.R.L. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449.</li>
      </ul>

      <h5 class="article">Art. 3 – Description, nature and contents of the provided services</h5>
      <ul class="padding-left">
        <li>3.1. M.I.R. S.r.l. puts at its online Users/Visitors’ disposal a database concerning the art of making instruments and, more generally, the musical instruments. Information provided by luthiers, makers of musical instruments and private and public collectors has been organized, catalogued and incorporated into a specific database, divided into the different consultation sections.</li>
        <li>3.2. M.I.R. S.r.l. provides no assurance about the completeness, accuracy and reliability of the technical, esthetical and descriptive contents of the database information. M.I.R. S.r.l. has only an obligation of means by making available the information collected and undertakes only to verify the identity of the subjects providing the information.</li>
        <li>3.3. M.I.R. S.r.l. reserves the right to refuse to allow certain information to be available and at its sole discretion to delete information on the site without giving any prior notice and any explanation. It will not consider any economic claims coming from the Users and/or any other third party.</li>
      </ul>

      <h5 class="article">Art. 4 – Protection of intellectual and industrial property rights (Copyright and related rights).</h5>
      <ul class="padding-left">
        <li>4.1. The ownership of the copyright and of any other intellectual and industrial property rights, excluding licensed software, concerning the design, the graphic, the images, the content, all the programmes to process the information and the source codes and the database on the site mirwebsite.eu are owned by M.I.R. S.r.l..</li>
        <li>4.2. The services provided by M.I.R. S.r.l. include contents owned by M.I.R. S.r.l. and/or licensed by third parties expressly identified and they are all protected by copyright, the law on trade marks, on patents and other specific laws. M.I.R. S.r.l is the owner of all the rights and/or the only licensee for the contents and the services on the site mirwebsite.eu.
        It is categorically prohibited to modify, copy, publish, distribute, licence, sell and/or directly or indirectly exploit in any way the contents of the site mirwebsite.eu.</li>
        <li>4.3. Through the services provided by M.I.R. S.r.l., the User/Visitor is allowed only to see, take a copy and download the database contents on the website only for personal use and only in order to obtain specific information. Therefore, the User/Visitor is strictly prohibited to use the contents taken from the site mirwebsite.eu for commercial, business, promotional, professional and/or educational purposes, even if free of charge and/or non-profit-making.</li>
        <li>4.4. Any total or partial reproduction and/or utilization, copying or distribution of mirwebsite.eu site contents for any use in discrepancy with the information contained in the present General Conditions, either free of charge or for commercial, professional or business purposes, is forbidden without the express authorisation of M.I.R. S.r.l.</li>
        <li>4.5 Trade names, drawings, photos, brands or any distinctive symbols used on the website are owned exclusively by M.I.R. S.r.l. and shall not be used without the prior written consent of M.I.R. S.r.l..
        Any hyperlinks to this site carried out using its own brand and/or distinctive symbols are also prohibited without the prior written consent of M.I.R. S.r.l..</li>
      </ul>

      <h5 class="article">Art. 5 – Processing of personal data (Privacy)</h5>
      <ul class="padding-left">
        <li>5.1. Consent
        <br/>Using and consulting the site mirwebsite.eu, the User/Visitor expressively approves this Privacy Policy and is giving the consent for the processing of the data for the purposes described below.
        </li>
        <li>5.2. Processing of personal data
          <br/>This Privacy Policy is provided to ensure satisfactory compliance with its law obligations concerning personal data protection, that is the General Data Protection Regulation (EU) 2016/679 (hereinafter referred to as GDPR) and with the measures of the Personal Data Protection Supervisor Authority. Furthermore, the controller M.I.R. S.r.l believes that the privacy of its users is a fundamental element to be safeguarded in the context of its business and would, therefore, wish to provide any information to the interested party in order to ensure appropriate security of the personal data and to monitor the actual use of personal data.
        </li>
        <li>5.2.1. Controller of data processing
          <br/>The Data controller is Musical Instruments Register S.r.l. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449  in the person of its legal representative pro tempore domiciled at the registered office of the company.
        </li>
        <li>5.2.2. Place of data processing
          <br/>Data processing connected with the web services of the site mirwebsite.eu takes place at the registered office of Musical Instruments Register S.r.l., in (26100) Cremona (Italia), Viale Po n. 52.
          No data/information collected through consultation of the Site mirwebsite.eu will be communicated and/or shared to third parties. Personal data provided by Users/Visitors who request dispatch of informative material are used only for the purpose indicated at point 5.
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
        The contract shall enter into force when M.I.R. S.R.L. allows the access to the services provided on the site mirwebsite.eu, following the procedures described hereto.
      </p>

      <h5 class="article">Art. 7– Limitation of liability</h5>
      <ul class="padding-left">
        <li>7.1. M.I.R. S.r.l. shall not be liable for any delay or failure in performance of the contract terms whether caused in whole or in part by unforeseeable events or force majeure.</li>
        <li>7.2. M.I.R. S.r.l. shall not be responsible towards the User/Visitor, except where fraud or gross negligence,  for any delay or failure in connection with or related to the use of the Internet caused by events beyond its control or its providers’ control.</li>
        <li>7.3. M.I.R. S.r.l. shall not be responsible for any damage, loss or costs incurred by the User/Visitor as a result of the non-performance of the contract for reasons not attributable to M.I.R. S.r.l., as then the User/Visitor shall be entitled to receive a full refund of the payment made and of any extra charges.</li>
      </ul>

      <h5 class="article">Art. 8 – Right of withdrawal</h5>
      <ul class="padding-left">
        <li>8.1. The User/Visitor has the right to cancel the contract within a period of 14 (fourteen) days starting from the day the User has been allowed to receive access to the online services provided on the site mirwebsite.eu, following the procedures described hereto.</li>
        <li>8.2.  Notification of withdrawal shall be delivered to M.I.R. S.r.l. within the period of time above specified in order for the withdrawal period to start. To avail of the right of withdrawal it is required to provide an explicit declaration.</li>
        <li>8.3. Upon receipt of the withdrawal communication sent by the User, the Parties will be released from their mutual obligations.</li>
      </ul>

      <h5 class="article">Art. 9 – Notifications and claims</h5>
      <ul class="padding-left">
        <li>9.1. Written notifications addressed to M.I.R. S.r.l. and any claims shall only be considered valid if they are sent to the following address: M.I.R. S.r.l., Viale Po n. 52, 26100 Cremona (Italy) or submitted by email to the address info@mirwebsite.eu</li>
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

      <h3 class="section mt-8">B) INSTRUMENT MAKER - CERTIFICATION BODY - COLLECTOR</h3>
      <h4 class="sub">SERVICE CONTRACT FOR EXHIBITORS ON THE PORTAL MIRWEBSITE.EU</h4>
      <h5 class="article">Art. 1 - Subject-matter</h5>
      <p class="padding-left">
        1.1. This Contract applies to trade relations between M.I.R. S.r.l. and the Exhibitors (art. 2.2) for data entering and processing on the database published on the website mirwebsite.eu (art. 2.1).
      </p>

      <h5 class="article">Art. 2 - Terms</h5>
      <ul class="padding-left">
        <li>2.1. M.I.R. is the database on the website mirwebsite.eu  related to manufacture of instruments and, more generally, the market of musical instruments. It is managed by Musical Instruments Register S.r.l., shortly known as the acronym M.I.R. S.R.L., company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449.</li>
        <li>2.2. The Exhibitor is authorized to insert instruments into the MIR database in order to publish them on the portal mirwebsite.eu by requiring the registration. Subjects belonging to the following categories are entitled to become exhibitors:</li>
        <li>
          <ul class="padding-left">
            <li>2.2.1 Bowed and plucked string instrument luthier
            <p class="padding-left">Experienced professionals with proven experience who have:</p>
              <ul class="padding-left">
                <li>- Documentation required by the country in which they have their workshop/studio (for example, VAT number and Chamber of Commerce in Italy, VAT number or the equivalent for other European/extra European countries);</li>
                <li>- Membership to professional associations or registers in countries where documentation stated above is not required.</li>
              </ul>
            </li>

            <li>2.2.2 Guitar/ bass guitar luthiers
              <p class="padding-left">Experienced professionals with proven experience, as set out in the previous point (bowed string/string instrument luthiers).</p>
            </li>

            <li>2.2.3. Other instrument makers (wind instruments, keyboard instruments, etc.)
            <p class="padding-left">Experienced professionals with proven experience who have:</p>
              <ul class="padding-left">
                <li>- Documentation required by the country in which they have their workshop/studio (for example VAT number and Chamber of Commerce in Italy, VAT number or the equivalent for other European/extra European countries);</li>
                <li>- Membership to professional associations or registers in countries where documentation stated above is not required.</li>
              </ul>
            </li>

            <li>2.2.4. Certifying bodies
              <p class="padding-left">Internationally renowned experienced professionals with adequate professional training and technical knowledge.</p>
            </li>
            <li>2.2.5. Conservatories, Foundations, Collectors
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
        <li>4.1. The registration of Exhibitors on the mirwebsite.eu site takes place through the procedure indicated below.</li>
        The access and use of the services provided by the portal mirwebsite.eu requires the prior approval of the General Conditions set out below. Therefore, the User/Visitor is to be deemed to have read, understood and accepted the conditions.  In case the compulsory personal data provided from the Exhibitor were wrong, incomplete, fictitious or non-existent, even after a subsequent control, MIR S.r.l. will preserve the right not to activate, to suspend or to terminate the Service in any moment without giving any prior notice, without prejudice to the possibility of seeking a judicial review to protect their own rights and interests.
        <li>4.2.  M.I.R. S.r.l. and the new registered Exhibitor accept all the General Conditions, they both acknowledge and agree that the selected Exhibitor identification and the related Password are the only appropriate means to identify the Exhibitor accessing the online services.</li>
        <li>4.3. The Exhibitor is responsible for maintaining the confidentiality of the password for the entire duration of the Contract and is solely responsible for any damage caused by any such unauthorised access and use of the password and/or the User Identification.</li>
        <li>4.4. The registration of a “New User” on the portal can be carried out both as a natural and legal person.</li>
        <li>4.5. The Exhibitor concerned to carry out the registration is requested to click on the button “REGISTER”, to choose in the dialog box the right category and to fill in the registration form. Subsequently, the Exhibitor is required to confirm:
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
            <li>- Company and/or firm’s logo;</li>
            <li>- Chamber of commerce company registration and/or an equivalent document.</li>
            <li>- a short CV for the profile.</li>
          </ul>
        </li>

        <li>4.6. After having received the filled in forms and the required information, M.I.R. S.r.l. will send to the Exhibitor an email with the authorization to access the portal within one working day in order to have the possibility to register the instruments on the portal.</li>
        <li>4.7. The Exhibitor will be allowed a reasonable period to register the instruments built during the previous years. Once the time is expired, the annual limitation will come into play according to the category and instruments have to be registered as detailed below.</li>
      </ul>

      <h5 class="article">Art. 5 – How to insert data into the category of “Bowed/ plucked string instrument luthiers”.</h5>
      <ul class="padding-left">
          <li>5.1. It is requested to insert for each instrument 3 high-definition photos (front/back/head-headstock) in order to recognize it unequivocally and to appreciate the construction qualities. In case of low-resolution photos MIR guarantees neither the correct printing of the certificate nor an appropriate view on the portal.</li>
          <li>5.2. Concerning the instruments inserted by the maker luthier, it is requested that the instruments comply with the deontological principles of handcrafted manufacturing. For the registration of new instruments, the luthier is obliged to respect the following annual limit: 12 violins and violas - 10 cellos - 8 double basses - 15 guitars - 80 bows. In case of construction in the same year of instruments belonging to two or more categories, this limit shall not exceed the amount of 10 instruments.</li>
        </ul>

      <h5 class="article">Art. 6 –  How to insert data into the category of “Guitar/ bass guitar luthiers”.</h5>
      <p class="padding-left">
          6.1. It is requested to insert for each instrument 3 high-definition photos with the same features as specified above in the section of bowed/ plucked string instruments  in order to recognize it unequivocally and to appreciate the construction qualities. The maximum limit is 15 for each year of construction.
        </p>

      <h5 class="article">Art. 7 – How to insert data into the category of “Other instrument makers” ( wind instruments and keyboard).</h5>
      <p class="padding-left">
        7.1. It is requested to insert for each instrument 3 high-definition photos  in order to recognize it unequivocally and to appreciate the construction qualities. The maximum limit is 20 instruments for each year of construction.
      </p>

      <h5 class="article">Art. 8 –  How to insert data into the category “Certifying bodies”.</h5>
      <p class="padding-left">
        8.1. Certifying bodies with proven experience, as mentioned below, shall have the possibility to insert “Authenticity certificate” drawn up by themselves.
      </p>

      <h5 class="article">Art. 9 – How to insert data into the category “Musicians, Conservatories, Foundations, Collectors”.</h5>
      <p class="padding-left">
        9.1. It is requested to insert for each instrument 3 high-definition photos  in order to recognize it unequivocally and to appreciate the construction qualities, an authenticity certificate and documentation proving times and methods of acquisition. The maximum limit is 20 instruments for each year of construction.
      </p>

      <h5 class="article">Art. 10 – Protection of intellectual and industrial property rights (Copyright and related rights).</h5>
      <ul class="padding-left">
        <li>10.1. Exhibitors are required to release MIR S.r.l. from any liability related to copyrights and any other intellectual and industrial property rights concerning the design, graphic, images, texts. source and contents of the information provided. Therefore, Exhibitors shall be themselves the holders of the mentioned above rights and/or shall be free to dispose of their rights.</li>
        <li>10.2. By signing this contract, Exhibitors are required to licence  M.I.R. S.R.L the economical use of copyrights and any intellectual or industrial property rights concerning the design, graphich, images, texts, sources and contents of the information provided, in so far as it relates solely to the possibility of keeping them in the database over and beyond the duration of this contract. Therefore, Exhibitors shall declare to be aware that third parties will be allowed to refer to information provided by themselves also beyond the duration of the contract, upon payment of a fee exclusively to M.I.R. S.R.L., and Exhibitors shall renounce any economic request and claim in this regard.</li>
        <li>10.3. M.I.R. S.r.l. ensures that Visitors authorized to access information on the portal mirwebsite.eu, are allowed only to see, take a copy and download the database contents on the website only for personal use and only in order to obtain specific information. Therefore, the User/Visitor is strictly prohibited to use the contents taken from the site mirwebsite.eu for commercial, business, promotional, professional and/or educational purposes, even if free of charge and/or non-profit-making. Any total or partial reproduction and/or utilization, copying or distribution of mirwebsite.eu site contents, either free of charge or for commercial, professional or business purposes, is forbidden.</li>
      </ul>

      <h5 class="article">Art. 11- Processing of personal data (Privacy)</h5>
      <ul class="padding-left">
        <li>11.1. Consent
        <br/>Using the services provided on the site mirwebsite.eu implies the approval of this Privacy Policy and the consent for the processing of the data for the purposes described below.</li>
        <li>11.2. - Processing of personal data
        <br/>This Privacy Policy is provided to ensure satisfactory compliance with its law obligations concerning personal data protection, that is the General Data Protection Regulation (EU) 2016/679 (hereinafter referred to as GDPR) and with the measures of the Personal Data Protection Supervisor Authority. Furthermore, the controller M.I.R. S.r.l believes that the privacy of its users is a fundamental element to be safeguarded in the context of its business and would, therefore, wish to provide any information to the interested party in order to ensure appropriate security of the personal data and to monitor the actual use of personal data.</li>
        <li>
          <ul class="padding-left">
            <li>
              11.2.1. Controller of data processing
              <br/>The Data controller is Musical Instruments Register S.r.l. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449 in the person of its legal representative pro tempore domiciled at the registered office of the company.
            </li>
            <li>11.2.2. Place of data processing
              <br/>Data processing connected with the web services of the site mirwebsite.eu takes place at the registered office of Musical Instruments Register S.r.l., in (26100) Cremona (Italy), Viale Po n. 52.
              Personal data provided by the Exhibitor using the services on the site  mirwebsite.eu are used only to provide the requested service and will be communicated and/or shared to third parties just in case it is necessary for that purpose.
              Personal data are processed by automatic systems. M.I.R. S.r.l.shall take appropriate safety measures to prevent loss of data, illegal or improper use and unauthorized access.
            </li>
            <li>
              11.2.3. Purposes and methods of data processing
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
              11.2.4. Data provided voluntarily by the User/Visitor
              <br/>While browsing our website, the Exhibitor may provide personal data to have access to the requested services, for example sending an email or a contact/service request. The sender’s email address or other personal data will be subsequently acquired by M.I.R. S.r.l. and processed in order to reply to requests or to provide the requested service. Personal data provided by the Exhibitor will be transferred to third parties only in case it is necessary to comply with the User’s requests.
            </li>
            <li>
              11.2.5. Cookies
              <br/>While browsing our website, technical cookies can be installed on the Exhibitor’s device and the purpose to their use is to optimize the navigation and operation of the site and the inserting of information into the database.
            </li>
            <li>
              11.2.6.  Rights of the interested parties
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

      <h5 class="article">Art. 12–  Contract duration and termination</h5>
      <p class="padding-left">
        The contract shall enter into force when M.I.R. S.R.L. allows the Exhibitor the access to the services provided on the site mirwebsite.eu, following the procedures described hereto.
      </p>

      <h5 class="article">Art. 13 – Limitation of liability.</h5>
      <ul class="padding-left">
        <li>13.1. M.I.R. S.r.l. shall not be liable for any delay or failure in performance of the contract terms whether caused in whole or in part by unforeseeable events or force majeure.</li>
          <li>13.2. M.I.R. S.r.l. shall not be responsible towards the Exhibitor, except where fraud or gross negligence, for any delay or failure in connection with or related to the use of the Internet caused by events beyond its control or its providers’ control.</li>
            <li>13.3 M.I.R. S.r.l. shall not be responsible for any damage, loss or costs incurred by the Exhibitor as a result of the non-performance of the contract for reasons not attributable to M.I.R. S.r.l., as then the Exhibitor shall be entitled to receive a full refund of the payment made and of any extra charges.</li>
      </ul>

      <h5 class="article">Art. 14 - Right of withdrawal.</h5>
      <ul class="padding-left">
        <li>14.1. The Exhibitor has the right to cancel the contract within a period of 14 (fourteen) days starting from the day the Exhibitor has been allowed to receive access to the online services provided on the site mirwebsite.eu, following the procedures described hereto.</li>
          <li>14.2.  Notification of withdrawal shall be delivered to M.I.R. S.r.l. within the period of time above specified in order for the withdrawal period to start. To avail of the right of withdrawal, it is required to provide an explicit declaration.</li>
            <li>14.3. Upon receipt of the withdrawal communication sent by the Exhibitor, the Parties will be released from their mutual obligations.</li>
      </ul>

      <h5 class="article">Art. 15 – Notifications and claims</h5>
      <ul class="padding-left">
        <li>15.1. Written notifications addressed to M.I.R. S.r.l. and any claims shall only be considered valid if they are sent to the following address: M.I.R. S.r.l., Viale Po n. 52, 26100 Cremona (Italy) or submitted by email to the address info@mirwebsite.eu</li>
          <li>15.2. The Exhibitor is required to indicate on the registration form the domicile or residence, the phone number and an email address to receive any notification from  M.I.R. S.r.l.</li>
      </ul>

      <h5 class="article">Art. 16 – Transferability.</h5>
      <p class="padding-left">
        This Contract may not be transferred by the Exhibitor without prior written consent of M.I.R. S.r.l. Any transfer or assignment made without prior written consent shall be null, void and of no effect.
      </p>

      <h5 class="article">Art. 17 – Applicable law and original version.</h5>
      <p class="padding-left">
        The contract is governed by the Italian law and the text in Italian shall constitute the sole authentic text., even if it has been translated also in other languages to facilitate the consultation for the Exhibitors.
      </p>

      <h5 class="article">Art. 18 – Competent Court</h5>
      <p class="padding-left">
        Both Parties agree and acknowledge that all disputes arising out of or in connection with this Contract, shall be finally settled under the rules of the Cremona Court (Italy).
      </p>

      <h3 class="section mt-8">C) ANCILLARY SERVICES</h3>
      <h4 class="sub">FURTHER SERVICES FOR EXHIBITORS ON THE PORTAL MIRWEBSITE.EU</h4>
      <p class="padding-left">
        M.I.R. S.R.L. put at Collector and, more generally, Exhibitors’ disposal the following further ancillary services:
      </p>
      <ul class="padding-left">
        <li>- support and generic advice for the evaluation, identification and cataloguing of the information, included graphic and photographic elements, which will be published on the site mirwebsite.eu;</li>
          <li>- support for data and information entering directly provided by M.I.R. S.R.L.. Each registered instrument will be assigned a unique ID (not replicable);</li>
            <li>- QR-Code generator service for each registered instrument and possible supply of adhesive paper for printing;</li>
              <li>- Authenticity Certificate for each registered instrument with specific paper print support. If the resolution of the uploaded photos for the instrument registration is lower than our indication, MIR does not guarantee neither a proper printing of the certificate nor a proper view on the portal.</li>
      </ul>
    </div>
      </v-tabs-window-item>
      <v-tabs-window-item :value=2>
        <div class="font-regular">
          <h3 class="section">A) VISITOR</h3>
          <h4 class="sub">ACCESS TO ONLINE SERVICES OF THE PORTAL MIRWEBSITE.EU CONTRACT</h4>
          <h5 class="article">Art. 1 – Recitals</h5>
          <ul class="padding-left">
            <li>1.1. The registration on the website mirwebsite.eu with the procedure referred to therein and in particularly with the final “I agree” and/or in any event, the access and use of the services provided by the portal mirwebsite.eu requires the prior approval of the General Conditions set out below. Therefore, the user/visitor is to be deemed to have read, understood and accepted the conditions and the access to online services contract will be completed. In case the compulsory personal data provided from the User/Visitor were wrong, incomplete, fictitious or non-existent, even after a subsequent control, MIR S.r.l. will preserve the right not to activate, to suspend or to terminate the Service in any moment without giving any prior notice.</li>
            <li>1.2. M.I.R. S.r.l. and the new registered User accept all the General Conditions, they both acknowledge and agree that the selected User identification and the related Password are the only appropriate means to identify the User/Visitor entering the Services and for the entire duration of the Contract.</li>
            <li>1.3. The User/Visitor is responsible for maintaining the confidentiality of the password for the entire duration of the Contract and is solely responsible for any damage caused by any such unauthorised access and use of the password and/or the User Identification.</li>
          </ul>

          <h5 class="article">Art. 2 – Subject-matter</h5>
          <ul class="padding-left">
            <li>2.1. The terms and the conditions here below described concern the services provided by the Musical Instruments Register S.R.L. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449.</li>
          </ul>

          <h5 class="article">Art. 3 – Description, nature and contents of the provided services</h5>
          <ul class="padding-left">
            <li>3.1. M.I.R. S.r.l. puts at its online Users/Visitors’ disposal a database concerning the art of making instruments and, more generally, the musical instruments. Information provided by luthiers, makers of musical instruments and private and public collectors has been organized, catalogued and incorporated into a specific database, divided into the different consultation sections.</li>
            <li>3.2. M.I.R. S.r.l. provides no assurance about the completeness, accuracy and reliability of the technical, esthetical and descriptive contents of the database information. M.I.R. S.r.l. has only an obligation of means by making available the information collected and undertakes only to verify the identity of the subjects providing the information.</li>
            <li>3.3. M.I.R. S.r.l. reserves the right to refuse to allow certain information to be available and at its sole discretion to delete information on the site without giving any prior notice and any explanation. It will not consider any economic claims coming from the Users and/or any other third party.</li>
          </ul>

          <h5 class="article">Art. 4 – Protection of intellectual and industrial property rights (Copyright and related rights).</h5>
          <ul class="padding-left">
            <li>4.1. The ownership of the copyright and of any other intellectual and industrial property rights, excluding licensed software, concerning the design, the graphic, the images, the content, all the programmes to process the information and the source codes and the database on the site mirwebsite.eu are owned by M.I.R. S.r.l..</li>
            <li>4.2. The services provided by M.I.R. S.r.l. include contents owned by M.I.R. S.r.l. and/or licensed by third parties expressly identified and they are all protected by copyright, the law on trade marks, on patents and other specific laws. M.I.R. S.r.l is the owner of all the rights and/or the only licensee for the contents and the services on the site mirwebsite.eu.
              It is categorically prohibited to modify, copy, publish, distribute, licence, sell and/or directly or indirectly exploit in any way the contents of the site mirwebsite.eu.</li>
            <li>4.3. Through the services provided by M.I.R. S.r.l., the User/Visitor is allowed only to see, take a copy and download the database contents on the website only for personal use and only in order to obtain specific information. Therefore, the User/Visitor is strictly prohibited to use the contents taken from the site mirwebsite.eu for commercial, business, promotional, professional and/or educational purposes, even if free of charge and/or non-profit-making.</li>
            <li>4.4. Any total or partial reproduction and/or utilization, copying or distribution of mirwebsite.eu site contents for any use in discrepancy with the information contained in the present General Conditions, either free of charge or for commercial, professional or business purposes, is forbidden without the express authorisation of M.I.R. S.r.l.</li>
            <li>4.5 Trade names, drawings, photos, brands or any distinctive symbols used on the website are owned exclusively by M.I.R. S.r.l. and shall not be used without the prior written consent of M.I.R. S.r.l..
              Any hyperlinks to this site carried out using its own brand and/or distinctive symbols are also prohibited without the prior written consent of M.I.R. S.r.l..</li>
          </ul>

          <h5 class="article">Art. 5 – Processing of personal data (Privacy)</h5>
          <ul class="padding-left">
            <li>5.1. Consent
              <br/>Using and consulting the site mirwebsite.eu, the User/Visitor expressively approves this Privacy Policy and is giving the consent for the processing of the data for the purposes described below.
            </li>
            <li>5.2. Processing of personal data
              <br/>This Privacy Policy is provided to ensure satisfactory compliance with its law obligations concerning personal data protection, that is the General Data Protection Regulation (EU) 2016/679 (hereinafter referred to as GDPR) and with the measures of the Personal Data Protection Supervisor Authority. Furthermore, the controller M.I.R. S.r.l believes that the privacy of its users is a fundamental element to be safeguarded in the context of its business and would, therefore, wish to provide any information to the interested party in order to ensure appropriate security of the personal data and to monitor the actual use of personal data.
            </li>
            <li>5.2.1. Controller of data processing
              <br/>The Data controller is Musical Instruments Register S.r.l. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449  in the person of its legal representative pro tempore domiciled at the registered office of the company.
            </li>
            <li>5.2.2. Place of data processing
              <br/>Data processing connected with the web services of the site mirwebsite.eu takes place at the registered office of Musical Instruments Register S.r.l., in (26100) Cremona (Italia), Viale Po n. 52.
              No data/information collected through consultation of the Site mirwebsite.eu will be communicated and/or shared to third parties. Personal data provided by Users/Visitors who request dispatch of informative material are used only for the purpose indicated at point 5.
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
            The contract shall enter into force when M.I.R. S.R.L. allows the access to the services provided on the site mirwebsite.eu, following the procedures described hereto.
          </p>

          <h5 class="article">Art. 7– Limitation of liability</h5>
          <ul class="padding-left">
            <li>7.1. M.I.R. S.r.l. shall not be liable for any delay or failure in performance of the contract terms whether caused in whole or in part by unforeseeable events or force majeure.</li>
            <li>7.2. M.I.R. S.r.l. shall not be responsible towards the User/Visitor, except where fraud or gross negligence,  for any delay or failure in connection with or related to the use of the Internet caused by events beyond its control or its providers’ control.</li>
            <li>7.3. M.I.R. S.r.l. shall not be responsible for any damage, loss or costs incurred by the User/Visitor as a result of the non-performance of the contract for reasons not attributable to M.I.R. S.r.l., as then the User/Visitor shall be entitled to receive a full refund of the payment made and of any extra charges.</li>
          </ul>

          <h5 class="article">Art. 8 – Right of withdrawal</h5>
          <ul class="padding-left">
            <li>8.1. The User/Visitor has the right to cancel the contract within a period of 14 (fourteen) days starting from the day the User has been allowed to receive access to the online services provided on the site mirwebsite.eu, following the procedures described hereto.</li>
            <li>8.2.  Notification of withdrawal shall be delivered to M.I.R. S.r.l. within the period of time above specified in order for the withdrawal period to start. To avail of the right of withdrawal it is required to provide an explicit declaration.</li>
            <li>8.3. Upon receipt of the withdrawal communication sent by the User, the Parties will be released from their mutual obligations.</li>
          </ul>

          <h5 class="article">Art. 9 – Notifications and claims</h5>
          <ul class="padding-left">
            <li>9.1. Written notifications addressed to M.I.R. S.r.l. and any claims shall only be considered valid if they are sent to the following address: M.I.R. S.r.l., Viale Po n. 52, 26100 Cremona (Italy) or submitted by email to the address info@mirwebsite.eu</li>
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

          <h3 class="section mt-8">B) INSTRUMENT MAKER - CERTIFICATION BODY - COLLECTOR</h3>
          <h4 class="sub">SERVICE CONTRACT FOR EXHIBITORS ON THE PORTAL MIRWEBSITE.EU</h4>
          <h5 class="article">Art. 1 - Subject-matter</h5>
          <p class="padding-left">
            1.1. This Contract applies to trade relations between M.I.R. S.r.l. and the Exhibitors (art. 2.2) for data entering and processing on the database published on the website mirwebsite.eu (art. 2.1).
          </p>

          <h5 class="article">Art. 2 - Terms</h5>
          <ul class="padding-left">
            <li>2.1. M.I.R. is the database on the website mirwebsite.eu  related to manufacture of instruments and, more generally, the market of musical instruments. It is managed by Musical Instruments Register S.r.l., shortly known as the acronym M.I.R. S.R.L., company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449.</li>
            <li>2.2. The Exhibitor is authorized to insert instruments into the MIR database in order to publish them on the portal mirwebsite.eu by requiring the registration. Subjects belonging to the following categories are entitled to become exhibitors:</li>
            <li>
              <ul class="padding-left">
                <li>2.2.1 Bowed and plucked string instrument luthier
                  <p class="padding-left">Experienced professionals with proven experience who have:</p>
                  <ul class="padding-left">
                    <li>- Documentation required by the country in which they have their workshop/studio (for example, VAT number and Chamber of Commerce in Italy, VAT number or the equivalent for other European/extra European countries);</li>
                    <li>- Membership to professional associations or registers in countries where documentation stated above is not required.</li>
                  </ul>
                </li>

                <li>2.2.2 Guitar/ bass guitar luthiers
                  <p class="padding-left">Experienced professionals with proven experience, as set out in the previous point (bowed string/string instrument luthiers).</p>
                </li>

                <li>2.2.3. Other instrument makers (wind instruments, keyboard instruments, etc.)
                  <p class="padding-left">Experienced professionals with proven experience who have:</p>
                  <ul class="padding-left">
                    <li>- Documentation required by the country in which they have their workshop/studio (for example VAT number and Chamber of Commerce in Italy, VAT number or the equivalent for other European/extra European countries);</li>
                    <li>- Membership to professional associations or registers in countries where documentation stated above is not required.</li>
                  </ul>
                </li>

                <li>2.2.4. Certifying bodies
                  <p class="padding-left">Internationally renowned experienced professionals with adequate professional training and technical knowledge.</p>
                </li>
                <li>2.2.5. Conservatories, Foundations, Collectors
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
            <li>4.1. The registration of Exhibitors on the mirwebsite.eu site takes place through the procedure indicated below.</li>
            The access and use of the services provided by the portal mirwebsite.eu requires the prior approval of the General Conditions set out below. Therefore, the User/Visitor is to be deemed to have read, understood and accepted the conditions.  In case the compulsory personal data provided from the Exhibitor were wrong, incomplete, fictitious or non-existent, even after a subsequent control, MIR S.r.l. will preserve the right not to activate, to suspend or to terminate the Service in any moment without giving any prior notice, without prejudice to the possibility of seeking a judicial review to protect their own rights and interests.
            <li>4.2.  M.I.R. S.r.l. and the new registered Exhibitor accept all the General Conditions, they both acknowledge and agree that the selected Exhibitor identification and the related Password are the only appropriate means to identify the Exhibitor accessing the online services.</li>
            <li>4.3. The Exhibitor is responsible for maintaining the confidentiality of the password for the entire duration of the Contract and is solely responsible for any damage caused by any such unauthorised access and use of the password and/or the User Identification.</li>
            <li>4.4. The registration of a “New User” on the portal can be carried out both as a natural and legal person.</li>
            <li>4.5. The Exhibitor concerned to carry out the registration is requested to click on the button “REGISTER”, to choose in the dialog box the right category and to fill in the registration form. Subsequently, the Exhibitor is required to confirm:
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
                <li>- Company and/or firm’s logo;</li>
                <li>- Chamber of commerce company registration and/or an equivalent document.</li>
                <li>- a short CV for the profile.</li>
              </ul>
            </li>

            <li>4.6. After having received the filled in forms and the required information, M.I.R. S.r.l. will send to the Exhibitor an email with the authorization to access the portal within one working day in order to have the possibility to register the instruments on the portal.</li>
            <li>4.7. The Exhibitor will be allowed a reasonable period to register the instruments built during the previous years. Once the time is expired, the annual limitation will come into play according to the category and instruments have to be registered as detailed below.</li>
          </ul>

          <h5 class="article">Art. 5 – How to insert data into the category of “Bowed/ plucked string instrument luthiers”.</h5>
          <ul class="padding-left">
            <li>5.1. It is requested to insert for each instrument 3 high-definition photos (front/back/head-headstock) in order to recognize it unequivocally and to appreciate the construction qualities. In case of low-resolution photos MIR guarantees neither the correct printing of the certificate nor an appropriate view on the portal.</li>
            <li>5.2. Concerning the instruments inserted by the maker luthier, it is requested that the instruments comply with the deontological principles of handcrafted manufacturing. For the registration of new instruments, the luthier is obliged to respect the following annual limit: 12 violins and violas - 10 cellos - 8 double basses - 15 guitars - 80 bows. In case of construction in the same year of instruments belonging to two or more categories, this limit shall not exceed the amount of 10 instruments.</li>
          </ul>

          <h5 class="article">Art. 6 –  How to insert data into the category of “Guitar/ bass guitar luthiers”.</h5>
          <p class="padding-left">
            6.1. It is requested to insert for each instrument 3 high-definition photos with the same features as specified above in the section of bowed/ plucked string instruments  in order to recognize it unequivocally and to appreciate the construction qualities. The maximum limit is 15 for each year of construction.
          </p>

          <h5 class="article">Art. 7 – How to insert data into the category of “Other instrument makers” ( wind instruments and keyboard).</h5>
          <p class="padding-left">
            7.1. It is requested to insert for each instrument 3 high-definition photos  in order to recognize it unequivocally and to appreciate the construction qualities. The maximum limit is 20 instruments for each year of construction.
          </p>

          <h5 class="article">Art. 8 –  How to insert data into the category “Certifying bodies”.</h5>
          <p class="padding-left">
            8.1. Certifying bodies with proven experience, as mentioned below, shall have the possibility to insert “Authenticity certificate” drawn up by themselves.
          </p>

          <h5 class="article">Art. 9 – How to insert data into the category “Musicians, Conservatories, Foundations, Collectors”.</h5>
          <p class="padding-left">
            9.1. It is requested to insert for each instrument 3 high-definition photos  in order to recognize it unequivocally and to appreciate the construction qualities, an authenticity certificate and documentation proving times and methods of acquisition. The maximum limit is 20 instruments for each year of construction.
          </p>

          <h5 class="article">Art. 10 – Protection of intellectual and industrial property rights (Copyright and related rights).</h5>
          <ul class="padding-left">
            <li>10.1. Exhibitors are required to release MIR S.r.l. from any liability related to copyrights and any other intellectual and industrial property rights concerning the design, graphic, images, texts. source and contents of the information provided. Therefore, Exhibitors shall be themselves the holders of the mentioned above rights and/or shall be free to dispose of their rights.</li>
            <li>10.2. By signing this contract, Exhibitors are required to licence  M.I.R. S.R.L the economical use of copyrights and any intellectual or industrial property rights concerning the design, graphich, images, texts, sources and contents of the information provided, in so far as it relates solely to the possibility of keeping them in the database over and beyond the duration of this contract. Therefore, Exhibitors shall declare to be aware that third parties will be allowed to refer to information provided by themselves also beyond the duration of the contract, upon payment of a fee exclusively to M.I.R. S.R.L., and Exhibitors shall renounce any economic request and claim in this regard.</li>
            <li>10.3. M.I.R. S.r.l. ensures that Visitors authorized to access information on the portal mirwebsite.eu, are allowed only to see, take a copy and download the database contents on the website only for personal use and only in order to obtain specific information. Therefore, the User/Visitor is strictly prohibited to use the contents taken from the site mirwebsite.eu for commercial, business, promotional, professional and/or educational purposes, even if free of charge and/or non-profit-making. Any total or partial reproduction and/or utilization, copying or distribution of mirwebsite.eu site contents, either free of charge or for commercial, professional or business purposes, is forbidden.</li>
          </ul>

          <h5 class="article">Art. 11- Processing of personal data (Privacy)</h5>
          <ul class="padding-left">
            <li>11.1. Consent
              <br/>Using the services provided on the site mirwebsite.eu implies the approval of this Privacy Policy and the consent for the processing of the data for the purposes described below.</li>
            <li>11.2. - Processing of personal data
              <br/>This Privacy Policy is provided to ensure satisfactory compliance with its law obligations concerning personal data protection, that is the General Data Protection Regulation (EU) 2016/679 (hereinafter referred to as GDPR) and with the measures of the Personal Data Protection Supervisor Authority. Furthermore, the controller M.I.R. S.r.l believes that the privacy of its users is a fundamental element to be safeguarded in the context of its business and would, therefore, wish to provide any information to the interested party in order to ensure appropriate security of the personal data and to monitor the actual use of personal data.</li>
            <li>
              <ul class="padding-left">
                <li>
                  11.2.1. Controller of data processing
                  <br/>The Data controller is Musical Instruments Register S.r.l. (shortly known as the acronym M.I.R. S.R.L.), company incorporated under the laws of Italy with a registered office in (26100) Cremona (Italy), Viale Po n. 52, VAT number, Tax Code and the Company Registration: 01709200198, REA: CR – 195449 in the person of its legal representative pro tempore domiciled at the registered office of the company.
                </li>
                <li>11.2.2. Place of data processing
                  <br/>Data processing connected with the web services of the site mirwebsite.eu takes place at the registered office of Musical Instruments Register S.r.l., in (26100) Cremona (Italy), Viale Po n. 52.
                  Personal data provided by the Exhibitor using the services on the site  mirwebsite.eu are used only to provide the requested service and will be communicated and/or shared to third parties just in case it is necessary for that purpose.
                  Personal data are processed by automatic systems. M.I.R. S.r.l.shall take appropriate safety measures to prevent loss of data, illegal or improper use and unauthorized access.
                </li>
                <li>
                  11.2.3. Purposes and methods of data processing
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
                  11.2.4. Data provided voluntarily by the User/Visitor
                  <br/>While browsing our website, the Exhibitor may provide personal data to have access to the requested services, for example sending an email or a contact/service request. The sender’s email address or other personal data will be subsequently acquired by M.I.R. S.r.l. and processed in order to reply to requests or to provide the requested service. Personal data provided by the Exhibitor will be transferred to third parties only in case it is necessary to comply with the User’s requests.
                </li>
                <li>
                  11.2.5. Cookies
                  <br/>While browsing our website, technical cookies can be installed on the Exhibitor’s device and the purpose to their use is to optimize the navigation and operation of the site and the inserting of information into the database.
                </li>
                <li>
                  11.2.6.  Rights of the interested parties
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

          <h5 class="article">Art. 12–  Contract duration and termination</h5>
          <p class="padding-left">
            The contract shall enter into force when M.I.R. S.R.L. allows the Exhibitor the access to the services provided on the site mirwebsite.eu, following the procedures described hereto.
          </p>

          <h5 class="article">Art. 13 – Limitation of liability.</h5>
          <ul class="padding-left">
            <li>13.1. M.I.R. S.r.l. shall not be liable for any delay or failure in performance of the contract terms whether caused in whole or in part by unforeseeable events or force majeure.</li>
            <li>13.2. M.I.R. S.r.l. shall not be responsible towards the Exhibitor, except where fraud or gross negligence, for any delay or failure in connection with or related to the use of the Internet caused by events beyond its control or its providers’ control.</li>
            <li>13.3 M.I.R. S.r.l. shall not be responsible for any damage, loss or costs incurred by the Exhibitor as a result of the non-performance of the contract for reasons not attributable to M.I.R. S.r.l., as then the Exhibitor shall be entitled to receive a full refund of the payment made and of any extra charges.</li>
          </ul>

          <h5 class="article">Art. 14 - Right of withdrawal.</h5>
          <ul class="padding-left">
            <li>14.1. The Exhibitor has the right to cancel the contract within a period of 14 (fourteen) days starting from the day the Exhibitor has been allowed to receive access to the online services provided on the site mirwebsite.eu, following the procedures described hereto.</li>
            <li>14.2.  Notification of withdrawal shall be delivered to M.I.R. S.r.l. within the period of time above specified in order for the withdrawal period to start. To avail of the right of withdrawal, it is required to provide an explicit declaration.</li>
            <li>14.3. Upon receipt of the withdrawal communication sent by the Exhibitor, the Parties will be released from their mutual obligations.</li>
          </ul>

          <h5 class="article">Art. 15 – Notifications and claims</h5>
          <ul class="padding-left">
            <li>15.1. Written notifications addressed to M.I.R. S.r.l. and any claims shall only be considered valid if they are sent to the following address: M.I.R. S.r.l., Viale Po n. 52, 26100 Cremona (Italy) or submitted by email to the address info@mirwebsite.eu</li>
            <li>15.2. The Exhibitor is required to indicate on the registration form the domicile or residence, the phone number and an email address to receive any notification from  M.I.R. S.r.l.</li>
          </ul>

          <h5 class="article">Art. 16 – Transferability.</h5>
          <p class="padding-left">
            This Contract may not be transferred by the Exhibitor without prior written consent of M.I.R. S.r.l. Any transfer or assignment made without prior written consent shall be null, void and of no effect.
          </p>

          <h5 class="article">Art. 17 – Applicable law and original version.</h5>
          <p class="padding-left">
            The contract is governed by the Italian law and the text in Italian shall constitute the sole authentic text., even if it has been translated also in other languages to facilitate the consultation for the Exhibitors.
          </p>

          <h5 class="article">Art. 18 – Competent Court</h5>
          <p class="padding-left">
            Both Parties agree and acknowledge that all disputes arising out of or in connection with this Contract, shall be finally settled under the rules of the Cremona Court (Italy).
          </p>

          <h3 class="section mt-8">C) ANCILLARY SERVICES</h3>
          <h4 class="sub">FURTHER SERVICES FOR EXHIBITORS ON THE PORTAL MIRWEBSITE.EU</h4>
          <p class="padding-left">
            M.I.R. S.R.L. put at Collector and, more generally, Exhibitors’ disposal the following further ancillary services:
          </p>
          <ul class="padding-left">
            <li>- support and generic advice for the evaluation, identification and cataloguing of the information, included graphic and photographic elements, which will be published on the site mirwebsite.eu;</li>
            <li>- support for data and information entering directly provided by M.I.R. S.R.L.. Each registered instrument will be assigned a unique ID (not replicable);</li>
            <li>- QR-Code generator service for each registered instrument and possible supply of adhesive paper for printing;</li>
            <li>- Authenticity Certificate for each registered instrument with specific paper print support. If the resolution of the uploaded photos for the instrument registration is lower than our indication, MIR does not guarantee neither a proper printing of the certificate nor a proper view on the portal.</li>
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