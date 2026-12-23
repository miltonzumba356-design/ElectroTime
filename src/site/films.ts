export type Film = { id: string; title: string; text: string; length: string }

export const films: Film[] = [
  { id: 'pessoas', title: 'Conheça o ElectroTime', text: 'O sistema completo, do escritório à obra, em pouco mais de um minuto.', length: '1:06' },
  { id: 'desktop', title: 'Do cadastro à presença', text: 'Uma colaboradora nova é criada, enviada ao leitor e marca o ponto.', length: '0:44' },
  { id: 'geofencing', title: 'Ponto fora do escritório', text: 'Defina a zona no mapa e autorize quem marca fora dela.', length: '0:48' },
  { id: 'primavera', title: 'Ligação ao Primavera', text: 'Colaboradores e férias entram. As faltas do mês saem.', length: '0:51' },
  { id: 'salarios', title: 'Salários e recibos', text: 'Processe a folha e entregue o recibo no telemóvel.', length: '0:54' },
]
