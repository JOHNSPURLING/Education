# Episode 1 research: the Lombard effect

## How the sources were checked

Checked on 2 January 2027 through search results showing abstracts and extracts. The publishers' pages were blocked by this workspace's network settings, so **no full paper has been read**. The script only makes claims the abstracts or extracts support. Items marked † rest on a secondary source and should be checked against the full paper before publishing.

## What the script claims, and how strong it is

| Claim | Kind | Strength | Source |
|---|---|---|---|
| People raise their voices in noise, largely involuntarily | Established finding | Strong | 3, 4, 13 |
| Lombard noticed it around 1909 and published in 1911; it was used to detect feigned deafness | History | Good; secondary sources † | 1, 2 |
| It is partly automatic and partly to be understood | Researchers' conclusion | Good; the balance is debated | 4 |
| About 0.2 dB of voice per dB of noise in primary-age children | Single estimate | Limited † | 5, 6 |
| Some adult studies find more than twice that (0.5 or more) | Research range | Good | 7, 16 |
| Lessons in English secondary schools averaged about 64 dB | Survey finding | Good | 8 |
| 70 dB harmed reading performance at all ages tested (11 to 16); 64 dB effects seen only in older pupils | Experiment, 976 pupils | Good | 9 |
| Babble affected primary pupils with SEN more | Experiment | Good; primary, not secondary | 10 |
| Larger effects for hearing loss and second-language students | Review of 14 papers | Good | 11 |
| Teachers' voices mostly follow the Lombard pattern | Field recording | Good; sample size not confirmed † | 12 |
| Instructions alone had little influence; visual feedback worked and lasted after removal | Laboratory experiments | Good, but not in classrooms | 13 |
| A noise light cut the average by 1.4 dBA; time above 70 dBA fell from 33% to 24% | Small classroom study | Limited: three classes, grades 1 to 3, one school | 14 |
| Lesson noise was related to the empty room's noise | Survey finding | Good; a link, not proof of cause | 8 |
| Consistency is one of six EEF recommendations | Guidance | Good | 15 |

## What is ours, not research

- **Simulation figures** (64, 68, 72 and 64.5 dB): outputs of `simulation/noise_model.py`, labelled “illustrative model” on screen. The closeness of 64 dB to the survey average is a coincidence of our assumptions and must not be presented as confirmation.
- **Hypothesis:** rising noise makes extra conversations feel safer, so more people join in. The script says so.
- **Inference:** a teacher talking over pupils adds to the noise they compete with. It follows from the mechanism; no study found tests it directly.
- **The four strategies:** sensible applications. Only visual feedback has direct classroom evidence here.

## Decisions and disagreements

- **Claim removed.** An early draft said children are more prone to the effect than adults. Whitlock and Dodd (2008) say so, but an extract from Whitlock's 2012 paper points the other way. The script no longer compares them in that direction.
- **The effect levels off.** It cannot alone explain noise that keeps climbing. The script says this openly.
- **Gap.** We found no measured figure for secondary-age pupils.

## Sources

1. Lombard, É. (1911). Le signe de l'élévation de la voix. *Annales des Maladies de l'Oreille et du Larynx*, 37, 101–119. Background: [Étienne Lombard](https://en.wikipedia.org/wiki/%C3%89tienne_Lombard)
2. Lane, H. and Tranel, B. (1971). [The Lombard sign and the role of hearing in speech](https://pubs.asha.org/doi/epdf/10.1044/jshr.1404.677). *Journal of Speech and Hearing Research*.
3. Brumm, H. and Zollinger, S. A. (2011). The evolution of the Lombard effect: 100 years of psychoacoustic research. *Behaviour*, 148. Overview: [Lombard effect](https://en.wikipedia.org/wiki/Lombard_effect)
4. Garnier, M., Henrich, N. and Dubois, D. (2010). [Influence of sound immersion and communicative interaction on the Lombard effect](https://pubs.asha.org/doi/10.1044/1092-4388(2009/08-0138)). *Journal of Speech, Language, and Hearing Research*.
5. Whitlock, J. and Dodd, G. (2008). [Speech intelligibility in classrooms: specific acoustical needs for primary school children](https://doi.org/10.1260/135101008784050223). *Building Acoustics*, 15(1), 35–47.
6. Whitlock, J. (2012). [Understanding the Lombard effect](https://www.acoustics.org.nz/sites/www.acoustics.org.nz/files/journal/pdfs/Whitlock,_J_NZA2012.pdf). *New Zealand Acoustics*, 25(2).
7. Rindel, J. H. (2012). [Noise in eating establishments](https://odeon.dk/pdf/BNAM%202012%20-%20Noise%20in%20eating%20establishments.pdf). Model of busy rooms; slope 0.5 dB per dB.
8. Shield, B. et al. (2015). [A survey of acoustic conditions and noise levels in secondary school classrooms in England](https://salford-repository.worktribe.com/output/1477966/a-survey-of-acoustic-conditions-and-noise-levels-in-secondary-school-classrooms-in-england). *Journal of the Acoustical Society of America*, 137(1), 177–188.
9. Connolly, D. et al. (2019). [The effects of classroom noise on the reading comprehension of adolescents](https://doi.org/10.1121/1.5087126). *Journal of the Acoustical Society of America*, 145(1), 372–381.
10. Dockrell, J. and Shield, B. (2006). [Acoustical barriers in classrooms](https://doi.org/10.1080/01411920600635494). *British Educational Research Journal*, 32(3), 509–525.
11. Mealings, K. and Buchholz, J. (2024). [The effect of classroom acoustics and noise on high school students' listening, learning and well-being: a scoping review](https://doi.org/10.1108/F-06-2023-0049). *Facilities*, 42(5/6), 485–503.
12. Nusseck, M. et al. (2022). [Vocal behavior of teachers reading with raised voice in a noisy environment](https://pmc.ncbi.nlm.nih.gov/articles/PMC9331438/).
13. Pick, H. L. et al. (1989). [Inhibiting the Lombard effect](https://pubmed.ncbi.nlm.nih.gov/2926004/). *Journal of the Acoustical Society of America*, 85(2), 894–900.
14. Van Tonder, J. et al. (2015). [Effect of visual feedback on classroom noise levels](https://sajce.co.za/index.php/sajce/article/view/265). *South African Journal of Childhood Education*, 5(3).
15. Education Endowment Foundation (2019). [Improving behaviour in schools](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/behaviour).
16. Cipriano et al. (2017). [Simulated-classroom study reporting 0.5 to 0.7 dB per dB](https://labs.utdallas.edu/speech-production-lab/files/2021/06/classroomnoise.pdf).
