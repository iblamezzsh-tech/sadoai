import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EcosystemDetail } from '@/components/ecosystem'
import { modules } from '@/lib/ecosystem'

export function generateStaticParams(){return modules.map(m=>({slug:m.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params
  const item=modules.find(m=>m.slug===slug)
  return item?{title:'Sado '+item.name,description:item.description}:{}
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params
  if(!modules.some(m=>m.slug===slug))notFound()
  return <EcosystemDetail slug={slug}/>
}
