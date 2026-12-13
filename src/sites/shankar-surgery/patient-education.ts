// Patient education: how the articles are grouped on /patient-education, and which one is the "start here" article.
// Each article's file says which group it belongs to (topic: ...). A group with no published article is not shown.
export const topics = [
  { id: 'journey', heading: 'Your visit and your care', blurb: 'Getting ready, what happens at each step, and what to expect afterwards.' },
  { id: 'approach', heading: 'How we operate', blurb: 'The ways we reach the heart, and how the choice is made.' },
  { id: 'conditions', heading: 'Conditions we treat', blurb: 'Plain explanations of heart, lung and blood vessel conditions.' },
  { id: 'clinic', heading: 'From the clinic', blurb: 'Notes from Dr Sriram.' },
] as const;
export type TopicId = (typeof topics)[number]['id'];

// The article shown in the "Start here" panel at the top, once it is published.
export const startHere = 'your-heart-surgery-journey';

// The "conditions" articles are far too many for one list, so they are split by body area and age on /patient-education.
// Each article is listed under the first group that names it. An article that no group names still appears, under "More conditions".
export const conditionGroups = [
  { id: 'adult-valves', audience: 'adults', heading: 'Heart valves in adults', blurb: 'Repair or replacement of the mitral, aortic, tricuspid and pulmonary valves.',
    slugs: ['heart-valve-disease-repair-or-replacement', 'mitral-valve-repair-or-replacement', 'mitral-stenosis-repair', 'mitral-valve-prolapse-repair', 'aortic-valve-repair-or-replacement', 'bicuspid-aortic-valve-repair', 'tricuspid-valve-repair-or-replacement', 'pulmonary-valve-implantation', 'ross-procedure'] },
  { id: 'adult-coronary-aorta', audience: 'adults', heading: 'Coronary arteries and the aorta in adults', blurb: 'Bypass surgery, aneurysms, aortic dissection and repeat aortic operations.',
    slugs: ['coronary-heart-disease-and-bypass-surgery', 'coronary-artery-bypass-surgery', 'aortic-aneurysm-what-it-is-and-how-it-is-treated', 'aortic-aneurysm-surgery', 'valve-sparing-aortic-root-repair', 'marfan-syndrome-aortic-repair', 'redo-aortic-surgery', 'acute-type-1-aortic-dissection'] },
  { id: 'adult-lung-chest', audience: 'adults', heading: 'Lung and chest in adults', blurb: 'Lung disease and tumours, chest wall defects and ECMO for lung failure.',
    slugs: ['lung-and-chest-conditions-in-adults-and-children', 'lung-cancer-and-lung-disease-surgery', 'mediastinal-tumour-surgery', 'ecmo-for-lung-failure', 'chest-wall-defects-in-adults'] },
  { id: 'child-holes-vessels', audience: 'children', heading: 'Holes and blood vessel conditions in children', blurb: 'Holes in the heart, and problems with the aorta and the veins and arteries near the heart.',
    slugs: ['heart-conditions-from-birth-including-holes-in-the-heart', 'hole-in-the-heart-asd-and-vsd', 'atrial-septal-defect-repair', 'ventricular-septal-defect-repair', 'complete-atrioventricular-septal-defect-repair', 'partial-atrioventricular-septal-defect-repair', 'patent-ductus-arteriosus-ligation', 'coarctation-of-the-aorta-repair', 'interrupted-aortic-arch-repair', 'double-aortic-arch-repair', 'vascular-ring-repair', 'aortopulmonary-window-repair', 'total-anomalous-pulmonary-venous-repair', 'partial-anomalous-pulmonary-venous-repair', 'anomalous-left-coronary-artery-reimplantation', 'coronary-artery-fistula-repair'] },
  { id: 'child-valves-complex', audience: 'children', heading: 'Valve and complex heart conditions in children', blurb: 'Defects of the valves and of how the heart is connected, present from birth.',
    slugs: ['tetralogy-of-fallot-repair', 'pulmonary-stenosis-repair', 'pulmonary-atresia-repair', 'absent-pulmonary-valve-repair', 'truncus-arteriosus-repair', 'transposition-of-the-great-arteries-repair', 'double-outlet-right-ventricle-repair', 'valvular-aortic-stenosis-repair', 'supravalvular-aortic-stenosis-repair', 'ebsteins-anomaly-repair', 'nikaidoh-procedure'] },
  { id: 'child-single-ventricle', audience: 'children', heading: 'Single ventricle care in children', blurb: 'The series of operations for a heart with one working ventricle.',
    slugs: ['single-ventricle-repair', 'blalock-taussig-shunt', 'norwood-procedure', 'sano-modification-of-the-norwood-procedure', 'damus-kaye-stansel-procedure', 'fontan-operation'] },
  { id: 'child-lung-chest', audience: 'children', heading: 'Lung, windpipe and chest in children', blurb: 'Chest wall defects, windpipe problems and lung conditions present from birth.',
    slugs: ['lung-and-chest-conditions-in-children', 'chest-wall-defects-in-children', 'tracheal-stenosis-in-children', 'tracheomalacia', 'congenital-lung-malformations'] },
] as const;
