import ScanInterface from '../ScanInterface'

export default function ScanInterfaceExample() {
  return (
    <ScanInterface 
      onBack={() => console.log('Back clicked')} 
      onImageCapture={(data) => console.log('Image captured', data)}
    />
  )
}
