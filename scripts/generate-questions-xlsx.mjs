import * as XLSX from 'xlsx'
import { writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const rows = [
  {
    id: 1,
    category: 'Endodontics',
    question: 'What is the potential advantage of using biomimetic restorations in elderly patients with worn teeth?',
    option1: 'Decreased risk of tooth fracture',
    option2: 'Reduced need for endodontic treatment',
    option3: 'Improved occlusal stability',
    option4: 'All of the above',
    correctIndex: 4,
  },

  {
    id: 2,
    category: 'Endodontics',
    question: 'What is a limitation of GIC restorations in elderly patients with high occlusal forces?',
    option1: 'Low strength',
    option2: 'Poor aesthetics',
    option3: 'High cost',
    option4: 'Difficulty in placement',
    correctIndex: 1,
  },
  {
    id: 3,
    category: 'Endodontics',
    question: 'What is a common change in enamel with aging?',
    option1: 'Increased thickness',
    option2: 'Decreased porosity',
    option3: 'Increased wear and tear',
    option4: 'Improved enamel quality',
    correctIndex: 3,
  },
  {
    id: 4,
    category: 'Endodontics',
    question: 'What is a common change in the pulp with aging?',
    option1: 'Increased pulp chamber size',
    option2: 'Decreased pulp chamber size',
    option3: 'Increased pulp vitality',
    option4: 'Decreased pulp sensitivity',
    correctIndex: 2,
  },
  {
    id: 5,
    category: 'Endodontics',
    question: 'Which of the following is a consequence of aging on the pulp-dentin complex?',
    option1: 'Increased reparative dentin formation',
    option2: 'Decreased dentin sensitivity',
    option3: 'Increased risk of pulp exposure',
    option4: 'All of the above',
    correctIndex: 4,
  },
  {
    id: 6,
    category: 'Endodontics',
    question: 'What is a common cause of xerostomia in elderly patients?',
    option1: 'Increased saliva flow',
    option2: 'Medication side effect',
    option3: 'Improved oral hygiene',
    option4: 'Reduced risk of caries',
    correctIndex: 2,
  },
  {
    id: 7,
    category: 'Endodontics',
    question: 'What is a common type of caries associated with xerostomia?',
    option1: 'Coronal caries',
    option2: 'Root caries',
    option3: 'Pit and fissure caries',
    option4: 'Interproximal caries',
    correctIndex: 2,
  },
  {
    id: 8,
    category: 'Endodontics',
    question: 'What is a common radiographic finding in elderly patients that may affect endodontic treatment?',
    option1: 'Increased pulp chamber size',
    option2: 'Narrowed canals',
    option3: 'Increased bone density',
    option4: 'Decreased apical foramen size',
    correctIndex: 2,
  },
  {
    id: 9,
    category: 'Endodontics',
    question: 'Which of the following is a complication of endodontic treatment in elderly patients?',
    option1: 'Fracture of the root',
    option2: 'Perforation of the root',
    option3: 'Instrument separation',
    option4: 'All of the above',
    correctIndex: 4,
  },
  {
    id: 10,
    category: 'Endodontics',
    question: 'Which of the following factors contributes to an increased risk of dental caries in the elderly population?',
    option1: 'Decreased salivary flow',
    option2: 'Increased sugar intake',
    option3: 'Decreased flouride exposure',
    option4: 'Loss of attachment of the gingiva',
    correctIndex: 4,
  },
]

const sheet = XLSX.utils.json_to_sheet(rows)
const workbook = XLSX.utils.book_new()
XLSX.utils.book_append_sheet(workbook, sheet, 'Questions')

const outputPath = join(__dirname, '..', 'public', 'questions.xlsx')
writeFileSync(outputPath, XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' }))
console.log(`Wrote ${outputPath}`)
