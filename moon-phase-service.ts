// lib/moon-phase-service.ts

import { format } from 'date-fns'

const USNO_API_BASE = 'https://aa.usno.navy.mil/api/moon/phases/date'

interface MoonPhaseData {
  phasedata: {
    phase: string;
    date: string;
    time: string;
    isdst: boolean;
  }[];
  error?: boolean;
  apiversion: string;
}

/**
 * Busca a próxima fase da lua a partir da data atual.
 * @param date A data para iniciar a busca (formato YYYY-MM-DD).
 * @returns Um objeto com a próxima fase e a data.
 */
export async function getNextMoonPhase(date: Date = new Date()): Promise<{ phase: string, date: string } | null> {
  const formattedDate = format(date, 'yyyy-MM-dd')
  
  try {
    // A API 'date' retorna as 4 fases principais mais próximas da data fornecida.
    const url = `${USNO_API_BASE}?date=${formattedDate}&nump=1`
    const res = await fetch(url, { next: { revalidate: 3600 } }) // Revalida a cada hora
    
    if (!res.ok) {
      console.error(`USNO API returned status: ${res.status}`)
      return null
    }
    
    const data: MoonPhaseData = await res.json()
    
    if (data.error || !data.phasedata || data.phasedata.length === 0) {
      console.error('USNO API returned an error or no phase data:', data)
      return null
    }
    
    // A API retorna a fase mais próxima.
    const nextPhase = data.phasedata[0]
    
    return {
      phase: nextPhase.phase,
      date: nextPhase.date,
    }
    
  } catch (error) {
    console.error('Error fetching moon phase:', error)
    return null
  }
}

/**
 * Mapeia o nome da fase para um emoji.
 * @param phase O nome da fase da lua.
 * @returns O emoji correspondente.
 */
export function getMoonPhaseEmoji(phase: string): string {
  switch (phase) {
    case 'New Moon':
      return '🌑'
    case 'First Quarter':
      return '🌓'
    case 'Full Moon':
      return '🌕'
    case 'Last Quarter':
      return '🌗'
    default:
      return '🌙'
  }
}

/**
 * Retorna uma descrição da energia da fase da lua.
 * @param phase O nome da fase da lua.
 * @returns Uma descrição da energia.
 */
export function getMoonPhaseEnergy(phase: string): string {
  switch (phase) {
    case 'New Moon':
      return 'Início, intenção, novos começos. O momento ideal para plantar sementes.'
    case 'First Quarter':
      return 'Ação, superação de desafios, energia para avançar. O momento de nutrir o que foi plantado.'
    case 'Full Moon':
      return 'Poder, manifestação, colheita, liberação. O ápice da energia lunar.'
    case 'Last Quarter':
      return 'Reflexão, liberação, desapego. O momento de limpar o caminho para o próximo ciclo.'
    default:
      return 'Energia de transição. Foco na observação e no equilíbrio.'
  }
}
