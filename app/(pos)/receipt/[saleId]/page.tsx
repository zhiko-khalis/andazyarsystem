import { ReceiptView } from '@/features/receipt'

interface ReceiptPageProps {
  params: Promise<{ saleId: string }>
}

export default async function ReceiptPage({ params }: ReceiptPageProps) {
  const { saleId } = await params
  return <ReceiptView saleId={saleId} />
}

export function generateMetadata() {
  return {
    title: 'Receipt — Andazyar Phone',
  }
}
