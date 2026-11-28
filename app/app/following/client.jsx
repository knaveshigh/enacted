'use client';
import dynamic from 'next/dynamic';
import { DataGate } from '../../lib/data';

const View = dynamic(() => import('../../components/Following'), { ssr: false });

export default function Client() {
  return <DataGate><View /></DataGate>;
}
