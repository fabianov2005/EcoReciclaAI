import MaterialResult from '../MaterialResult'
import bottleImage from '@assets/generated_images/Plastic_bottle_recycling_step_4b2b0557.png'

export default function MaterialResultExample() {
  return (
    <MaterialResult 
      onBack={() => console.log('Back clicked')} 
      onViewOptions={() => console.log('View options clicked')}
      imageUrl={bottleImage}
      materialType="plastic"
    />
  )
}
