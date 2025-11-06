import RecyclingOptions from '../RecyclingOptions'

export default function RecyclingOptionsExample() {
  return (
    <RecyclingOptions 
      onBack={() => console.log('Back clicked')} 
      onSelectOption={(id) => console.log('Option selected:', id)}
      materialType="plástico"
    />
  )
}
