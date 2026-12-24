export default function Rule({ className }: { className?: string }) {
  return <hr className={className ? `rule ${className}` : 'rule'} />
}
