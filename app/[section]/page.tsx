import { notFound } from 'next/navigation'
import { Site } from '@/components/site'
import { sections } from '@/lib/copy'
const routes=['home',...sections,'settings','privacy'] as const
export function generateStaticParams(){return routes.filter(x=>x!=='home').map(section=>({section}))}
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!routes.some(r=>r===section))notFound();return <Site page={section}/>}
