import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/useStore';
import { SimulationRunner } from '../features/simulation/SimulationRunner';
import { Button } from '../components/ui';
import styles from './SimulacaoAtualPage.module.css';

export function SimulacaoAtualPage() {
  const navigate = useNavigate();
  const { status } = useAppSelector((s) => s.simulation);

  if (status === 'idle') {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📝</div>
        <h2>Nenhum simulado ativo</h2>
        <p>Configure e gere um simulado para começar.</p>
        <Button onClick={() => navigate('/simulados')}>Criar Simulado</Button>
      </div>
    );
  }

  return <SimulationRunner />;
}
