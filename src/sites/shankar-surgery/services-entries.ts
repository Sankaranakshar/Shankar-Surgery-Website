// The Services lookup: one entry per condition or operation a patient may be told about.
// Each entry says what the problem is ("what") and what the operation does ("done"), in plain words.
// Keyed by the `slug` of the line in services-overview.ts that the entry belongs under.
// `also` holds everyday words people may search for; it is searched but never shown.
// Rules: no outcome figures, no praise words, no promises. Operation names come from Dr Sriram's 2026 biography
// (repeats merged). The wording is Claude's plain-language writing and is NOT yet reviewed by Dr Sriram (see STATUS.md).
export interface Entry { name: string; slug: string; what: string; done: string; also?: string }
// `slug` is the file name of the in-depth article for this entry (content/articles/<slug>.md). The Know more button
// shows only once that article is published, so a planned article never leaves a dead button (see ARTICLE-PLAN.md).

export const serviceEntries: Record<string, Entry[]> = {
  'coronary-bypass': [
    {
      name: 'Coronary artery bypass surgery',
      slug: 'coronary-artery-bypass-surgery',
      what: 'The coronary arteries, which feed the heart muscle, are narrowed or blocked. This can cause chest pain or a heart attack.',
      done: 'New routes are made around the blocked sections, using blood vessels taken from elsewhere in the body. We prefer arteries for these grafts. The operation is done on a beating heart.',
      also: 'bypass CABG blocked arteries angina heart attack off-pump',
    },
  ],

  'heart-valve-surgery': [
    {
      name: 'Mitral valve repair or replacement',
      slug: 'mitral-valve-repair-or-replacement',
      what: 'The mitral valve, between the two left chambers of the heart, leaks or does not open fully.',
      done: 'The valve is repaired where possible. If it cannot be repaired, it is replaced with an artificial valve.',
      also: 'leaky valve mitral regurgitation',
    },
    {
      name: 'Mitral stenosis repair',
      slug: 'mitral-stenosis-repair',
      what: 'The mitral valve is narrowed (stenosis), so blood cannot flow through it easily.',
      done: 'The narrowed valve is opened or repaired. If it is too damaged for that, it is replaced.',
    },
    {
      name: 'Mitral valve prolapse repair',
      slug: 'mitral-valve-prolapse-repair',
      what: 'The flaps of the mitral valve bulge backwards (prolapse), so the valve leaks.',
      done: 'The leaking flaps are repaired so that the valve closes properly.',
      also: 'leaky valve mitral regurgitation',
    },
    {
      name: 'Aortic valve repair or replacement',
      slug: 'aortic-valve-repair-or-replacement',
      what: 'The aortic valve, the outlet from the heart to the main artery (the aorta), is narrowed or leaks.',
      done: 'The valve is repaired where possible. Otherwise it is replaced with an artificial valve.',
      also: 'aortic stenosis aortic regurgitation',
    },
    {
      name: 'Bicuspid aortic valve repair',
      slug: 'bicuspid-aortic-valve-repair',
      what: 'The aortic valve has two flaps instead of the usual three. Over time it can narrow or leak.',
      done: 'The valve is repaired so that it opens and closes properly.',
    },
    {
      name: 'Tricuspid valve repair or replacement',
      slug: 'tricuspid-valve-repair-or-replacement',
      what: 'The tricuspid valve, between the two right chambers of the heart, leaks or is narrowed.',
      done: 'The valve is repaired or replaced.',
    },
    {
      name: 'Pulmonary valve implantation',
      slug: 'pulmonary-valve-implantation',
      what: 'The pulmonary valve, between the right side of the heart and the lungs, leaks or is narrowed.',
      done: 'A new valve is placed.',
    },
    {
      name: 'Ross procedure',
      slug: 'ross-procedure',
      what: 'The aortic valve is diseased.',
      done: 'The patient’s own pulmonary valve is moved into the aortic position. A replacement valve is placed where the pulmonary valve was.',
    },
  ],

  'aortic-surgery': [
    {
      name: 'Aortic aneurysm surgery, chest or abdomen',
      slug: 'aortic-aneurysm-surgery',
      what: 'A section of the aorta, the main artery from the heart to the body, has widened (an aneurysm). A widened section can tear.',
      done: 'The widened section is replaced with a tube graft.',
      also: 'aneurysm thoracic abdominal AAA',
    },
    {
      name: 'Valve sparing aortic root repair',
      slug: 'valve-sparing-aortic-root-repair',
      what: 'The part of the aorta next to the heart (the root) is enlarged, but the patient’s own aortic valve can be kept.',
      done: 'The enlarged root is replaced and the patient’s own valve is kept, where that is suitable.',
    },
    {
      name: 'Acute type 1 aortic dissection',
      slug: 'acute-type-1-aortic-dissection',
      what: 'The inner layer of the aorta tears suddenly and blood flows into the wall. Type 1 starts in the part of the aorta nearest the heart and extends beyond it. Sudden severe chest or back pain needs emergency care: call 995.',
      done: 'Emergency surgery replaces the torn section of the aorta.',
      also: 'tear emergency chest pain back pain',
    },
    {
      name: 'Marfan syndrome repair',
      slug: 'marfan-syndrome-aortic-repair',
      what: 'Marfan syndrome is an inherited condition that can weaken the wall of the aorta and widen the aortic root.',
      done: 'The widened part of the aorta is repaired or replaced.',
    },
    {
      name: 'Repeat (redo) aortic surgery',
      slug: 'redo-aortic-surgery',
      what: 'A further operation on the aorta, in a patient who has had aortic surgery before.',
      done: 'It is planned with care, because scar tissue from the first operation makes the operation more complex.',
      also: 'redo second operation',
    },
  ],

  'thoracic-surgery': [
    {
      name: 'Lung cancer and lung disease surgery',
      slug: 'lung-cancer-and-lung-disease-surgery',
      what: 'A tumour or other disease in the lung.',
      done: 'The diseased part of the lung is removed. We prefer a less invasive approach where it is suitable.',
      also: 'lung tumour lobectomy',
    },
    {
      name: 'Tumours in the centre of the chest (mediastinal tumours)',
      slug: 'mediastinal-tumour-surgery',
      what: 'The mediastinum is the space in the middle of the chest, between the lungs. It holds the heart and the windpipe. A tumour can grow there.',
      done: 'The tumour is removed by surgery, with a less invasive approach where it is suitable.',
    },
    {
      name: 'Lung failure: ECMO',
      slug: 'ecmo-for-lung-failure',
      what: 'The lungs cannot take in enough oxygen on their own.',
      done: 'ECMO is a machine outside the body that supports breathing while the lung recovers.',
      also: 'respiratory failure ventilator ECMO',
    },
    {
      name: 'Chest wall defects',
      slug: 'chest-wall-defects-in-adults',
      what: 'The bones and cartilage of the chest wall have not formed in the usual way, or have been damaged.',
      done: 'Surgery repairs or reshapes the chest wall.',
      also: 'pectus funnel chest',
    },
  ],

  'childrens-heart-surgery': [
    {
      name: 'Patent ductus arteriosus (PDA) ligation and division',
      slug: 'patent-ductus-arteriosus-ligation',
      what: 'Before birth, a blood vessel called the ductus arteriosus joins the aorta and the lung artery. It normally closes after birth. If it stays open (patent), extra blood flows to the lungs.',
      done: 'The vessel is tied off and divided, so that it is closed.',
      also: 'PDA ductus',
    },
    {
      name: 'Coarctation of the aorta repair',
      slug: 'coarctation-of-the-aorta-repair',
      what: 'A section of the aorta is narrowed. Less blood reaches the lower body, and blood pressure in the arms is higher.',
      done: 'The narrowed section is removed or widened.',
      also: 'narrow aorta coarctation',
    },
    {
      name: 'Interrupted aortic arch repair',
      slug: 'interrupted-aortic-arch-repair',
      what: 'Part of the curve of the aorta (the aortic arch) is missing, so the aorta is not continuous.',
      done: 'The separated parts are joined, so that blood can reach the body.',
    },
    {
      name: 'Double aortic arch repair',
      slug: 'double-aortic-arch-repair',
      what: 'Two aortic arches form a ring around the windpipe and the food pipe. The ring can press on them and cause breathing or swallowing problems.',
      done: 'One of the arches is divided, to free the windpipe and the food pipe.',
      also: 'vascular ring',
    },
    {
      name: 'Vascular ring repair',
      slug: 'vascular-ring-repair',
      what: 'Blood vessels near the heart form a ring around the windpipe and the food pipe, and press on them. A double aortic arch is one kind.',
      done: 'The ring is divided by surgery, to free the windpipe and the food pipe.',
    },
    {
      name: 'Aortopulmonary window repair',
      slug: 'aortopulmonary-window-repair',
      what: 'There is an opening between the aorta and the lung artery, so blood passes between the two.',
      done: 'The opening is closed.',
    },
    {
      name: 'Tetralogy of Fallot repair',
      slug: 'tetralogy-of-fallot-repair',
      what: 'A combination of four heart defects: a hole between the lower chambers, a narrowed outlet to the lungs, a thickened right ventricle, and an aorta placed over the hole. Babies can look blue.',
      done: 'The hole is closed and the narrowed outlet to the lungs is widened.',
      also: 'blue baby TOF',
    },
    {
      name: 'Pulmonary atresia repair',
      slug: 'pulmonary-atresia-repair',
      what: 'The pulmonary valve has not formed, so blood cannot flow from the heart to the lungs in the usual way.',
      done: 'Surgery opens, or creates, a route for blood to reach the lungs.',
      also: 'blue baby',
    },
    {
      name: 'Pulmonary stenosis repair',
      slug: 'pulmonary-stenosis-repair',
      what: 'The pulmonary valve, or the area around it, is narrowed. This makes it harder for blood to reach the lungs.',
      done: 'The narrowed part is widened.',
    },
    {
      name: 'Absent pulmonary valve repair',
      slug: 'absent-pulmonary-valve-repair',
      what: 'The pulmonary valve is missing or poorly formed. It leaks, and the lung arteries can widen and press on the airways.',
      done: 'The heart is repaired and the lung arteries are dealt with, so that blood flows properly and the airways are relieved.',
    },
    {
      name: 'Truncus arteriosus repair',
      slug: 'truncus-arteriosus-repair',
      what: 'One large blood vessel leaves the heart, instead of two (the aorta and the lung artery). There is usually a hole between the lower chambers as well.',
      done: 'The lung arteries are separated from the large vessel, the hole is closed, and a connection is made between the right ventricle and the lung arteries.',
    },
    {
      name: 'Transposition of the great arteries repair (arterial switch)',
      slug: 'transposition-of-the-great-arteries-repair',
      what: 'The aorta and the lung artery come from the wrong chambers of the heart, so oxygen-rich blood does not reach the body well.',
      done: 'In the arterial switch (Jatene) operation, the two arteries and the coronary arteries are moved to their correct positions.',
      also: 'TGA Jatene blue baby transposition',
    },
    {
      name: 'Nikaidoh procedure',
      slug: 'nikaidoh-procedure',
      what: 'A rare combination of defects. The aorta comes from the wrong chamber, there is a hole between the lower chambers, and the outlet to the lungs is blocked.',
      done: 'The aorta is moved to the left ventricle, the hole is closed and the outlet to the lungs is rebuilt.',
      also: 'blue baby',
    },
    {
      name: 'Double-outlet right ventricle repair',
      slug: 'double-outlet-right-ventricle-repair',
      what: 'Both the aorta and the lung artery come mainly from the right ventricle. There is usually a hole between the lower chambers.',
      done: 'Blood from the left ventricle is directed into the aorta. The outlet to the lungs is rebuilt where needed.',
      also: 'DORV',
    },
    {
      name: 'Total anomalous pulmonary venous repair',
      slug: 'total-anomalous-pulmonary-venous-repair',
      what: 'The veins that bring blood from the lungs connect to the wrong place, not to the left upper chamber.',
      done: 'The veins are reconnected to the left upper chamber.',
      also: 'TAPVC TAPVR',
    },
    {
      name: 'Partial anomalous pulmonary venous repair',
      slug: 'partial-anomalous-pulmonary-venous-repair',
      what: 'Some of the veins that bring blood from the lungs connect to the wrong place.',
      done: 'The veins are reconnected to the left upper chamber.',
      also: 'PAPVC PAPVR',
    },
    {
      name: 'Atrioventricular septal defect repair, complete',
      slug: 'complete-atrioventricular-septal-defect-repair',
      what: 'A large hole in the centre of the heart, involving both the upper and the lower chambers, with one shared valve between them. It is seen more often in children with Down syndrome.',
      done: 'The holes are closed with patches and the shared valve is divided into two valves.',
      also: 'AVSD AV canal endocardial cushion defect Down syndrome',
    },
    {
      name: 'Atrioventricular septal defect repair, partial',
      slug: 'partial-atrioventricular-septal-defect-repair',
      what: 'A hole between the upper chambers, next to the valves. The mitral valve often has a cleft, which makes it leak.',
      done: 'The hole is closed with a patch and the valve is repaired.',
      also: 'AVSD ostium primum endocardial cushion defect',
    },
    {
      name: 'Ebstein’s anomaly repair',
      slug: 'ebsteins-anomaly-repair',
      what: 'The tricuspid valve sits too low in the right ventricle and leaks. The right side of the heart can be enlarged.',
      done: 'The valve is repaired or replaced, and other defects are closed.',
    },
    {
      name: 'Anomalous left coronary artery reimplantation',
      slug: 'anomalous-left-coronary-artery-reimplantation',
      what: 'The left coronary artery comes from the lung artery instead of the aorta, so the heart muscle does not get enough oxygen-rich blood.',
      done: 'The artery is moved back to the aorta.',
      also: 'ALCAPA',
    },
    {
      name: 'Coronary artery fistula repair',
      slug: 'coronary-artery-fistula-repair',
      what: 'A coronary artery has an abnormal connection to another part of the heart or to a blood vessel.',
      done: 'The abnormal connection is closed.',
    },
    {
      name: 'Aortic stenosis repair, valvular',
      slug: 'valvular-aortic-stenosis-repair',
      what: 'The aortic valve is narrowed from birth, so it is harder for the heart to pump blood to the body.',
      done: 'The valve is opened or repaired.',
    },
    {
      name: 'Aortic stenosis repair, supravalvular',
      slug: 'supravalvular-aortic-stenosis-repair',
      what: 'The aorta is narrowed just above the aortic valve.',
      done: 'The narrowed section is widened with a patch.',
    },
    {
      name: 'Single ventricle repair',
      slug: 'single-ventricle-repair',
      what: 'One of the two lower chambers is too small or underdeveloped to do its work, so the heart has to manage with one working ventricle. Tricuspid atresia, double-inlet left ventricle and hypoplastic left heart are examples.',
      done: 'Care usually involves a series of operations, such as a shunt, the Norwood procedure and the Fontan operation, so that the one working ventricle supplies the body.',
      also: 'hypoplastic left heart HLHS tricuspid atresia double inlet left ventricle univentricular',
    },
    {
      name: 'Blalock-Taussig shunt',
      slug: 'blalock-taussig-shunt',
      what: 'Too little blood reaches the lungs to pick up oxygen.',
      done: 'A small tube is placed between an artery and a lung artery, to increase the blood flow to the lungs.',
      also: 'blue baby shunt',
    },
    {
      name: 'Norwood procedure',
      slug: 'norwood-procedure',
      what: 'In hypoplastic left heart syndrome, the left side of the heart is too small to supply the body.',
      done: 'The aorta is rebuilt so that the right ventricle supplies the body, and the lungs are supplied through a shunt.',
      also: 'HLHS hypoplastic left heart',
    },
    {
      name: 'Sano modification of the Norwood procedure',
      slug: 'sano-modification-of-the-norwood-procedure',
      what: 'This is a variation of the Norwood procedure, for hypoplastic left heart syndrome.',
      done: 'The lungs are supplied through a tube from the right ventricle, instead of a shunt from an artery.',
      also: 'HLHS hypoplastic left heart',
    },
    {
      name: 'Damus-Kaye-Stansel procedure',
      slug: 'damus-kaye-stansel-procedure',
      what: 'In some children with one working ventricle, the aorta is small or blocked.',
      done: 'The aorta and the lung artery are joined, so that the working ventricle can supply the body.',
      also: 'DKS',
    },
    {
      name: 'Fontan operation',
      slug: 'fontan-operation',
      what: 'The heart has one working ventricle.',
      done: 'Blood from the body is directed straight to the lungs, without passing through the heart. It is usually the last operation in the series for a single ventricle.',
    },
  ],

  'hole-in-the-heart': [
    {
      name: 'Atrial septal defect (ASD) repair',
      slug: 'atrial-septal-defect-repair',
      what: 'A hole between the two upper chambers of the heart. It can be found in childhood or later in life.',
      done: 'The hole is closed, using a less invasive approach.',
      also: 'ASD hole in the heart atrial septum',
    },
    {
      name: 'Ventricular septal defect (VSD) repair',
      slug: 'ventricular-septal-defect-repair',
      what: 'A hole between the two lower chambers of the heart. It can be found in childhood or later in life.',
      done: 'The hole is closed, using a less invasive approach.',
      also: 'VSD hole in the heart ventricular septum',
    },
  ],

  'childrens-lung-and-chest': [
    {
      name: 'Chest wall defects in children',
      slug: 'chest-wall-defects-in-children',
      what: 'The bones and cartilage of the chest wall have not formed in the usual way.',
      done: 'Surgery repairs or reshapes the chest wall.',
      also: 'pectus funnel chest',
    },
    {
      name: 'Windpipe (tracheal) stenosis',
      slug: 'tracheal-stenosis-in-children',
      what: 'The windpipe is narrowed, which makes breathing harder.',
      done: 'The narrowed part of the windpipe is widened or removed.',
      also: 'trachea airway narrow',
    },
    {
      name: 'Tracheomalacia',
      slug: 'tracheomalacia',
      what: 'The wall of the windpipe is soft and can collapse, which can cause noisy breathing.',
      done: 'Surgery supports the windpipe so that it stays open.',
      also: 'trachea airway floppy',
    },
    {
      name: 'Lung malformations present from birth',
      slug: 'congenital-lung-malformations',
      what: 'Part of the lung has formed abnormally before birth.',
      done: 'The abnormal part of the lung is removed.',
      also: 'congenital lung CPAM cyst',
    },
  ],
};
