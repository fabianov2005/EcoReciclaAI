import TutorialView from '../TutorialView'

export default function TutorialViewExample() {
  return (
    <TutorialView 
      onBack={() => console.log('Back clicked')}
      tutorialTitle="Coleta Seletiva - Plástico"
    />
  )
}
