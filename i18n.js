// Translates the app's own wording. Record data (condition, vaccine, medication names) is left as received.
(function () {
  // Each row: English | 中文 | Español | Français
  var rows = `
My summary|我的健康摘要|Mi resumen|Mon résumé
Sign in as the patient. This app builds an International Patient Summary from your sandbox record, then a SMART Health Link you can scan.|请以患者身份登录。本应用会根据您的沙盒记录生成国际患者摘要和可扫描的 SMART 健康链接。|Inicie sesión como paciente. Esta aplicación crea un Resumen Internacional del Paciente con su historial de prueba y un SMART Health Link que puede escanear.|Connectez-vous en tant que patient. Cette application crée un résumé international du patient à partir de votre dossier de test, puis un SMART Health Link à scanner.
Sign in|登录|Iniciar sesión|Se connecter
Health check|系统检查|Comprobación del sitio|Vérification du site
OK. Static hosting is working and I am awesome.|网站运行正常。|El sitio funciona correctamente.|Le site fonctionne correctement.
Sign out|退出登录|Cerrar sesión|Se déconnecter
Loading your record…|正在加载您的记录…|Cargando su historial…|Chargement de votre dossier…
Patient|患者|Paciente|Patient
Recent results|近期结果|Resultados recientes|Résultats récents
Loading results…|正在加载结果…|Cargando resultados…|Chargement des résultats…
This sandbox patient has no matching observations.|该沙盒患者没有匹配的观察记录。|Este paciente de prueba no tiene observaciones coincidentes.|Ce patient de test n’a aucune observation correspondante.
We could not load your recent results. Please reload the page to try again.|无法加载近期结果。请刷新页面重试。|No pudimos cargar sus resultados. Recargue la página.|Impossible de charger vos résultats. Rechargez la page.
HDL|高密度脂蛋白胆固醇（HDL，“好”胆固醇）|Colesterol HDL (el «bueno»)|Cholestérol HDL (le « bon »)
LDL|低密度脂蛋白胆固醇（LDL，“坏”胆固醇）|Colesterol LDL (el «malo»)|Cholestérol LDL (le « mauvais »)
Height|身高|Estatura|Taille
Medication|药物（名称不可用）|Medicamento (nombre no disponible)|Médicament (nom indisponible)
Blood pressure|血压|Presión arterial|Tension artérielle
Problems|健康问题|Problemas de salud|Problèmes de santé
Allergies|过敏|Alergias|Allergies
Medications|药物|Medicamentos|Médicaments
Immunizations|疫苗接种|Vacunas|Vaccinations
Results|检查结果|Resultados|Résultats
Creates a SMART Health Link and hosts the encrypted summary on the public SHL demo server so you can scan right away. Anyone with the link can view the summary.|生成 SMART 健康链接，并将加密摘要存放在公共演示服务器上供扫描。任何持有链接的人都能查看摘要。|Crea un SMART Health Link y aloja el resumen cifrado en un servidor público de demostración. Cualquiera que tenga el enlace puede verlo.|Crée un SMART Health Link et héberge le résumé chiffré sur un serveur public de démonstration. Toute personne ayant le lien peut le consulter.
Create health link|生成健康链接|Crear enlace de salud|Créer un lien santé
Encrypting the summary…|正在加密摘要…|Cifrando el resumen…|Chiffrement du résumé…
Hosting the encrypted file…|正在上传加密文件…|Alojando el archivo cifrado…|Hébergement du fichier chiffré…
Scan this code, or copy the link.|请扫描二维码或复制链接。|Escanee el código o copie el enlace.|Scannez le code ou copiez le lien.
Part of your record did not load, so it cannot be shared. Reload and try again.|部分记录未能加载，无法分享。请刷新后重试。|Parte del historial no se cargó y no se puede compartir. Recargue la página.|Une partie du dossier n’a pas été chargée et ne peut pas être partagée. Rechargez la page.
Check my preventive care|查看我的预防保健|Revisar mi atención preventiva|Vérifier mes soins préventifs
No records returned|服务器未返回记录|No se devolvieron registros|Aucun enregistrement reçu
Could not load. This does not mean there are none.|无法加载。这并不表示没有记录。|No se pudo cargar. Esto no significa que no haya registros.|Chargement impossible. Cela ne signifie pas qu’il n’y en a aucun.
Not recorded|未记录|No registrado|Non renseigné
My preventive care|我的预防保健|Mi atención preventiva|Mes soins préventifs
This checks four items using only records on this server. “No record found” does not mean it was never done. It is not medical advice; ask your care team.|本页仅根据此服务器上的记录检查四个项目。“未找到记录”不代表从未做过。本内容不是医疗建议，请咨询您的医护团队。|Revisa cuatro elementos usando solo los registros de este servidor. «Sin registro» no significa que nunca se hizo. No es consejo médico; consulte a su equipo de salud.|Quatre éléments sont vérifiés à partir des seules données de ce serveur. « Aucun dossier » ne signifie pas que cela n’a jamais été fait. Ce n’est pas un avis médical ; consultez votre équipe soignante.
Back to my summary|返回健康摘要|Volver a mi resumen|Retour à mon résumé
Flu shot|流感疫苗|Vacuna contra la gripe|Vaccin contre la grippe
Colorectal screening|结直肠癌筛查|Detección de cáncer colorrectal|Dépistage du cancer colorectal
HbA1c|糖化血红蛋白|HbA1c|HbA1c
Up to date|已按时完成|Al día|À jour
Overdue|已逾期|Atrasado|En retard
No record found|未找到记录|Sin registro|Aucun dossier
Not applicable|不适用|No corresponde|Non applicable
Could not check|无法检查|No se pudo comprobar|Vérification impossible
Ask your care team|请咨询医护团队|Consulte a su equipo de salud|Consultez votre équipe soignante
Once each flu season.|每个流感季一次。|Una vez por temporada de gripe.|Une fois par saison grippale.
Every 1 year(s).|每年一次。|Cada año.|Tous les ans.
Every 3 year(s).|每三年一次。|Cada 3 años.|Tous les 3 ans.
Routine screening is for ages 45 to 75.|常规筛查适用于45至75岁。|La detección de rutina es de los 45 a los 75 años.|Le dépistage systématique concerne les 45 à 75 ans.
From 76 to 85 this is an individual decision.|76至85岁应根据个人情况决定。|De los 76 a los 85 años es una decisión individual.|De 76 à 85 ans, la décision est individuelle.
Your history needs an individual schedule.|根据您的病史，需要个体化安排。|Su historial requiere un calendario individual.|Vos antécédents exigent un suivi personnalisé.
Ages 45 to 75; timing depends on the test.|45至75岁；间隔取决于检查方式。|De 45 a 75 años; la frecuencia depende de la prueba.|De 45 à 75 ans ; la fréquence dépend du test.
Your conditions did not load.|健康状况记录未能加载。|No se cargaron sus diagnósticos.|Vos diagnostics n’ont pas été chargés.
No active diabetes found in your records.|记录中未发现现患糖尿病。|No se encontró diabetes activa en sus registros.|Aucun diabète actif trouvé dans votre dossier.
At least yearly with diabetes.|糖尿病患者至少每年一次。|Al menos una vez al año si tiene diabetes.|Au moins une fois par an en cas de diabète.
These checks are only for living adults with a recorded birth date.|这些检查仅适用于有出生日期记录的在世成年人。|Solo para adultos vivos con fecha de nacimiento registrada.|Réservé aux adultes vivants dont la date de naissance est renseignée.
Could not load your record. Please sign in again from the summary page.|无法加载记录。请从摘要页面重新登录。|No se pudo cargar su historial. Inicie sesión de nuevo desde el resumen.|Impossible de charger le dossier. Reconnectez-vous depuis le résumé.
Starting patient sign-in…|正在启动患者登录…|Iniciando sesión del paciente…|Connexion du patient en cours…
You are leaving this page for the SMART sandbox. Sign in there as the patient, then the sandbox sends you back here.|即将跳转到 SMART 沙盒。请以患者身份登录，之后会返回本页面。|Irá al entorno de pruebas SMART. Inicie sesión como paciente y volverá aquí.|Vous allez vers l’environnement de test SMART. Connectez-vous comme patient, puis vous reviendrez ici.
Could not start sign-in|无法启动登录|No se pudo iniciar sesión|Connexion impossible
Choose a patient|选择患者|Elegir un paciente|Choisir un patient
Search the SMART sandbox and pick one sample patient. This app then signs in as that person.|在 SMART 沙盒中选择一位示例患者，应用将以该患者身份登录。|Elija un paciente de ejemplo en el entorno SMART. La aplicación iniciará sesión como esa persona.|Choisissez un patient fictif dans l’environnement SMART. L’application se connectera à sa place.
Browse patients|浏览患者|Ver pacientes|Parcourir les patients
Back to the app|返回应用|Volver a la aplicación|Retour à l’application
The browser blocked the patient window. Allow popups for this site and try again.|浏览器阻止了患者窗口。请允许弹出窗口后重试。|El navegador bloqueó la ventana. Permita las ventanas emergentes.|Le navigateur a bloqué la fenêtre. Autorisez les fenêtres contextuelles.
Pick one patient, then use the browser's submit button.|选择一位患者，然后点击提交按钮。|Elija un paciente y pulse el botón de enviar.|Choisissez un patient, puis cliquez sur le bouton d’envoi.
No patient selected.|未选择患者。|No se seleccionó ningún paciente.|Aucun patient sélectionné.
Starting sign-in…|正在登录…|Iniciando sesión…|Connexion…`;
  var lang = "en";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  var col = ["en", "zh", "es", "fr"].indexOf(lang);
  var words = {};
  rows.trim().split("\n").forEach(function (r) { var c = r.split("|"); words[c[0]] = c[col]; });

  // Lines that mix fixed wording with values.
  function pick(zh, es, fr) { return [zh, es, fr][col - 1]; }
  function t(s) {
    if (Object.prototype.hasOwnProperty.call(words, s)) return words[s];
    var m;
    if ((m = s.match(/^Age (\d+)$/))) return pick("年龄 ", "Edad: ", "Âge : ") + m[1];
    if ((m = s.match(/^(.+?) Last record: (.+)\.$/))) return t(m[1]) + pick(" 最近记录：", " Último registro: ", " Dernier enregistrement : ") + m[2];
    if ((m = s.match(/^Not recorded (\(.+\))$/))) return t("Not recorded") + " " + m[1];
    if ((m = s.match(/^(.+): value not recorded(.*)$/))) return m[1] + ": " + t("Not recorded") + m[2];
    if ((m = s.match(/^(.+): (Up to date|Overdue|No record found|Not applicable|Could not check|Ask your care team)$/))) return t(m[1]) + ": " + t(m[2]);
    if ((m = s.match(/^Signing in as (.+)…$/))) return pick("正在登录：", "Iniciando sesión como ", "Connexion en tant que ") + m[1] + "…";
    return s;
  }
  function identity(s) {
    var g = { male: pick("男", "hombre", "homme"), female: pick("女", "mujer", "femme") };
    return s.split(" · ").map(function (p, i) {
      if (i === 1 && g[p]) return g[p];
      return p.replace(/^(\d+) years$/, "$1 " + pick("岁", "años", "ans"))
        .replace(/^(gender|birth date|age) not recorded$/, t("Not recorded"));
    }).join(" · ");
  }
  // Common condition names: English | 中文 | Español | Français
  var terms = {};
  `pathological fracture due to osteoporosis|骨质疏松导致的骨折|Fractura causada por osteoporosis|Fracture due à l’ostéoporose
cardiac arrest|心脏骤停|Paro cardíaco|Arrêt cardiaque
history of cardiac arrest|曾发生过心脏骤停|Antecedente de paro cardíaco|Antécédent d’arrêt cardiaque
streptococcal sore throat|链球菌性咽喉炎|Faringitis por estreptococo|Angine à streptocoque
fracture of forearm|前臂骨折|Fractura del antebrazo|Fracture de l’avant-bras
fracture of ankle|踝关节骨折|Fractura de tobillo|Fracture de la cheville
atrial fibrillation|心房颤动（一种心律不齐）|Fibrilación auricular (latido irregular)|Fibrillation auriculaire (rythme cardiaque irrégulier)
sinusitis|鼻窦炎|Sinusitis|Sinusite
seizure disorder|癫痫发作性疾病|Trastorno convulsivo|Trouble épileptique
history of single seizure|曾有一次癫痫发作|Antecedente de una sola convulsión|Antécédent d’une seule crise convulsive
rupture of appendix|阑尾破裂（阑尾穿孔）|Rotura del apéndice|Rupture de l’appendice
appendicitis|阑尾炎|Apendicitis|Appendicite
epilepsy|癫痫|Epilepsia|Épilepsie
alzheimer's disease|阿尔茨海默病（一种痴呆症）|Enfermedad de Alzheimer (un tipo de demencia)|Maladie d’Alzheimer (une forme de démence)
history of appendectomy|曾做过阑尾切除手术|Antecedente de extirpación del apéndice|Antécédent d’ablation de l’appendice
hypertension|高血压|Hipertensión|Hypertension
essential hypertension|原发性高血压|Hipertensión esencial|Hypertension essentielle
diabetes|糖尿病|Diabetes|Diabète
diabetes mellitus type 2|2型糖尿病|Diabetes tipo 2|Diabète de type 2
prediabetes|糖尿病前期|Prediabetes|Prédiabète
hyperlipidemia|高脂血症（血脂过高）|Hiperlipidemia (grasas altas en la sangre)|Hyperlipidémie (excès de graisses dans le sang)
body mass index 30+ - obesity|肥胖（体重指数30以上）|Obesidad (IMC de 30 o más)|Obésité (IMC de 30 ou plus)
anemia|贫血|Anemia|Anémie
asthma|哮喘|Asma|Asthme
coronary heart disease|冠心病|Enfermedad coronaria|Maladie coronarienne
stroke|中风|Accidente cerebrovascular|Accident vasculaire cérébral
chronic sinusitis|慢性鼻窦炎|Sinusitis crónica|Sinusite chronique
viral sinusitis|病毒性鼻窦炎|Sinusitis viral|Sinusite virale
acute bronchitis|急性支气管炎|Bronquitis aguda|Bronchite aiguë
acute viral pharyngitis|急性病毒性咽炎（嗓子发炎）|Faringitis viral aguda|Pharyngite virale aiguë
osteoarthritis of knee|膝骨关节炎|Artrosis de rodilla|Arthrose du genou
osteoporosis|骨质疏松症|Osteoporosis|Ostéoporose
polyp of colon|结肠息肉|Pólipo de colon|Polype du côlon`.split("\n").forEach(function (r) {
    var c = r.split("|"); terms[c[0]] = c[col];
  });
  // Shows the translation with the recorded English beside it. Unknown names stay as recorded.
  function term(s) {
    var found = terms[s.toLowerCase().replace(/ \((disorder|finding|situation)\)$/, "")];
    return found ? found + " (" + s + ")" : s;
  }

  function translate(node) {
    if (node.nodeType === 3) {
      var parent = node.parentNode;
      if (!parent || /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(parent.nodeName)) return;
      var s = node.nodeValue.replace(/\s+/g, " ").trim();
      var out = parent.id === "identity" ? identity(s)
        : parent.parentNode && parent.parentNode.id === "problems" ? term(t(s)) : t(s);
      if (s && out !== s) node.nodeValue = out;
    } else Array.from(node.childNodes).forEach(translate);
  }

  var menu = document.createElement("select");
  menu.setAttribute("aria-label", "Language / 语言 / Idioma / Langue");
  [["en", "English"], ["zh", "中文"], ["es", "Español"], ["fr", "Français"]].forEach(function (o) {
    menu.add(new Option(o[1], o[0], false, o[0] === lang));
  });
  menu.onchange = function () {
    try { localStorage.setItem("lang", menu.value); } catch (e) {}
    location.reload();
  };
  document.body.prepend(menu);

  if (col > 0) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    translate(document.body);
    new MutationObserver(function (changes) {
      changes.forEach(function (c) { c.addedNodes.forEach(translate); });
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
