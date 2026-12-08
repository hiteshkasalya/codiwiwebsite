import { canonicalUrl } from "@/lib/site-url";

export const TEAM_GUIDE_UPDATED = "2026-12-08";

export const TEAM_GUIDE_LANGUAGES = {
  en: { path: "/team-vibe-coding", label: "English", locale: "en_US" },
  es: { path: "/es/programar-en-equipo-con-ia", label: "Español", locale: "es" },
  hi: { path: "/hi/team-vibe-coding", label: "हिन्दी", locale: "hi_IN" },
} as const;

export type TeamGuideLanguage = keyof typeof TEAM_GUIDE_LANGUAGES;

export function teamGuideAlternates() {
  return {
    en: canonicalUrl(TEAM_GUIDE_LANGUAGES.en.path),
    es: canonicalUrl(TEAM_GUIDE_LANGUAGES.es.path),
    hi: canonicalUrl(TEAM_GUIDE_LANGUAGES.hi.path),
    "x-default": canonicalUrl(TEAM_GUIDE_LANGUAGES.en.path),
  };
}

type TeamGuide = {
  title: string;
  answer: string;
  ownershipHeading: string;
  roleLabel: string;
  folderLabel: string;
  roles: { name: string; folder: string; handoff: string }[];
  handoffLabel: string;
  sharedFiles: string;
  setupHeading: string;
  steps: { title: string; text: string }[];
  conflictHeading: string;
  conflict: string;
  download: string;
  otherDownloads: string;
  languagePicker: string;
  imageAlt: string;
  imageCaption: string;
};

export const TEAM_GUIDES: Record<TeamGuideLanguage, TeamGuide> = {
  en: {
    title: "How can four people vibe code on the same project?",
    answer:
      "Start from the same Git commit, give each person ownership of a different part of the project, and link each local folder to one Codiwi workspace. Teammates can use Cursor, Codex, Antigravity, or VS Code. Codiwi syncs compatible saved files between computers. Use GitHub for pull requests, reviews, and release history.",
    ownershipHeading: "Split one project into four areas",
    roleLabel: "Owner",
    folderLabel: "Example folder",
    handoffLabel: "Agree on",
    roles: [
      { name: "Frontend", folder: "src/components/", handoff: "Which data the UI needs and how it handles loading and errors." },
      { name: "Backend", folder: "api/", handoff: "Endpoint names, request fields, and one example response." },
      { name: "Auth and services", folder: "lib/auth/", handoff: "Which routes require a session and how unauthenticated requests behave." },
      { name: "Database and tests", folder: "prisma/", handoff: "Who runs the migration and how to verify it with sample data." },
    ],
    sharedFiles:
      "Choose one owner for shared files such as the lockfile and API types. Before coding, agree on one working example: a screen sends a request, the API validates the session, and the database returns a record. Ask each coding assistant to stay within its assigned folders and flag changes needed elsewhere.",
    setupHeading: "Connect the team and verify the first sync",
    steps: [
      { title: "Start from the same code", text: "Check out the same branch and starting commit in four separate local folders, one on each computer." },
      { title: "Install Codiwi and invite teammates", text: "On Windows, install Codiwi from the Microsoft Store. Create or connect the project in My Projects, share the invite link, and approve each teammate. Each person links their own local folder." },
      { title: "Check exclusions before sharing", text: "Review Ignored files & folders in project settings (.codesyncignore on Windows). Exclude .env files, keys, local credentials, dependency folders, and build output before testing sync." },
      { title: "Save one harmless file first", text: "Add a line to a shared README or a small test file. Have a teammate confirm that the saved change appears in their own editor. Then test one frontend-to-backend change together before opening a pull request." },
    ],
    conflictHeading: "What if two people edit the same file?",
    conflict:
      "Review the competing versions when Codiwi flags a conflict. Agree on the intended result with the file owner, save the resolved version, and rerun the relevant tests. Use GitHub to review the final diff before merging.",
    download: "Get Codiwi on Microsoft Store",
    otherDownloads: "macOS downloads",
    languagePicker: "Read this guide in another language",
    imageAlt: "Codiwi Windows project overview with folder sync, GitHub publishing status, and a pending teammate request",
    imageCaption: "Example project in Codiwi for Windows. Review join requests and check folder sync before your team starts editing.",
  },
  es: {
    title: "¿Cómo pueden cuatro personas programar juntas con IA?",
    answer:
      "Partan del mismo commit de Git, asignen una parte del proyecto a cada persona y vinculen las carpetas locales a un espacio de Codiwi. Cada integrante puede usar Cursor, Codex, Antigravity o VS Code. Codiwi sincroniza los cambios guardados compatibles entre equipos. Usen GitHub para las solicitudes de cambios, las revisiones y el historial de versiones.",
    ownershipHeading: "Dividan el proyecto en cuatro áreas",
    roleLabel: "Responsable",
    folderLabel: "Carpeta de ejemplo",
    handoffLabel: "Qué acordar",
    roles: [
      { name: "Frontend", folder: "src/components/", handoff: "Qué datos necesita la interfaz y cómo maneja la carga y los errores." },
      { name: "Backend", folder: "api/", handoff: "Los nombres de las rutas, los campos de la solicitud y una respuesta de ejemplo." },
      { name: "Autenticación y servicios", folder: "lib/auth/", handoff: "Qué rutas exigen una sesión y qué pasa cuando no hay una sesión válida." },
      { name: "Base de datos y pruebas", folder: "prisma/", handoff: "Quién ejecutará la migración y cómo probarla con datos de ejemplo." },
    ],
    sharedFiles:
      "Nombren a una persona responsable de los archivos compartidos, como el lockfile y los tipos de la API. Antes de programar, acuerden un ejemplo completo: una pantalla envía una solicitud, la API valida la sesión y la base de datos devuelve un registro. Pidan a cada asistente de IA que trabaje en las carpetas asignadas y avise si necesita editar otras.",
    setupHeading: "Conecten al equipo y comprueben la primera sincronización",
    steps: [
      { title: "Partan del mismo código", text: "Abran la misma rama y el mismo commit en cuatro carpetas locales separadas, una en cada computadora." },
      { title: "Instalen Codiwi e inviten al equipo", text: "En Windows, instalen Codiwi desde Microsoft Store. Creen o conecten el proyecto en My Projects, compartan el enlace de invitación y aprueben a cada integrante. Cada persona vincula su carpeta local." },
      { title: "Revisen las exclusiones", text: "En la configuración, revisen Ignored files & folders (.codesyncignore en Windows). Excluyan los archivos .env, las claves, las credenciales, las dependencias y los resultados de compilación." },
      { title: "Prueben con un archivo sencillo", text: "Guarden una línea en un README compartido o en un archivo de prueba. Otra persona debe confirmar que aparece en su editor. Después prueben juntos un cambio del frontend al backend antes de abrir un pull request." },
    ],
    conflictHeading: "¿Qué pasa si dos personas editan el mismo archivo?",
    conflict:
      "Cuando Codiwi indique un conflicto, revisen las versiones, acuerden el resultado con quien mantiene el archivo y guarden la versión resuelta. Vuelvan a ejecutar las pruebas y revisen el cambio final en GitHub antes de integrarlo.",
    download: "Descargar Codiwi en Microsoft Store",
    otherDownloads: "Descargas para macOS",
    languagePicker: "Leer esta guía en otro idioma",
    imageAlt: "Proyecto de Codiwi en Windows con sincronización, estado de publicación en GitHub y una solicitud de acceso",
    imageCaption: "Proyecto de ejemplo en Codiwi para Windows. Revisen las solicitudes de acceso y la sincronización antes de editar.",
  },
  hi: {
    title: "चार लोग एक ही प्रोजेक्ट पर साथ में वाइब कोडिंग कैसे करें?",
    answer:
      "एक ही Git कमिट से शुरू करें, प्रोजेक्ट का अलग हिस्सा हर सदस्य को दें और सभी लोकल फ़ोल्डर एक Codiwi वर्कस्पेस से जोड़ें। हर सदस्य Cursor, Codex, Antigravity या VS Code में काम कर सकता है। Codiwi सेव किए गए संगत बदलाव कंप्यूटरों के बीच सिंक करता है। पुल रिक्वेस्ट, समीक्षा और रिलीज़ के इतिहास के लिए GitHub का इस्तेमाल करें।",
    ownershipHeading: "प्रोजेक्ट का काम चार हिस्सों में बाँटें",
    roleLabel: "ज़िम्मेदारी",
    folderLabel: "फ़ोल्डर का उदाहरण",
    handoffLabel: "क्या तय करें",
    roles: [
      { name: "फ़्रंटएंड", folder: "src/components/", handoff: "स्क्रीन को कौन-सा डेटा चाहिए और लोडिंग या एरर कैसे दिखेंगे।" },
      { name: "बैकएंड", folder: "api/", handoff: "API रूट, रिक्वेस्ट के फ़ील्ड और रिस्पॉन्स का एक उदाहरण।" },
      { name: "लॉगिन और सेवाएँ", folder: "lib/auth/", handoff: "किन रूट के लिए लॉगिन चाहिए और बिना लॉगिन के क्या होगा।" },
      { name: "डेटाबेस और टेस्ट", folder: "prisma/", handoff: "माइग्रेशन कौन चलाएगा और टेस्ट डेटा से उसे कैसे जाँचा जाएगा।" },
    ],
    sharedFiles:
      "लॉकफ़ाइल और API टाइप जैसी साझा फ़ाइलों का एक ज़िम्मेदार तय करें। पहले एक पूरा उदाहरण तय करें: स्क्रीन रिक्वेस्ट भेजेगी, API सेशन जाँचेगी और डेटाबेस से रिकॉर्ड आएगा। हर AI असिस्टेंट को अपने हिस्से के फ़ोल्डर में काम करने को कहें। दूसरे फ़ोल्डर में बदलाव चाहिए तो पहले टीम को बताएँ।",
    setupHeading: "टीम जोड़ें और पहला सिंक जाँचें",
    steps: [
      { title: "एक ही कोड से शुरू करें", text: "चारों अपने कंप्यूटर पर अलग लोकल फ़ोल्डर रखें और उसी Git ब्रांच व कमिट को चेक आउट करें।" },
      { title: "Codiwi इंस्टॉल करें और साथियों को बुलाएँ", text: "Windows पर Microsoft Store से Codiwi इंस्टॉल करें। My Projects में प्रोजेक्ट बनाएँ या जोड़ें। आमंत्रण लिंक शेयर करें और सदस्यों को मंज़ूरी दें। हर सदस्य अपना लोकल फ़ोल्डर जोड़े।" },
      { title: "शेयरिंग से पहले फ़ाइलों की सूची जाँचें", text: "प्रोजेक्ट सेटिंग में Ignored files & folders देखें (Windows पर .codesyncignore)। .env, निजी कुंजियाँ, लॉगिन की फ़ाइलें, dependencies और build output को सिंक से बाहर रखें।" },
      { title: "पहले एक साधारण फ़ाइल सेव करें", text: "साझा README या टेस्ट फ़ाइल में एक लाइन जोड़ें। दूसरा सदस्य अपने एडिटर में बदलाव देखे। पुल रिक्वेस्ट खोलने से पहले एक फ़्रंटएंड से बैकएंड तक का बदलाव साथ में टेस्ट करें।" },
    ],
    conflictHeading: "अगर दो लोग एक ही फ़ाइल बदल दें तो क्या करें?",
    conflict:
      "जब Codiwi टकराव दिखाए, दोनों वर्शन देखें और फ़ाइल के ज़िम्मेदार सदस्य के साथ सही बदलाव तय करें। हल की गई फ़ाइल सेव करें, टेस्ट दोबारा चलाएँ और मर्ज करने से पहले GitHub पर आखिरी बदलाव की समीक्षा करें।",
    download: "Microsoft Store से Codiwi पाएँ",
    otherDownloads: "macOS के लिए डाउनलोड",
    languagePicker: "यह गाइड दूसरी भाषा में पढ़ें",
    imageAlt: "Windows पर Codiwi का प्रोजेक्ट, जिसमें फ़ोल्डर सिंक, GitHub स्टेटस और सदस्य की मंज़ूरी दिख रही है",
    imageCaption: "Windows पर Codiwi का एक उदाहरण प्रोजेक्ट। कोड बदलने से पहले टीम के अनुरोध और फ़ोल्डर सिंक की स्थिति देखें।",
  },
};
